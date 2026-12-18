---
name: use-altergard-agro
description: Use when a user asks you (in Codex, Claude Code, Claude Desktop, claude.ai or another MCP client) to inspect or operate an AlterGard product through Agro, including Studio sessions and Live Link projects, to design a level, world, or map before geometry is written, to propose a Viewer UI screen before it is written into Live Link, or to repair a known Player Experience export failure. This skill governs session discovery, explicit binding, compatibility failures, safe use of the product tools published by the Agro MCP server, the concept sheet required before a new level is painted, the HTML proposal required before a Viewer UI screen is copied, and the one Ready repair allowed before a second export preview.
---

# Use AlterGard Agro

Use the AlterGard Agro MCP server as the only product-control boundary. Do not query AlterGard databases, inspect browser storage, or use shell or browser automation as a fallback for product operations.

## Connect to a session

1. Call the Agro session-listing control tool before any product tool unless a successful binding was created during the current request.
2. If no active session exists, explain that the user must sign in to AlterGard Studio, open the target product and project, and keep that Studio tab open. Do not request a pairing code, API key, terminal command, or extra executable.
3. If exactly one session clearly matches the product or project named by the user, explicitly bind that session with the Agro selection control tool and identify the selected product and project in the response.
4. If more than one session could satisfy the request, show concise product and project labels and ask the user which one to use. Never infer the authoritative tab from recency alone.
5. Do not call product tools until the selection control tool succeeds.

## Use product tools

- Discover product tools from the MCP server. Do not maintain or infer a handwritten tool catalog in this skill.
- Prefer native tool discovery for the current intent. If discovery remains ambiguous, or the user asks what Live Link can do, search the relevant heading or intent in [references/live-link-capabilities.md](references/live-link-capabilities.md), then confirm the exact tool is present in the active runtime registry before invoking it. The reference is generated guidance, not execution authority.
- Use the least-privileged published tool that satisfies the request.
- Treat MCP annotations and Agro behavior metadata as authoritative for read-only, transient, persistent, approval, preview, and timeout behavior.
- Transient navigation and selection may change the visible Studio product surface but must not mutate product data, persistence state, or history.
- Persistent tools pause while Studio shows the canonical before/after preview. Tell the user to review Studio and wait for the product approval result; do not treat host approval as product approval.
- If Studio rejects or expires a preview, report that the project was left unchanged. Request a fresh preview only when the user still wants the change.
- When the user asks to reverse an Agro edit, use the published durable rollback tool. Preview the bounded inverse and wait for a new Studio approval; never substitute browser automation or the session-only editor Undo control.
- Never claim a product change succeeded unless the product tool returns a successful canonical result.
- Keep returned lists bounded and summarize product data without exposing OAuth tokens, relay identifiers, registry digests, call fingerprints, or mailbox internals.
- Prefer project/workspace summary tools before detailed list tools, load only the capability needed for the current request, and do not repeat a successful read unless the context revision changed.
- For Viewer UI, list experiences or screens before requesting one screen or element. Follow `nextOffset` only when the user's question needs more results; do not exhaust every page by default.
- When the user asks to open a Viewer UI target, use the published precise navigation tool with the stable experience, screen and optional element IDs returned by those reads. Include the experience ID when the screen belongs to a named experience.
- For a Viewer UI text change, first read the exact screen and element, then use the published text-update tool only when the target is an existing `text` or `button` element. Pass its stable screen and element IDs with the complete replacement text, review the compact before/after preview with the user, and wait for Studio approval. Do not use this tool to change style, layout, actions, assets, element kind, or create elements.
- For Viewer UI layout, typography, appearance, persistent visibility, or Media Library images, first read every exact target element and list assets when an image is requested. Use the published batch element-update tool with unique `(screenId, elementId)` pairs, review every before/after item, and wait for Studio approval. Keep creation, deletion, reordering, parenting, actions, bindings and inherited Interaction components out of this operation.
- For Viewer UI structure, first read the exact screen and stable element IDs. Use the published structural edit tool only for ordinary Frames, Text, Images, Shapes, Buttons and Coin Counters. Submit ordered create, duplicate, delete or move operations as one bounded request, review every structural preview item and wait for Studio approval. Never use it on generated, bound, shared-panel or locked content; keep actions and bindings out of this operation.
- For Viewer UI behavior, first read the exact screen, target elements and any referenced interactions or catalog items. Use the published behavior tool for validated on-press actions, Options/Send selection sources, existing interaction or preset-catalog bindings, and compatible shared-panel hosts or connections. Submit dependent operations in order as one bounded request, review every reference change and wait for Studio approval. Never invent IDs, bind across Experiences, target AGIK-only inputs, replace bindings that contain local overrides, or bypass shared-panel scope compatibility.
- For Viewer UI screens and Experiences, first list the current Experiences and screens, then read any screen whose content or navigation affects the requested change. Use the published navigation-management tool for ordered screen lifecycle, membership, start-screen and default-Experience operations. Supply stable IDs for every new screen or Experience, review the complete topology preview and wait for Studio approval. Never remove the final screen, strand a navigation destination, create an empty Experience, or move a route outside its shared Experience.
- For Host UI, read its summary before layers. If it reports `not_loaded`, open the published `host_ui` surface, wait for the context revision to change, and retry the summary once before reporting that Host UI is unavailable.
- Scope Host UI layer reads to the exact presentation mode and state named by the user or returned by the summary. Fetch one layer's detail only when its compact list entry is insufficient.
- Use the published precise Host UI navigation tool for a presentation/state or visible layer returned by the reads. If layer navigation reports that Host UI is not loaded, open Host UI, retry the summary once, then navigate; never guess a layer ID.

## Build reusable Live Link experiences

For authoring or diagnosing a voting loop, testing the result, choosing a binding or edit scope, or reviewing Viewer and Host layouts, follow [Live Link authoring and verification](references/live-link-authoring-and-test.md). Use the procedures there to gather evidence at each step.

- When asked for another ballot based on a placed voting Instance, list the Experience, read the source screen and placement, then inspect the Instance, its Master, its Poll and both Events. Use `get_poll` to check the ballot IDs, closing Timer, incoming controls and result field. Confirm stable option IDs separately from their display labels.
- Use `create_poll_variant` for a sibling that reuses that placement design. Supply the same variantKey across retries. Select a Game → App start Event for everyone and an App → Game result Event with a Text field for the winning option ID. Use addWinnerField only when the outgoing Event is signal-only, unused and exclusive to this Experience. Provide the existing Text component ID when changing the question. Review the independent Poll, screen, Timer, winner field and options together in the Studio preview.
- After approval, read both Polls and the new placement. Check that the new Instance shares the original Master, its start Event opens its own screen, and its result maps winnerId to the selected field. In Test, run one ballot per option, close or advance the Timer and compare the outgoing payload. If a session lacks a required tool or Test transport, report the part actually verified.

- When the user wants hotspots on an Event-driven Image set and player actions from a shared List, discover `live_link__create_target_panel` (Live Link r48+). Read the Screen, shared List columns, existing Event names, Image set keys, unique layer names, navigation button and Media Library asset keys first. Follow the screen proposal and artwork review below before applying. Use a free parent Frame, one target layer per image key, stable target IDs, and Text ID, Text label and Boolean availability columns. Define each family with an App → Game Event, target field, optional option field, price in Tokens and cooldown in seconds. Only Send spends Tokens. Reuse a saved panel instead of creating a second one. Verify the Master, its Instances and Events after saving. Check map switching, death and revival, the idle poster and the persistent navigation button in Test. For public V2 support, require a keyed List initialized by the map Event, reviewed Master and Instances, immutable artwork and compatible Runtime and Player App readers for targeted-interactions.v1. Never declare a public release from authoring evidence. If discovery lacks this tool, report the missing capability without attempting a raw document write.
- Before creating a family of actions, read the existing Masters, Instances, their outputs and where they are used. Reuse a Master when the layout, ports and Behavior are shared. Put each variant's name, icon, price and typed Event values on the Instance. A different interaction structure can justify another Master. Before removing a Master, verify references across the project and keep deletion distinct from selecting unused Masters.
- Bind outgoing actions to the declared Event and field. Use the stable Instance/output identity for submission. Verify a renamed duplicate still displays its configured icon, sends its own ID and carries the same literal. For a selection or vote supplied by a Playable Mini, inspect its declared inputs and connect those ports to existing outputs.
- For a currency speed boost, inspect the currency, rule, Channel IDs and confirmed per-viewer host fields first. Choose a typed comparison for each fact and match all or any. For “VIP and at least three completed missions”, select the existing VIP Channel and a Number field compared with 3 using greater than or equal. If VIP is already a game-owned Boolean, compare that field to true. Read the active tool schema before proposing a compound rule. Older registrations only accept a positive Number field or group. Explain the difference in capabilities and preserve the requested rule.
- Exercise each condition separately, together, and after it stops matching. Check both Test surfaces and the authoritative release path for the chosen condition sources. Channel-based boosts currently run in Test. A public earning boost needs confirmed game fields, a supported wallet deployment and an exportable earning rule. Saving an edit in Studio and activating a public audience release are separate operations.

## Propose a Viewer UI screen

When the user asks to design, propose, restyle, or build a Viewer UI screen, read [references/live-link-screen-proposal.md](references/live-link-screen-proposal.md) first. Write the disposable HTML proposal and its image files. Run [references/check-screen-proposal.mjs](references/check-screen-proposal.mjs) on that folder before showing it. If the check returns codes, show the codes and stop. If it accepts the folder, show the proposal and stop. Do not call a Viewer UI write, an asset import, or an interaction placement until the user accepts that proposal and those files. After acceptance, import each generated image with the published generated-image tool: file name, mime type, and content. SVG is utf8. PNG, JPEG, and WebP are base64. One image per preview. Wait for Studio approval. Do not send a disk path. A file the user selected by hand still uses the attachment import. Then copy the measured screen. The reference is the procedure, not a tool catalog. The check reads the proposal only. Confirm every tool name in the active runtime registry before the import or the copy. Do not export, approve a submission, publish, or deploy as part of the copy.

## Design a level

When the user asks to design, propose, or build a level, world, region route, or map, read [references/level-design-foundations.md](references/level-design-foundations.md) first. Answer with a concept sheet: extent and amount in ground units, places in order with a role, a width, and an amount, the landmark's role at the arrival, and regions only when the user asked for more than one stretch. Run [references/check-concept-sheet.mjs](references/check-concept-sheet.mjs) on that sheet before showing it. If the check returns codes, show the codes and stop. If it accepts the sheet, show the sheet and stop. Do not call a paint, placement, or generation tool, and do not search a catalog for props, until the user keeps a sheet the check accepted. The reference is design language, not a tool catalog. The check reads the sheet only: no coordinates, no catalog, no credit. When the user already supplies coordinates, a polygon, or a stroke, skip the sheet and the check, and use the published geometry tools.

## Diagnose Player App publication

When the user reports Player App showing an old experience, Test in Player App disagreeing with a public QR, a Game Hub crash after Live export, storefront submit failing, an empty Host QR, or tiles/buttons that do not respond in the published Player App:

1. Bind the Live Link session for that game if one is active.
2. Call `live_link__query_product_knowledge` with the user's symptom before editing Viewer UI or telling them to export again.
3. Identify the surface: Test in Player App (`private_preview`), published Live Interaction (active Studio publication), or a website Host QR (the host's hardcoded `releaseId`). Those three can load three different immutable releases.
4. Use `live_link__query_project_knowledge` and Viewer UI reads only to inspect **this** project. Do not treat a correct canvas as proof that phones updated.
5. Do not rewrite submitted publication candidates, invent Interaction or release IDs, or claim that saving Player App presentation metadata publishes Live Interaction.
6. Storefront submit and Publish to Player App are Studio Publication Center actions, not Live Link export. The first Live Interaction version is manual review (`no_active_baseline`); that is expected.
7. Do not deploy Runtime, Studio, Player App, or a website unless the user asks.

## Repair a known export failure

When the user asked to export or submit Player Experience V2 and the preview returns `tool.player_experience_not_exportable`, read [references/live-link-export-repair.md](references/live-link-export-repair.md) and follow that route once. The route marks only the definitions named by an exact Ready diagnostic, then previews the export once more. Any other compiler error stops with the diagnostics. Do not approve the submission or publish to Player App.

## Recover safely

- If the binding or presence lease expired, list sessions once and rebind only when the same session is still an unambiguous match. Otherwise ask the user to select again.
- If no host is active, explain that Studio must remain open on the target product.
- If the session is incompatible, tell the user to refresh or update Studio and retry. Do not expose protocol or registry implementation details unless the user is debugging the integration.
- If authorization is missing or revoked, use the normal AlterGard browser authorization flow. Do not ask for credentials in chat.
- If rate limited, stop retrying and report the bounded retry guidance returned by Agro.
- Do not bypass a denied permission, missing approval, required preview, stale context, or unsupported tool version.

## Preserve provider neutrality

Keep workflow language centered on Agro, Studio, sessions, product tools, and canonical results. Codex, Claude and other MCP clients are hosts, not owners of AlterGard product contracts. Do not move host-specific metadata into `@altergarddev/agro-protocol`.
