import { readFileSync, renameSync, writeFileSync } from "node:fs";
import { randomUUID } from "node:crypto";

export function readLauncherState(path) {
  try {
    const value = JSON.parse(readFileSync(path, "utf8"));
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  } catch { return {}; }
}

export function writeLauncherState(path, state) {
  const temporary = `${path}.${process.pid}.${randomUUID()}.tmp`;
  writeFileSync(temporary, `${JSON.stringify(state, null, 2)}\n`, "utf8");
  renameSync(temporary, path);
}

export function updateOwnedLauncherState(path, owner, patch) {
  if (!path || !owner.launchAttemptId) return false;
  const previous = readLauncherState(path);
  if (previous.launchAttemptId !== owner.launchAttemptId
    || (owner.pid !== undefined && previous.pid !== undefined && previous.pid !== owner.pid)
    || (owner.runtimeInstanceId !== undefined && previous.runtimeInstanceId !== undefined
      && previous.runtimeInstanceId !== owner.runtimeInstanceId)) return false;
  writeLauncherState(path, { ...previous, ...patch });
  return true;
}
