# Agro by AlterGard

**Share with your assistant:** [English installation guide](INSTALL-AGRO.md) · [Guía de instalación en español](INSTALAR-AGRO.md).

Connect Claude or Codex to your open AlterGard Studio projects.
This public distribution contains only the client plugins, their portable skill
and Codex's bundled companion. Studio and the product source repositories stay
private. No GitHub account or access to those repositories is required.

Codex plugin: **0.5.7+codex.20261210100841** · Claude Code plugin: **0.1.4**

## Instalar en Claude Code

En una terminal con una versión reciente de Claude Code:

```sh
claude plugin install altergard-agro --marketplace AlterGardDev/altergard-agro
```

Si tu versión no reconoce --marketplace, ejecuta estos dos comandos:

```sh
claude plugin marketplace add AlterGardDev/altergard-agro
claude plugin install altergard-agro@altergard
```

Abre una nueva conversación, escribe /mcp y autoriza Agro con tu cuenta de
AlterGard. No compartas contraseñas ni tokens en el chat.

## Instalar en Codex

Con Codex CLI instalado, ejecuta:

```sh
codex plugin marketplace add AlterGardDev/altergard-agro
codex plugin add altergard-agro@altergard
```

Abre una nueva conversación y completa la autorización de AlterGard cuando
Codex la solicite (si hace falta, ejecuta codex mcp login altergard-agro). Para
esta versión, conversa en tu agente externo: Studio muestra la conexión y
aplica los cambios compatibles automáticamente tras validarlos. El paquete
conserva hooks y companion para compatibilidad; sus hooks se revisan en Codex,
y el companion requiere Node.js 20+ y Codex en PATH.

## Claude app / claude.ai

No necesitas instalar el plugin de Claude Code: en Customize → Connectors,
agrega un conector personalizado con esta URL y autoriza tu cuenta AlterGard:

```text
https://uoirqglqfozzmvocmyjk.supabase.co/functions/v1/agro-mcp
```

La disponibilidad depende de la configuración de tu cliente u organización.

## Primer uso

1. Entra a https://studio.altergard.com con la misma cuenta de AlterGard.
2. Abre el producto y proyecto; en Agro selecciona **Use this tab**.
3. Mantén la pestaña abierta y pide al asistente: «Identifica mi proyecto abierto y resume qué puedes hacer».
4. Los cambios compatibles se validan y aplican automáticamente en Studio, con tus permisos del proyecto.

Necesitas los permisos del proyecto y acceso a la herramienta que quieras usar.
El plugin no concede membresías, licencias ni acceso a proyectos ajenos.
Puedes revocar el acceso del asistente en Studio → Cuenta → Integraciones.

## Updates

Claude Code: refresh the marketplace and update the plugin through /plugin.
Codex: refresh with codex plugin marketplace upgrade altergard, then use the
client's plugin update controls. Start a new conversation after an update.
If you already registered a private marketplace named altergard, keep its
working installation or replace that source explicitly in your client's
marketplace settings before adding this public one; never enable duplicate
Agro installations to repair a connection.

## Verification and support

Run node scripts/verify.mjs to check the published file inventory and hashes.
Hashes detect accidental drift; they are not a publisher signature. No source
map, developer configuration, product repository history or credentials are
included. Authentication and project operations require your separate consent.

Docs: https://studio.altergard.com/integrations
Privacy: https://altergard.com/privacy
Support: open an issue in this public repository without personal data or tokens.

A successful plugin installation is not a completed OAuth or product-write test.
Claude Desktop/claude.ai and each external-account flow need their own live
acceptance. No plugin automatically publishes a game or changes billing.
