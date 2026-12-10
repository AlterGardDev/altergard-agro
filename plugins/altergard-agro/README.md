# Agro for Codex

Use Agro with your AlterGard account and an open Studio project.

Install from the public AlterGard marketplace; see [setup](../../README.md).

```sh
codex plugin marketplace add AlterGardDev/altergard-agro
codex plugin add altergard-agro@altergard
```

The plugin includes the hosted MCP connection and the portable Agro skill.
The optional embedded Studio chat also uses the bundled local Codex companion. Review its hooks before trusting them; it requires Node.js 20+ and Codex on PATH. The worker binds only to loopback. Claude never starts this worker.

Sign in through the normal AlterGard browser authorization. Keep the project
open, select Use this tab, and review persistent changes in Studio. Account
permissions and product access still apply. No private repository is required.
