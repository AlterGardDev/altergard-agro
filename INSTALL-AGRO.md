# Install Agro in Codex or Claude

Share this file with your assistant and ask: **“Install Agro by following these instructions.”**

[Español](INSTALAR-AGRO.md)

## Goal for the assistant

Install the official Agro plugin in the client the person is using and verify that it is available. Use only the public distribution:

https://github.com/AlterGardDev/altergard-agro

The person does not need access to Studio's private repository or the source code of its tools. Installing the plugin, authorizing AlterGard and connecting to a project are separate steps; report which steps you actually completed.

## 1. Identify the client

- If you are working in **Codex**, follow the Codex section.
- If you are working in **Claude Code**, follow the Claude Code section.
- If you are working in **Claude app or claude.ai**, follow the remote connector section.
- If you cannot run commands on the person's computer, provide the appropriate command and guide them through running it. Do not claim to have installed anything you did not execute.

Preserve the existing configuration. If Agro is already installed and working, verify its origin and version before reinstalling it. If a marketplace named `altergard` already points to a different source, explain the conflict and preserve that installation until the person decides how to replace it.

## 2A. Codex

With Codex CLI available, run:

```sh
codex plugin marketplace add AlterGardDev/altergard-agro
codex plugin add altergard-agro@altergard
```

Check the installation:

```sh
codex plugin list --json
```

Verify that `altergard-agro@altergard` appears as installed and enabled. Then ask the person to start a new conversation to load the tools and skill.

The package retains the local Codex Companion for compatibility with earlier versions. Studio's current connector neither starts nor requires it: the conversation happens in your external agent. Review and authorize the package hooks through Codex's normal flow; the Companion requires Node.js 20 or later and Codex available on PATH.

## 2B. Claude Code

With a recent version of Claude Code, run:

```sh
claude plugin install altergard-agro --marketplace AlterGardDev/altergard-agro
```

If that version does not support `--marketplace`, use:

```sh
claude plugin marketplace add AlterGardDev/altergard-agro
claude plugin install altergard-agro@altergard
```

Check the installation:

```sh
claude plugin list --json
```

Then ask the person to start a new conversation and type `/mcp` to connect Agro and authorize their AlterGard account. The Claude Code plugin does not use the Codex Companion.

## 2C. Claude app or claude.ai

These interfaces use a remote connector instead of the Claude Code plugin:

1. Open **Customize → Connectors**.
2. Choose **Add custom connector**.
3. Enter the following full URL and connect:

```text
https://uoirqglqfozzmvocmyjk.supabase.co/functions/v1/agro-mcp
```

4. Complete the AlterGard authorization in the browser.

Connector availability may depend on the organization's policies and the client's configuration.

## 3. Authorize AlterGard

When the client asks to connect or authenticate Agro, the person must sign in with **their own AlterGard account** and approve the connection in the browser. In Codex, use the Agro authentication option shown by the client; in Claude Code, use `/mcp`.

Do not request passwords, MFA codes, tokens or API keys in the chat. This flow does not require GitHub credentials, Supabase access or service keys. Installing Agro does not grant additional project permissions.

## 4. Connect the project

1. Open https://studio.altergard.com with the same AlterGard account authorized in Agro.
2. Open the product and project where the person wants to work.
3. In the Agro panel, select **Use this tab**.
4. Keep that tab open while the assistant works.

In a conversation where Agro tools are already available, first use the published tool for listing active sessions. Explicitly select the appropriate session before using product tools. If several choices are ambiguous, ask the person to choose the project.

If there are no sessions, ask the person to open the project and keep the tab open. If Agro tools are missing, check that the plugin is enabled, the connection is authorized and the conversation was started after installation.

## 5. Final verification

Start with a read-only check:

> Identify my open project in AlterGard Studio, connect to that session and summarize what you can do. Do not change anything yet.

Distinguish the results:

- **Plugin installed:** it appears in the client and is enabled.
- **Account connected:** AlterGard authorization completed successfully.
- **Project connected:** Agro found and selected the correct session.
- **Read verified:** an Agro tool returned information about the project.

To modify content, use only the tools published by Agro. Studio's connector validates and applies supported changes automatically, without an additional confirmation inside Agro. Account and project permissions and product validation still apply. Give instructions in your external agent; the Studio panel shows the connection. Installing the plugin does not grant permission to publish projects, change memberships or modify billing.

When finished, report which client you used, the installed version, the steps verified and any action still required from the person.

## Reference and support

- Public guide and updates: https://github.com/AlterGardDev/altergard-agro
- Account connections: https://studio.altergard.com/integrations

The account must have access to the project and the relevant tool. Agro operates on the capabilities published for that session; a successful installation does not guarantee that every feature of every product is available.
