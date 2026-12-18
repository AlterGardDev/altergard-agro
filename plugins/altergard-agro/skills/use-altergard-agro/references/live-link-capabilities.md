# AlterGard Live Link capabilities

Generated from the canonical Agro registration. Runtime discovery and the active
session remain authoritative; this reference must never be used to bypass missing
tools, previews, approvals or permissions.

Registration revision: 48; adapter: `0.46.0`.

Search this file for the user's intent or target surface. Read only the matching
section, then discover and invoke the exact runtime tool.

## catalog

### Configure specialized Viewer UI element

- Tool: `live_link__configure_viewer_specialized_element`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: assign playable mini source; sync asset alchemist entry; configure specialized viewer element; configurar componente especializado viewer ui
- Entities: viewer-ui.playable-mini, viewer-ui.asset-alchemist, catalog.playable-mini
- Read first: `live_link__get_viewer_element`, `live_link__list_viewer_specialized_sources`

Preview and atomically assign Playable Mini sources or synchronize immutable published Asset Alchemist entries and target players on existing specialized Viewer UI elements.

### Create catalog action

- Tool: `live_link__create_catalog_action`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: create catalog action; add viewer action; crear acción de catálogo; nueva acción de espectador
- Entities: catalog.action, catalog.sub-interaction, media-library.asset
- Read first: `live_link__list_catalog_items`

Preview and create one spectator catalog action, with optional named sub-interactions and icons that already exist in the Media Library. Signal keys are normalized and must stay unique.

### Get catalog item

- Tool: `live_link__get_catalog_item`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: inspect catalog item; read sub-interactions; inspect action options; inspect Playable Mini input connections; ver conexiones de un Playable Mini
- Entities: catalog.action, catalog.vote, catalog.playable-mini
- Read first: `live_link__list_catalog_items`

Read one catalog item and its action options, vote options, or playable inputs.

### List catalog items

- Tool: `live_link__list_catalog_items`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: list catalog; find spectator action; list playable minis; listar catálogo
- Entities: catalog.action, catalog.vote, catalog.playable-mini

List bounded summaries of Live Link actions, votes and playable minis.

### List Viewer UI specialized sources

- Tool: `live_link__list_viewer_specialized_sources`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: list viewer specialized sources; find playable mini source; find asset alchemist catalog entry; listar fuentes especializadas viewer ui
- Entities: viewer-ui.playable-mini, viewer-ui.asset-alchemist, catalog.playable-mini
- Read first: `live_link__get_viewer_element`

List paginated Playable Mini sources or published Asset Alchemist catalog entries without embedding remote authority into the Viewer UI document.

### Update catalog actions

- Tool: `live_link__update_catalog_actions`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: rename catalog event; assign event icon; update sub-interactions; editar eventos de catálogo
- Entities: catalog.action, catalog.sub-interaction, media-library.asset
- Read first: `live_link__get_catalog_item`, `live_link__list_project_assets`

Preview and atomically update existing viewer action names, sub-interaction names, and sub-interaction icons from Media Library.

## host-ui

### Get Host UI layer

- Tool: `live_link__get_host_ui_layer`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: inspect host ui layer; read button color; read layer appearance; ver color del botón
- Entities: host-ui.layer, button, text, image
- Read first: `live_link__list_host_ui_layers`

Read compact geometry, copy, appearance and action properties for one Host UI layer.

### Get Host UI summary

- Tool: `live_link__get_host_ui_summary`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: inspect host ui; check host ui availability; summarize host ui; resumir host ui; review the host screen orientation and input mode; revisar pantalla del host en vertical con touch o gamepad
- Entities: host-ui.document, host-ui.presentation, host-ui.state

Read Host UI document availability, behavior, presentation variants and resource counts.

### List Host UI layers

- Tool: `live_link__list_host_ui_layers`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: list host ui layers; find host ui button; find host ui element; listar capas host ui
- Entities: host-ui.layer, host-ui.state
- Read first: `live_link__get_host_ui_summary`

List compact, paginated Host UI layers for one presentation and state.

### Navigate Host UI

- Tool: `live_link__navigate_host_ui`
- Effect: `transient`; permission: `write`; preview: `none`
- Use for: open host ui; navigate to host ui layer; show host ui state; abrir host ui
- Entities: host-ui.presentation, host-ui.state, host-ui.layer
- Read first: `live_link__get_host_ui_summary`

Open a Host UI presentation, state and optional visible layer without changing project data.

### Update Host UI layer

- Tool: `live_link__update_host_ui_layer`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: create host ui button; create host ui frame; rename host ui layer; crear botón host ui; nombrar capa host ui
- Entities: host-ui.layer, button, frame
- Read first: `live_link__list_host_ui_layers`

Preview and create a placed Host UI button or frame, or rename one that already exists. The new layer uses the editor's default position. Moving and resizing stay in the Host UI canvas.

### Update Host UI layer fill

- Tool: `live_link__update_host_ui_layer_fill`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: change host ui fill; set button background color; cambiar color de botón; cambiar fondo host ui
- Entities: host-ui.layer, button, frame
- Read first: `live_link__get_host_ui_layer`, `live_link__navigate_host_ui`

Preview and update the fill/background color of one existing Host UI button or frame layer.

## interactions

### Configure an Interaction output Event

- Tool: `live_link__configure_output_event`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: create an App to Game Event; bind a Master output; set Instance Event values; configurar valores de un Event por Instance
- Entities: event, interaction.output
- Read first: `live_link__list_logic_resources`, `live_link__get_interaction`

Use create with name, stable signalKey, fields and a new eventId. Use add_fields to extend its payload. Use rename_contract to rename the Event or its wire keys by field ID. Use remove_fields to retire selected output fields and their Poll result bindings. Read current usage before editing. Use bind_master with interactionId, outputId and complete default values. Use set_instance_values on an Instance with that Event to replace its field overrides; omitted fields inherit Master defaults. Each operation uses the selected Experience, a preview and Studio Undo. Creating an Event or editing a Master clears the previous durable Agro rollback receipt.

### Create or edit a native Poll

- Tool: `live_link__configure_poll`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: create a native poll from scratch; edit a poll using an incoming roster list; crear una votación desde cero sin Master; vincular las opciones a una lista de un Event; crear mi primera votación con la lista que llega del juego; first ballot with a list of choices from the game
- Entities: poll, event, viewer.screen
- Read first: `live_link__list_logic_resources`, `live_link__get_viewer_screen`

Create or update a Poll in an Experience. Choose fixed options or an Event or shared list. Start and restart controls can independently map listNameFieldId and predicateFieldId to Text fields, along with durationFieldId and voteIdFieldId. Use optionSource eligibility for the Studio default. Set finishOnEmptyOptions to return a result for an empty list. Bind winner and vote ID to result Event fields. Use removeEventControlId to remove a control while keeping its Event. Use create_poll_variant to reuse a voting Master. Read the preview and test the resulting vote.

### Configure shared Session data

- Tool: `live_link__configure_session_data`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: create or update shared session data; connect multiple Event writers to one session value; bind a screen or interaction data list to shared session data; crear datos de sesión compartidos y conectar sus fuentes y listas
- Entities: event, viewer.screen
- Read first: `live_link__list_logic_resources`, `live_link__get_viewer_element`

Create or update a typed session value. For lists, choose rowKeyFieldId $index or a Text column (optional IDs fall back to the original position). A full writer's aliasFieldId reads a session list name from Text; on row updates it checks the supplied name. Map row.indexFieldId and/or row.idFieldId plus row.columnId for one cell. To apply a batch, set fieldId to the incoming List, row.valueFieldId to its scalar item field and select the locator fields inside the same List. Writers replace the saved writer set. Preserve column IDs when renaming keys. Use bind_list for a screen placement, or pass definitionId and componentId for a Data list on an Interaction owned by this Experience. Use remove_columns for unused list columns and remove_unused for a disconnected value. Read current sources and placements before previewing.

### Create interaction

- Tool: `live_link__create_interaction`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: create interaction; add interaction definition; create viewer interaction; crear interacción; nueva interacción
- Entities: interaction, viewer-ui.element, viewer-ui.experience
- Read first: `live_link__list_interactions`, `live_link__list_viewer_experiences`

Preview and create one Live Link interaction master from a Logic template. Optionally assign it to a Viewer UI experience, set the first output reference code used as the Runtime signal key, and place it on a Viewer UI screen.

### Create a voting Instance and wire its Poll

- Tool: `live_link__create_poll_variant`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: create a voting Instance from an existing Master; start a Poll from a game Event and send its winner; crear una variante de votación con otras opciones y enviar la ganadora al juego
- Entities: poll, event, interaction, viewer.screen
- Read first: `live_link__get_poll`, `live_link__list_logic_resources`, `live_link__get_viewer_element`, `live_link__get_interaction`

Reuse the Master and effective layout of a placed voting Instance. Create a sibling Instance, screen, Poll and closing Timer when present. Provide fixed options or optionSource with an Event or shared list. Use the Experience’s Game → App Event to open voting and an App → Game result Event with winnerFieldKey and optional voteIdResultFieldId. Use addWinnerField only on an unused signal-only Event. Keep variantKey stable on retry. Review the ballot and connections before applying. One Studio Undo reverses the edit.

### Create targeted Viewer Interactions

- Tool: `live_link__create_target_panel`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: create map targets; shared Send panel; interacciones de mapa; cajas y bocinas; interactive player roster
- Entities: interaction, viewer-ui.screen, viewer-ui.element, event
- Read first: `live_link__get_viewer_screen`, `live_link__list_logic_resources`, `live_link__list_project_assets`

Create one Master, editable map and roster Instances, shared options and Send Frames and App → Game Events on one Screen. Match exact Image set keys and shared List Text IDs. Use project asset keys, Token prices and cooldowns in seconds. V2 requires a reviewed panel and compatible readers. One Studio Undo reverses the edit.

### Trace an incoming Event through a Poll

- Tool: `live_link__diagnose_poll_flow`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: diagnose a voting screen that opens but cannot accept votes; la pantalla abre pero no deja votar; trace Event navigation and Poll start separately
- Entities: poll, event, viewer.screen
- Read first: `live_link__list_logic_resources`

Inspect the Event's screen routes independently of its Poll controls. Return conditions, effective ballot element/placement IDs, result mapping and configuration issues. A screen change alone does not open voting.

### Get interaction

- Tool: `live_link__get_interaction`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: read interaction; read interaction outputs; inspect interaction signals; leer interacción; ver señales
- Entities: interaction, interaction.output
- Read first: `live_link__list_interactions`

Read one interaction, including its signals, components and connections. Component layout, icons and event payloads are not returned.

### Inspect a Poll and its Events

- Tool: `live_link__get_poll`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: inspect voting options, closing timer and winner field; ver conexiones y resultado de la votación
- Entities: poll, event
- Read first: `live_link__list_logic_resources`

Read the option IDs and labels, tie and no-vote policies, closing Timer, incoming controls, related screen connections and the fields sent by its result Event in one Experience.

### List interactions

- Tool: `live_link__list_interactions`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: list interactions; find interaction; inspect interaction catalog; listar interacciones
- Entities: interaction

List bounded summaries of modern Live Link interaction definitions.

### Change the Master of an action Instance

- Tool: `live_link__migrate_interaction_instance`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: change an Instance's Master; consolidate existing action Instances; reasignar el Master de una Instance
- Entities: interaction
- Read first: `live_link__get_interaction`

Preview moving an existing single-action Instance to a compatible Master while preserving its public identities, effective behavior and screen placements.

### Query project relationships

- Tool: `live_link__query_project_knowledge`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: find where a project item is used; trace screen interaction relationships; which screen contains this element; buscar dónde se usa una interacción; rastrear relaciones del proyecto
- Entities: project.relationship, viewer-ui.screen, viewer-ui.element, interaction, catalog.item

Search a bounded, ephemeral relationship graph built from the authorized Live Link project. Returns compact project entities, direct relationships, and limited product context without exposing the full workspace.

### Update interaction components

- Tool: `live_link__update_interaction_components`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: connect interaction component to signal; add interaction component; conectar componente con señal; añadir componente de interacción
- Entities: interaction.component, interaction.connection, interaction.output
- Read first: `live_link__get_interaction`

Preview and add one palette component to an interaction master, or connect an existing component to an existing signal. The new component uses the editor's default position. Free layout stays on the interaction canvas.

### Update interaction metadata

- Tool: `live_link__update_interaction_metadata`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: rename interaction; change interaction description; editar interacción; mark interaction ready; set interaction canvas sizing; marcar interacción ready
- Entities: interaction
- Read first: `live_link__list_interactions`

Preview and update the name, description, Ready status or canvas sizing of one existing Live Link interaction.

### Update interaction signals

- Tool: `live_link__update_interaction_outputs`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: add interaction output; rename interaction signal; remove interaction signal; añadir señal; renombrar evento
- Entities: interaction, interaction.output
- Read first: `live_link__get_interaction`

Preview and add, rename or remove signals on one existing interaction master. A connected signal cannot be removed. Instances and HTML interactions keep their template signals.

## media-library

### Import generated image

- Tool: `live_link__import_generated_image`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: import generated image; import proposal image; importar imagen generada; importar textura del boceto
- Entities: media-library.asset

Preview and import one SVG, PNG, JPEG, or WebP image that Agro generated. SVG is utf8 text. Raster images are base64. The file name is a single name, not a disk path. Studio approval is required. This does not replace a user-selected attachment and is not part of document rollback.

### Import project asset

- Tool: `live_link__import_project_asset`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: import asset; add image to media library; upload project media; agregar a media library
- Entities: media-library.asset, attachment

Preview and import one user-selected local attachment into the active Live Link Media Library. The attachmentId must come from the current user turn.

### List project assets

- Tool: `live_link__list_project_assets`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: list media library; find asset; find image; listar media library
- Entities: media-library.asset

List bounded Media Library asset metadata for the active project.

### Update catalog actions

- Tool: `live_link__update_catalog_actions`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: rename catalog event; assign event icon; update sub-interactions; editar eventos de catálogo
- Entities: catalog.action, catalog.sub-interaction, media-library.asset
- Read first: `live_link__get_catalog_item`, `live_link__list_project_assets`

Preview and atomically update existing viewer action names, sub-interaction names, and sub-interaction icons from Media Library.

### Update Viewer UI elements

- Tool: `live_link__update_viewer_elements`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: edit viewer ui; rename viewer layer; move viewer elements; style viewer elements; assign viewer image; configure responsive viewer layout; configure frame auto layout; configure coin counter; editar viewer ui
- Entities: viewer-ui.element, button, text, image, frame, shape, coin-counter, options
- Read first: `live_link__get_viewer_element`, `live_link__list_project_assets`

Preview and atomically update layer names, responsive layout, frame auto-layout, typography, appearance, visibility, Media Library images, shapes, options, and coin counters on existing Viewer UI elements.

### Update Viewer UI screens

- Tool: `live_link__update_viewer_screens`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: resize viewer screen; change screen background; assign viewer session; editar pantalla viewer ui
- Entities: viewer-ui.screen, media-library.asset, preset
- Read first: `live_link__get_viewer_screen`, `live_link__list_project_assets`, `live_link__list_presets`

Preview and atomically update screen dimensions, adaptive sizing, background color/image, and linked session preset.

## presets

### List presets

- Tool: `live_link__list_presets`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: list presets; find preset; check preset readiness; listar presets
- Entities: preset

List bounded Live Link preset summaries and readiness states.

## product

### Query product knowledge

- Tool: `live_link__query_product_knowledge`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: explain product architecture; find implementation source; explain Viewer UI architecture and implementation; explicar arquitectura e implementación de Viewer UI; buscar código de implementación; diagnose player app publication; why player app shows old live version; storefront required before live snapshot export; test in player app vs published live; game hub livePlayerApp crash; diagnosticar publicacion player app; por que player app muestra version anterior
- Entities: product.architecture, product.contract, runtime, viewer-ui, engine-integration, publication, storefront, player-app

Search bounded architecture, publication and Player App delivery knowledge. Use for Live Interaction export, storefront prerequisites, Test in Player App versus published live, Host QR and Game Hub presentation failures.

## project

### Export project document

- Tool: `live_link__export_project_document`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: export project; download project json; exportar proyecto
- Entities: project.document

Create a turn-scoped JSON artifact containing the active Live Link project document. The binary artifact is transferred directly to Studio and is not included in model context.

### Get project information

- Tool: `live_link__get_project_info`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: identify project; check project access; read project revision; identificar proyecto
- Entities: project

Read the active Live Link project identity, authority, role and revision.

### List publication auto-review decisions

- Tool: `live_link__list_auto_review_decisions`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: inspect auto review; why was publication approved; review publication evidence
- Entities: publication.review-decision, game

Read bounded Game-scoped publication auto-review evidence. Reports and underlying evaluator data are not returned. Available only to Cloud Game authors.

### Query project relationships

- Tool: `live_link__query_project_knowledge`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: find where a project item is used; trace screen interaction relationships; which screen contains this element; buscar dónde se usa una interacción; rastrear relaciones del proyecto
- Entities: project.relationship, viewer-ui.screen, viewer-ui.element, interaction, catalog.item

Search a bounded, ephemeral relationship graph built from the authorized Live Link project. Returns compact project entities, direct relationships, and limited product context without exposing the full workspace.

### Roll back last Agro change

- Tool: `live_link__rollback_last_agro_change`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: undo agro change; rollback previous edit; revertir cambio de agro
- Entities: agro.change

Preview and reverse the latest supported durable Agro change.

## spaces

### List spaces

- Tool: `live_link__list_spaces`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: list spaces; find space; check space readiness; listar espacios
- Entities: space

List bounded Live Link space summaries and readiness states.

## viewer-ui

### Configure an incoming Event

- Tool: `live_link__configure_incoming_event`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: create a Game to App Event; map host state to typed Event fields; open a screen on an incoming Event; recibir un Event desde el estado del host
- Entities: event, event.connection
- Read first: `live_link__list_logic_resources`

Create a Game → App Event with name, signalKey and fields. Use add_fields to extend its schema and rename_contract to rename the Event or wire keys by stable field ID. Use disconnect_screen with connectionId to remove one navigation route. Use remove_list_fields with listFieldId and fieldIds to retire unused item columns. Use retarget_controls to move selected Timer and earning controls to a compatible Event in the same Experience. Use remove_from_experience to unassign a disconnected Event from this Experience while preserving the project resource. Include every declared Event field and List item column in the message. Use retarget_screen with an existing connectionId and a new screenId to preserve its conditions and effects. Optionally provide source.when and source.fields to map a confirmed participant host snapshot. Use set_source with an existing Event and a complete source or null. Use connect_screen with a new connectionId, name and screenId, optionally fromScreenId and a typed field condition. Each edit uses a preview and Studio Undo.

### Create or edit a native Poll

- Tool: `live_link__configure_poll`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: create a native poll from scratch; edit a poll using an incoming roster list; crear una votación desde cero sin Master; vincular las opciones a una lista de un Event; crear mi primera votación con la lista que llega del juego; first ballot with a list of choices from the game
- Entities: poll, event, viewer.screen
- Read first: `live_link__list_logic_resources`, `live_link__get_viewer_screen`

Create or update a Poll in an Experience. Choose fixed options or an Event or shared list. Start and restart controls can independently map listNameFieldId and predicateFieldId to Text fields, along with durationFieldId and voteIdFieldId. Use optionSource eligibility for the Studio default. Set finishOnEmptyOptions to return a result for an empty list. Bind winner and vote ID to result Event fields. Use removeEventControlId to remove a control while keeping its Event. Use create_poll_variant to reuse a voting Master. Read the preview and test the resulting vote.

### Configure shared Session data

- Tool: `live_link__configure_session_data`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: create or update shared session data; connect multiple Event writers to one session value; bind a screen or interaction data list to shared session data; crear datos de sesión compartidos y conectar sus fuentes y listas
- Entities: event, viewer.screen
- Read first: `live_link__list_logic_resources`, `live_link__get_viewer_element`

Create or update a typed session value. For lists, choose rowKeyFieldId $index or a Text column (optional IDs fall back to the original position). A full writer's aliasFieldId reads a session list name from Text; on row updates it checks the supplied name. Map row.indexFieldId and/or row.idFieldId plus row.columnId for one cell. To apply a batch, set fieldId to the incoming List, row.valueFieldId to its scalar item field and select the locator fields inside the same List. Writers replace the saved writer set. Preserve column IDs when renaming keys. Use bind_list for a screen placement, or pass definitionId and componentId for a Data list on an Interaction owned by this Experience. Use remove_columns for unused list columns and remove_unused for a disconnected value. Read current sources and placements before previewing.

### Configure specialized Viewer UI element

- Tool: `live_link__configure_viewer_specialized_element`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: assign playable mini source; sync asset alchemist entry; configure specialized viewer element; configurar componente especializado viewer ui
- Entities: viewer-ui.playable-mini, viewer-ui.asset-alchemist, catalog.playable-mini
- Read first: `live_link__get_viewer_element`, `live_link__list_viewer_specialized_sources`

Preview and atomically assign Playable Mini sources or synchronize immutable published Asset Alchemist entries and target players on existing specialized Viewer UI elements.

### Connect a Playable Mini input

- Tool: `live_link__connect_playable_input`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: connect a Playable Mini input to an Interaction output; conectar una entrada de un Playable Mini
- Entities: playable_mini, interaction.output
- Read first: `live_link__get_catalog_item`, `live_link__get_interaction`

Connect an existing package input to a Ready Interaction output for all placements. Read the catalog item and the Interaction first. Null clears the connection. Studio Undo restores the previous source; the previous Agro rollback receipt is cleared.

### Create interaction

- Tool: `live_link__create_interaction`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: create interaction; add interaction definition; create viewer interaction; crear interacción; nueva interacción
- Entities: interaction, viewer-ui.element, viewer-ui.experience
- Read first: `live_link__list_interactions`, `live_link__list_viewer_experiences`

Preview and create one Live Link interaction master from a Logic template. Optionally assign it to a Viewer UI experience, set the first output reference code used as the Runtime signal key, and place it on a Viewer UI screen.

### Create a voting Instance and wire its Poll

- Tool: `live_link__create_poll_variant`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: create a voting Instance from an existing Master; start a Poll from a game Event and send its winner; crear una variante de votación con otras opciones y enviar la ganadora al juego
- Entities: poll, event, interaction, viewer.screen
- Read first: `live_link__get_poll`, `live_link__list_logic_resources`, `live_link__get_viewer_element`, `live_link__get_interaction`

Reuse the Master and effective layout of a placed voting Instance. Create a sibling Instance, screen, Poll and closing Timer when present. Provide fixed options or optionSource with an Event or shared list. Use the Experience’s Game → App Event to open voting and an App → Game result Event with winnerFieldKey and optional voteIdResultFieldId. Use addWinnerField only on an unused signal-only Event. Keep variantKey stable on retry. Review the ballot and connections before applying. One Studio Undo reverses the edit.

### Create targeted Viewer Interactions

- Tool: `live_link__create_target_panel`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: create map targets; shared Send panel; interacciones de mapa; cajas y bocinas; interactive player roster
- Entities: interaction, viewer-ui.screen, viewer-ui.element, event
- Read first: `live_link__get_viewer_screen`, `live_link__list_logic_resources`, `live_link__list_project_assets`

Create one Master, editable map and roster Instances, shared options and Send Frames and App → Game Events on one Screen. Match exact Image set keys and shared List Text IDs. Use project asset keys, Token prices and cooldowns in seconds. V2 requires a reviewed panel and compatible readers. One Studio Undo reverses the edit.

### Trace an incoming Event through a Poll

- Tool: `live_link__diagnose_poll_flow`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: diagnose a voting screen that opens but cannot accept votes; la pantalla abre pero no deja votar; trace Event navigation and Poll start separately
- Entities: poll, event, viewer.screen
- Read first: `live_link__list_logic_resources`

Inspect the Event's screen routes independently of its Poll controls. Return conditions, effective ballot element/placement IDs, result mapping and configuration issues. A screen change alone does not open voting.

### Edit Viewer UI structure

- Tool: `live_link__edit_viewer_structure`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: create viewer element; place a Playable Mini; duplicate viewer layer; delete viewer element; reorder viewer layers; editar estructura viewer ui
- Entities: viewer-ui.screen, viewer-ui.element, frame, button, text, image, catalog.playable-mini
- Read first: `live_link__get_viewer_screen`, `live_link__list_viewer_specialized_sources`

Preview and atomically create, duplicate, delete, move, and reorder ordinary Viewer UI elements, or place an existing Playable Mini by catalogId.

### Export Player Experience V2

- Tool: `live_link__export_player_experience_v2`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: export player experience; submit experience for review; exportar experiencia del player; enviar experiencia a revisión
- Entities: player-experience.publication, viewer-ui.experience

Preview the saved default Viewer UI experience for publication, then submit that immutable package to Studio review. Preview writes nothing. Commit calls the same submission as Submit Experience to Studio. It does not change the Live Link document, approve the submission, publish to Player App, or mint a website Host QR. A second commit creates another submission.

### Get Viewer UI element

- Tool: `live_link__get_viewer_element`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: inspect viewer element; read element properties; find element actions; ver elemento viewer ui; inspect an option color override on this screen only; revisar el color del contador solo en esta pantalla
- Entities: viewer-ui.element, button, text, image
- Read first: `live_link__get_viewer_screen`

Read compact properties, bindings and actions for one Viewer UI element.

### Get Viewer UI screen

- Tool: `live_link__get_viewer_screen`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: inspect viewer screen; list screen elements; read viewer screen; ver pantalla viewer ui; review viewer layout and overflow at the target screen size; revisar acomodo y márgenes de la pantalla del viewer
- Entities: viewer-ui.screen, viewer-ui.element
- Read first: `live_link__list_viewer_screens`

Read one Viewer UI screen and a paginated list of its element summaries.

### List Logic resources

- Tool: `live_link__list_logic_resources`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: list polls; list timers; list channels; list Event field contracts; listar encuestas; listar temporizadores; listar canales
- Entities: viewer-ui.poll, viewer-ui.timer, channel, event

List paginated Events and their typed fields, Polls, Timers, or channels. Use an Experience ID to scope the inventory.

### List Viewer UI experiences

- Tool: `live_link__list_viewer_experiences`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: list viewer experiences; find viewer experience; listar experiencias viewer ui
- Entities: viewer-ui.experience

List compact, paginated Viewer UI experience summaries.

### List Viewer UI screens

- Tool: `live_link__list_viewer_screens`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: list viewer screens; find viewer screen; listar pantallas viewer ui
- Entities: viewer-ui.screen, viewer-ui.experience
- Read first: `live_link__list_viewer_experiences`

List compact, paginated Viewer UI screen summaries, optionally scoped to one experience.

### List Viewer UI specialized sources

- Tool: `live_link__list_viewer_specialized_sources`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: list viewer specialized sources; find playable mini source; find asset alchemist catalog entry; listar fuentes especializadas viewer ui
- Entities: viewer-ui.playable-mini, viewer-ui.asset-alchemist, catalog.playable-mini
- Read first: `live_link__get_viewer_element`

List paginated Playable Mini sources or published Asset Alchemist catalog entries without embedding remote authority into the Viewer UI document.

### Manage Viewer UI screens and Experiences

- Tool: `live_link__manage_viewer_navigation`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: create viewer screen; duplicate viewer screen; manage viewer experience; set viewer start screen; organizar pantallas viewer ui
- Entities: viewer-ui.document, viewer-ui.experience, viewer-ui.screen
- Read first: `live_link__list_viewer_experiences`, `live_link__list_viewer_screens`

Preview and atomically create, rename, duplicate, remove, group, and choose starting Viewer UI screens and Experiences.

### Navigate Viewer UI

- Tool: `live_link__navigate_viewer_ui`
- Effect: `transient`; permission: `write`; preview: `none`
- Use for: open viewer ui; navigate to viewer element; show viewer screen; abrir viewer ui
- Entities: viewer-ui.experience, viewer-ui.screen, viewer-ui.element
- Read first: `live_link__list_viewer_experiences`

Open a Viewer UI experience, screen or element using stable IDs without changing project data.

### Preview Player Experience V2 export

- Tool: `live_link__preview_player_experience_v2`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: preview player experience export; diagnose player experience export; diagnosticar exportación Player Experience; read export compiler errors without submitting
- Entities: diagnostic, player-experience.publication, viewer-ui.experience
- Read first: `live_link__get_workspace_summary`

Compile the saved default Viewer UI experience for publication and return exact export diagnostics. Requires a clean Cloud workspace and Game author access. Does not save project or asset metadata, submit, approve, publish, or issue a commit token.

### Query project relationships

- Tool: `live_link__query_project_knowledge`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: find where a project item is used; trace screen interaction relationships; which screen contains this element; buscar dónde se usa una interacción; rastrear relaciones del proyecto
- Entities: project.relationship, viewer-ui.screen, viewer-ui.element, interaction, catalog.item

Search a bounded, ephemeral relationship graph built from the authorized Live Link project. Returns compact project entities, direct relationships, and limited product context without exposing the full workspace.

### Exercise a Poll in isolated local Test

- Tool: `live_link__run_poll_test`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: test a vote, timer, tie and outgoing winner payload locally; probar una votación con empate o sin votos y verificar el ganador; examine voting simulation evidence
- Entities: poll, event
- Read first: `live_link__diagnose_poll_flow`, `live_link__get_poll`

Start a fresh native Test session in memory. Send Game → App Events, vote on visible ballots using the diagnostic addresses, and advance the simulated clock. Read per-step screens, votes, rejected inputs and outgoing Poll result keys/payloads. Run once per winner, tie or no votes. This does not change the open canvas, dispatch to a game, contact Player App or spend real currency.

### Configure a currency earning boost

- Tool: `live_link__set_currency_earning_boost`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: combine VIP membership and mission count; combinar condiciones de boost; configure earning boost; set passive income speed; configurar boost de moneda
- Entities: currency, currency.earning_rule
- Read first: `live_link__query_project_knowledge`

Set or remove the host-field speed boost for an existing passive earning rule in Logic → Currencies. Use the owning Experience ID for assigned currencies. Use match all/any with typed field comparisons or channel IDs. Discover existing channels and currency rules first. Confirmed host fields drive published boosts for a single Everyone rule. Channel membership conditions require Test.

### Update Viewer UI behavior

- Tool: `live_link__update_viewer_behavior`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: connect viewer action; bind viewer interaction; configure shared panel; edit viewer behavior; conectar comportamiento viewer ui
- Entities: viewer-ui.element, viewer-ui.screen, interaction, catalog.item
- Read first: `live_link__get_viewer_element`, `live_link__list_interactions`, `live_link__list_catalog_items`

Preview and atomically update validated on-press actions, selection sources, interaction/catalog bindings, and shared panel connections.

### Update Viewer UI element text

- Tool: `live_link__update_viewer_element_text`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: change viewer text; edit button label; replace element copy; cambiar texto viewer ui
- Entities: viewer-ui.element, button, text
- Read first: `live_link__get_viewer_element`

Preview and update the text of one existing Viewer UI text or button element.

### Update Viewer UI elements

- Tool: `live_link__update_viewer_elements`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: edit viewer ui; rename viewer layer; move viewer elements; style viewer elements; assign viewer image; configure responsive viewer layout; configure frame auto layout; configure coin counter; editar viewer ui
- Entities: viewer-ui.element, button, text, image, frame, shape, coin-counter, options
- Read first: `live_link__get_viewer_element`, `live_link__list_project_assets`

Preview and atomically update layer names, responsive layout, frame auto-layout, typography, appearance, visibility, Media Library images, shapes, options, and coin counters on existing Viewer UI elements.

### Update Viewer UI instance components

- Tool: `live_link__update_viewer_instance_components`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: override interaction component; change screen instance copy; move interaction component on screen; change interaction design visibility; editar componente de instancia
- Entities: viewer-ui.interaction-component, viewer-ui.element, interaction
- Read first: `live_link__get_viewer_element`

Preview and atomically override text, description, position, and editor design visibility for components inside one or more screen-local Interaction instances without changing their canonical definitions.

### Update Viewer UI screens

- Tool: `live_link__update_viewer_screens`
- Effect: `persistent`; permission: `write`; preview: `required`
- Use for: resize viewer screen; change screen background; assign viewer session; editar pantalla viewer ui
- Entities: viewer-ui.screen, media-library.asset, preset
- Read first: `live_link__get_viewer_screen`, `live_link__list_project_assets`, `live_link__list_presets`

Preview and atomically update screen dimensions, adaptive sizing, background color/image, and linked session preset.

## workspace

### Clear selection

- Tool: `live_link__clear_selection`
- Effect: `transient`; permission: `write`; preview: `none`
- Use for: clear selection; deselect item; limpiar selección
- Entities: selection

Clear the current transient Live Link selection while keeping the nearest workspace surface open.

### Get diagnostics

- Tool: `live_link__get_diagnostics`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: check errors; inspect warnings; diagnose project; revisar errores
- Entities: diagnostic, persistence

Read bounded validation and persistence diagnostics for the active workspace.

### Get workspace summary

- Tool: `live_link__get_workspace_summary`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: summarize workspace; count project content; check save state; resumir workspace
- Entities: workspace, selection, persistence

Read bounded counts, current surface and persistence state for the active workspace.

### Navigate workspace

- Tool: `live_link__navigate_surface`
- Effect: `transient`; permission: `write`; preview: `none`
- Use for: open workspace tab; change live link surface; navigate workspace; cambiar pestaña
- Entities: workspace.surface

Open one registered Live Link workspace surface without changing project data.

### Preview Player Experience V2 export

- Tool: `live_link__preview_player_experience_v2`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: preview player experience export; diagnose player experience export; diagnosticar exportación Player Experience; read export compiler errors without submitting
- Entities: diagnostic, player-experience.publication, viewer-ui.experience
- Read first: `live_link__get_workspace_summary`

Compile the saved default Viewer UI experience for publication and return exact export diagnostics. Requires a clean Cloud workspace and Game author access. Does not save project or asset metadata, submit, approve, publish, or issue a commit token.

### Query product knowledge

- Tool: `live_link__query_product_knowledge`
- Effect: `none`; permission: `read`; preview: `none`
- Use for: explain product architecture; find implementation source; explain Viewer UI architecture and implementation; explicar arquitectura e implementación de Viewer UI; buscar código de implementación; diagnose player app publication; why player app shows old live version; storefront required before live snapshot export; test in player app vs published live; game hub livePlayerApp crash; diagnosticar publicacion player app; por que player app muestra version anterior
- Entities: product.architecture, product.contract, runtime, viewer-ui, engine-integration, publication, storefront, player-app

Search bounded architecture, publication and Player App delivery knowledge. Use for Live Interaction export, storefront prerequisites, Test in Player App versus published live, Host QR and Game Hub presentation failures.

### Select entity

- Tool: `live_link__select_entity`
- Effect: `transient`; permission: `write`; preview: `none`
- Use for: select project item; open entity; focus item; seleccionar elemento
- Entities: interaction, preset, space, catalog.item

Open and select one existing Live Link entity by its stable product ID.
