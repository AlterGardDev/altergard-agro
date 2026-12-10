# Level design foundations

Design language for any game. This reference is not a tool catalog. Do not invent product tools, catalog keys, or geometry from it. Discover published tools from the live registry only when the user has accepted a concept sheet, or when the user already supplied coordinates.

A route of a single width, told apart only by color, is unfinished in every game.

## Ground unit

The smallest piece of walkable space the game already has. Do not invent one. Do not assume a tile, a hex, or a meter. If the user has not named the unit, call it a ground unit and ask only when a later geometry step needs the real name.

## Extent

How far the world reaches, counted in ground units. A radius, a bounding walk, or the distance from arrival to destination.

## Amount

How many ground units the player actually crosses. Extent and amount are separate. A large extent with a short walk is a different level from a small extent packed with ground.

The amount on the sheet is the route total. Each place also has an amount, and those place amounts add up to the route amount. Joining places while building can move each place's count. The route amount is the number the sheet promised.

## Region

A stretch of the route where the rules, the materials, or the hazards change. Use a region only when the user asked for more than one stretch. A level may have one region. If the user already has a word for a region, keep that word in the sheet. The concept name stays region.

## Place

One beat the body can feel. Use these roles, in the sheet, in route order:

| Role | What the body does |
|---|---|
| `arrival` | Understands where the route ends. This is the first place. |
| `passage` | Moves. Narrower than the rooms it joins. |
| `threshold` | Compresses to the minimum width between two places or two regions. |
| `room` | Widens. Something can happen here that cannot happen in a passage. |
| `branch` | Leaves the route and returns. |
| `destination` | The place the arrival pointed at. |

## Width

How many ground units across a place. The route's rhythm is the change of width. A region whose places share one width is unfinished when that region holds more than a short walk. A short walk is 12 ground units. A game profile may replace that number later. The foundations keep 12.

## Landmark

Something the player can name and walk toward. Record the role, not an object. Do not invent a catalog object, a prop, or a material to stand in for it. Color is not a landmark. A material swatch does not make a region.

## Gesture

One approved edit is one place, or one place plus the passage or threshold that leaves it. The whole world is several gestures. How many vertices or ground units fit in one product call is a property of that product, read from its live tools when geometry starts. It is not a concept.

## Concept sheet

Answer a design request with this sheet and then stop:

- Extent and amount, in ground units.
- Places in order. Each place has a role, a width, and an amount.
- The landmark's role at the arrival, with no invented catalog object.
- Regions only when the user asked for more than one stretch.

Do not call a paint, placement, or generation tool. Do not search a catalog for props. Show the sheet and wait until the user keeps it or changes it.

When the user already supplies coordinates, a polygon, or a stroke, skip this sheet and use the published geometry tools.

## Sheet check

Before the sheet is shown, run [check-concept-sheet.mjs](check-concept-sheet.mjs). The check reads the sheet only. It does not invent coordinates, read a catalog, or spend a credit. A request that already supplies geometry skips this check.

The result is accepted, or a list of these codes:

| Code | When |
|---|---|
| `arrival_missing` | The first place is not an arrival. |
| `destination_missing` | No place has role destination. |
| `landmark_missing` | The sheet does not name a landmark role. |
| `constant_width_region` | Every place in the route, or in one region, has the same width, and that amount is more than a short walk. |
| `threshold_missing` | Two named regions meet and neither the new place nor the place before it is a threshold. |
| `amount_out_of_band` | The place amounts do not add up to the route amount. |

Show an accepted sheet and wait. Show the codes when the check rejects the sheet, and do not paint. Paint only after the user keeps a sheet this check accepted.
