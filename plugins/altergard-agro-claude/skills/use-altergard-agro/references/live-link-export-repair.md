# Repair a known Player Experience export failure

Use this only after the user asked to export or submit the saved default Viewer UI experience.

The export preview writes nothing. A compiler rejection inserts no submission. One pass, then one new preview.

## The one repair

Apply a repair only when every error is `missing_interaction` with the exact message `Interaction definition "<name>" must be Ready.`

When the tool result includes `error.details.repairs`, that list is the route. For each item, call `live_link__update_interaction_metadata` with that item's `input` (`interactionId` and `status: "ready"`). Preview each call and wait for Studio approval. Do not rename, restyle, or change any other field.

When the result has no `repairs` array, resolve each quoted name with `live_link__list_interactions`. Continue only when every name matches exactly one definition and that definition is still draft. Use that definition id. Zero matches, more than one match, or a definition that is already Ready stops the route.

Then preview `live_link__export_player_experience_v2` once. If that preview is clean and the user asked to submit, commit that preview. If it rejects again, show the diagnostics and stop. Do not run the repair a second time.

If that export tool is not published for hosted Agro access, leave the definitions unchanged and say the preview cannot be read. Do not click Export in the browser to discover or repeat the diagnostics.

## Stop

Show the diagnostics and stop when any error has another code or another message. That includes a missing definition, an ambiguous binding, a legacy connection, and every `unsupported_binding` (component composition, HTML or Playable inside the interaction, touch styles, borders, cooldowns, selection, or adaptive layout). Do not rewrite the screen to make the export pass.

Do not mark Ready any interaction the diagnostic did not name. Do not approve the submission, call Publish to Player App, patch a submitted candidate, or mint a Host QR.
