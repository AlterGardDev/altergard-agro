import {
  closeSync,
  mkdirSync,
  openSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { randomUUID } from "node:crypto";
import {
  readLauncherState as readState,
  writeLauncherState as writeState,
  updateOwnedLauncherState,
} from "./launcher-state.mjs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";

const pluginRoot = process.env.PLUGIN_ROOT
  || resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pluginData = process.env.PLUGIN_DATA
  || join(process.env.LOCALAPPDATA || homedir(), "AlterGard", "agro-plugin");
const runtime = resolve(pluginRoot, "runtime", "agro-companion.mjs");
const pluginVersion = readPluginVersion();
const portRegistry = JSON.parse(readFileSync(join(pluginRoot, 'runtime', 'ports.json'), 'utf8'));
const companionPort = portRegistry.services.find(item => item.id === 'agroCompanion')?.port;
if (!Number.isInteger(companionPort)) throw new Error('Agro registry port is unavailable.');
const endpoint = `http://127.0.0.1:${process.env.AGRO_COMPANION_PORT || companionPort}/v1/health`;
const lockPath = join(pluginData, "launch.lock");
const statePath = join(pluginData, "launcher-state.json");

mkdirSync(pluginData, { recursive: true });
await startCompanion();

async function startCompanion() {
  const initialHealth = await readHealth(endpoint);
  if (initialHealth && initialHealth.pluginVersion === pluginVersion) {
    const currentState = readLauncherState();
    delete currentState.lastFailure;
    writeLauncherState({
      ...currentState,
      pluginVersion,
      ...(Number.isSafeInteger(initialHealth.processId) ? { pid: initialHealth.processId } : {}),
      ...(initialHealth.runtimeInstanceId ? { runtimeInstanceId: initialHealth.runtimeInstanceId } : {}),
      status: "running",
    });
    return;
  }

  let lock;
  const launchAttemptId = randomUUID();
  try {
    lock = openSync(lockPath, "wx");
  } catch (error) {
    if (error?.code !== "EEXIST") throw error;
    const ready = await waitForCompatibleHealth(endpoint, pluginVersion, 20_000);
    if (!ready) {
      process.stdout.write(JSON.stringify({ systemMessage: "Another Agro launch owns the startup lock. Its outcome is not confirmed; the lock was preserved." }));
      process.exitCode = 1;
    }
    return;
  }
  writeFileSync(lock, launchAttemptId, "utf8");

  try {
    const health = await readHealth(endpoint);
    if (health && health.pluginVersion === pluginVersion) return;
    const existing = readLauncherState();
    if (!health && Number.isSafeInteger(existing.pid) && isProcessAlive(existing.pid)) {
      process.stdout.write(JSON.stringify({
        systemMessage: "The previous Agro process is still present but its health is unavailable. No second runtime was started; inspect Runtime diagnostics.",
      }));
      process.exitCode = 1;
      return;
    }
    if (health && !await stopPreviousRuntime(health)) {
      const attemptedAtIso = new Date().toISOString();
      writeLauncherState({
        ...readLauncherState(),
        lastAttemptAtIso: attemptedAtIso,
        lastFailure: {
          atIso: attemptedAtIso,
          message: "An older Agro runtime is still active. Restart Codex once to finish the plugin update.",
        },
        pluginVersion,
        status: "update-required",
      });
      process.stdout.write(JSON.stringify({
        systemMessage: "Agro was updated, but its previous local runtime is still active. Restart Codex once to finish the update.",
      }));
      process.exitCode = 1;
      return;
    }

    const attemptedAtIso = new Date().toISOString();
    const previousState = readLauncherState();
    writeLauncherState({
      ...previousState,
      launchAttemptId,
      pid: undefined,
      runtimeInstanceId: undefined,
      lastAttemptAtIso: attemptedAtIso,
      pluginVersion,
      status: "starting",
    });
    const stdout = openSync(join(pluginData, "companion.log"), "a");
    const stderr = openSync(join(pluginData, "companion-error.log"), "a");
    const child = spawn(process.execPath, [runtime, "--managed"], {
      detached: true,
      env: {
        ...process.env,
        AGRO_COMPANION_LAUNCHER_STATE_PATH: statePath,
        AGRO_COMPANION_LAUNCH_ATTEMPT_ID: launchAttemptId,
        AGRO_COMPANION_MANAGED: "1",
        AGRO_COMPANION_STATE_DIR: join(pluginData, "state"),
        AGRO_PLUGIN_ROOT: pluginRoot,
        AGRO_PLUGIN_VERSION: pluginVersion,
        AGRO_STUDIO_ORIGINS: process.env.AGRO_STUDIO_ORIGINS
          || "http://127.0.0.1:8110,http://localhost:8110,https://studio.altergard.com,https://altergard-studio.vercel.app",
      },
      stdio: ["ignore", stdout, stderr],
      windowsHide: true,
    });
    let childFailure;
    child.once("error", () => {
      childFailure = "The Agro runtime process could not be started.";
    });
    child.once("exit", (code, signal) => {
      childFailure = `The Agro runtime exited during startup (code ${code ?? "unknown"}, signal ${signal ?? "none"}).`;
    });
    child.unref();
    closeSync(stdout);
    closeSync(stderr);
    const owner = { launchAttemptId, pid: child.pid };
    updateOwnedLauncherState(statePath, owner, {
      lastAttemptAtIso: attemptedAtIso,
      pid: child.pid,
      pluginVersion,
      status: "starting",
    });
    if (await waitForCompatibleHealth(endpoint, pluginVersion, 25_000, () => Boolean(childFailure))) {
      const currentState = readLauncherState();
      if (currentState.launchAttemptId !== launchAttemptId
        || currentState.pid !== child.pid
        || currentState.status === "stopped" || currentState.status === "failed") return;
      updateOwnedLauncherState(statePath, owner, {
        lastFailure: undefined,
        lastAttemptAtIso: attemptedAtIso,
        lastSuccessfulStartAtIso: new Date().toISOString(),
        pid: child.pid,
        pluginVersion,
        status: "running",
      });
      return;
    }
    const failureAtIso = new Date().toISOString();
    updateOwnedLauncherState(statePath, owner, {
      lastAttemptAtIso: attemptedAtIso,
      lastFailure: {
        atIso: failureAtIso,
        message: childFailure || "The local Agro runtime did not become ready before the startup timeout. Its outcome is unknown; no retry was dispatched.",
      },
      pid: child.pid,
      pluginVersion,
      status: "failed",
    });
    process.stdout.write(JSON.stringify({
      systemMessage: "Agro could not start its local Codex runtime. Open Runtime diagnostics in Studio.",
    }));
    process.exitCode = 1;
  } finally {
    closeSync(lock);
    if (readFileSync(lockPath, "utf8") === launchAttemptId) rmSync(lockPath);
  }
}

async function stopPreviousRuntime(health) {
  const state = readLauncherState();
  if (!Number.isSafeInteger(state.pid)
    || !state.pluginVersion
    || state.pluginVersion !== health.pluginVersion
    || state.pid !== health.processId
    || !state.runtimeInstanceId
    || state.runtimeInstanceId !== health.runtimeInstanceId) return false;
  try {
    process.kill(state.pid);
  } catch {
    return false;
  }
  const deadline = Date.now() + 10_000;
  while (Date.now() < deadline) {
    if (!await readHealth(endpoint)) return true;
    await new Promise((resolveWait) => setTimeout(resolveWait, 250));
  }
  return false;
}

function isProcessAlive(pid) {
  if (pid <= 0) return false;
  try { process.kill(pid, 0); return true; }
  catch (error) { return error?.code !== "ESRCH"; }
}

function readPluginVersion() {
  try {
    const manifest = JSON.parse(readFileSync(join(pluginRoot, ".codex-plugin", "plugin.json"), "utf8"));
    return typeof manifest.version === "string" ? manifest.version : "unknown";
  } catch {
    return "unknown";
  }
}

function readLauncherState() {
  return readState(statePath);
}

function writeLauncherState(state) {
  writeState(statePath, state);
}

async function readHealth(url) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(750) });
    if (!response.ok) return undefined;
    const payload = await response.json();
    return payload?.service === "altergard-agro-companion" && payload?.status === "ready"
      ? payload
      : undefined;
  } catch {
    return undefined;
  }
}

async function waitForCompatibleHealth(url, expectedPluginVersion, timeoutMs, failed = () => false) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (failed()) return false;
    const health = await readHealth(url);
    if (health?.pluginVersion === expectedPluginVersion) return true;
    await new Promise((resolveWait) => setTimeout(resolveWait, 250));
  }
  return false;
}
