# Live Link authoring and verification

Apply these workflows in the bound Experience. Discover the registered operations before calling them. Read stable IDs from the project. A display label is editable and is never a routing key.

## Trace an Event through a ballot

1. Find the Experience, the canonical incoming and outgoing Events, the expected screen and the Poll. Inspect direction, audience, field IDs, types and required fields. Inspect its effective placement, including Instance and local overrides.
2. Use `diagnose_poll_flow` with the incoming Event, expected screen and Poll. Compare two independent connections: the Event opens the screen, and the Event starts the Poll. Inspect enabled flags, conditions and any source-screen filter separately. Opening a screen alone leaves an idle ballot. A Poll may deliberately run on the current screen without a navigation route.
3. Read the closing Timer, fixed options or Event-list mapping, and the result Event's field bindings. A winning option ID is distinct from its display label. Check the first missing connection before proposing a change. A static connection or saved draft is configuration evidence only.

## Exercise the local voting loop

Use `run_poll_test` on the saved or currently loaded Experience. It creates a fresh isolated session with the native Viewer Test engine. Start from its configured start screen. Send the incoming Event with typed payload, vote using the visible Poll component's returned element ID (and placement ID for a nested ballot), then advance the simulated clock or send the configured close Event. Use the ballot addresses from the diagnostic. For a button with a manual vote Behavior, inspect its option ID and any placement override, then exercise that button in its own UI. The isolated tool votes through native Poll components. Read each step's screen, status, accepted votes, canonical result Event key, payload and count. An accepted incoming Event can leave the Poll idle.

Use a separate run for each winner, a tie with two participants, and a run without votes. For an extra round, advance the clock a second time. In a random tie accept any tied option ID. Re-advance once after resolution and verify the count stays unchanged. A configured valid result Event fires once for a finished run. A cancelled run or a Poll without a result Event produces none. If a round intentionally ends with no winner, compare its actual status and payload against the configured policy. For a variant, also exercise the original ballot and compare its participants, options and output. Use typed IDs even when two options display the same label.

Label the evidence as isolated local Test. User-visible Viewer UI, a connected Player App, Unreal and public Runtime each require a separate observation in that surface. Report blocked steps precisely. Simulated prices and balances stay within Test.

## Author a native Poll

- For a visual sibling, use `create_poll_variant` on an existing placed native voting Instance. Preserve its Master. Inspect the independent Poll and Timer after saving. Keep the variant key stable on retries.
- For a first ballot, use `configure_poll` in create mode with the Experience, an existing screen, a new stable Poll ID, and fixed options or a typed roster from a Game → App Event. For an existing Poll use update mode, send only the settings that should change and re-read its placements first. For a deadline, select an existing enabled session Timer or supply createCloseTimer with a new ID, name and duration in seconds. Prefer a dedicated Timer for ballots that can overlap. Set a start Event and a screen route only when the requested flow uses them.
- After creating a first ballot, read the returned screen and element ID. Check that the element is a native Poll with the new Poll ID and use its address for a vote in local Test.
- Map a roster List to its item ID (Text or Number) and label (Text) by field ID. Deliver the roster before starting the round or in the starting Event itself. A new list applies to the next run. Test a reordered list and confirm the same option still sends the same ID. Map the winner into the declared outgoing Text field. Inspect every other required field.
- When a team supplies a Playable Mini with its own voting lifecycle, inspect its published inputs and outputs. Keep that package's contract and test its bridge through its supported host. Native Poll tools operate on native Poll resources.

## Choose the scope before editing

Read the effective element on its screen, the Instance, its Master and the resource's uses. A placement override changes one occurrence. Changing an Instance reaches its placements that inherit that property. A Master change reaches inheriting Instances. A shared Poll or Timer can have multiple consumers even on different screens. List the affected names and stable IDs in the preview. For “only here”, prefer a placement override supported by the operation. For a sibling, create an Instance. Change a shared Master only for an explicitly shared change. If the active tool cannot write at the intended scope, identify the exact editable control in Studio and leave the broader scope intact. After saving, compare a sibling as well as the target. A roster change on a shared Poll also reaches its other ballots. If the user wants the roster to change on just one screen, identify its other consumers before editing.

## Pick the source and type of data

| Requested behavior | Source and check |
| --- | --- |
| Switch a map when a match begins | Game → App Event with a Text map ID. Use an image-set option ID and keep its configured default. Test a matching ID and the documented fallback. |
| Boost earning while a condition holds | Confirmed game-state binding with an explicit type and comparator. For VIP and three missions use an all-group with the configured Channel or Boolean and a Number ≥ 3. Test the condition becoming true and false. |
| Vote on a roster supplied by the game | Game → App Event List plus stable item ID and display-label fields. Test a missing/invalid list and a valid round. |
| Send the winner to gameplay | Canonical App → Game Event with the result field bound to the winning option ID. Use the actual emitted key and payload as evidence. |

Read the defaults, audience and ownership. For an unknown field, surface its missing contract. Preserve the declared type and report which field the user must select. Only advertise write operations supported in the bound tab.

## Review Viewer and Host layouts

For Viewer UI, inspect the screen, parent, effective bounds, stacking, inherited values, text and active options. Use the actual target dimensions and the long-label and empty states. For Host UI, select the Host Interface, screen state, input (touch, mouse or gamepad) and orientation before inspecting its layers. A fix to the viewer ballot has different targets from a change to the host's Go Live control. Compare at least the requested layouts; check overflow, hit targets, safe area and focus using the relevant preview when available. Distinguish an inspected layout value from an observed render or an input actually exercised. For a single existing element, use its scoped appearance tool when that property is supported. For a screen design or screen-wide restyle, follow the Viewer UI proposal process.
