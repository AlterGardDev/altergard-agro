# Viewer UI screen proposal

Date: 2026-11-10.
Status: **Procedure.** Adapter `0.32.0`, revision `34`, and the 48-tool registry
include generated image import. That registry is not deployed.

The same text is kept in
`docs/implementation/live-link-agro-screen-proposal.md` (Live Link) and
`references/live-link-screen-proposal.md` in the installed `use-altergard-agro` skill
(Studio).

When the user asks to design, propose, restyle, or build a Viewer UI screen,
follow this procedure. Discover published tools from the live registry. Confirm
each tool name there before calling it. Do not call a Viewer UI write, an asset
import, or an interaction placement until the user accepts the HTML proposal
and its image files.

## Read, and leave the document alone

Read the open project and the target screen. Record the colors, type, radius,
and density already used on that project's screens. List the interactions that
already exist when the screen fires the game, and the Media Library images
those screens already use. Continue the proposal if the Live Link session does
not match the gateway. Stop before the import and say that the session cannot
accept writes.

Do not apply another game's palette. A color that belongs to one project stays
in that project.

## HTML proposal

Write one disposable file at
`D:\Tests\LiveLink\proposals\<project-slug>\<screen-slug>\index.html`.
If `D:\Tests` is unavailable, stop. Do not write the proposal into a repository
or onto `C:`.

The page is one phone screen. Use the target screen's width. When that width is
unknown, use 390. Mark the phone with `data-viewer-root`. Mark every region:

| Attribute | Values |
|---|---|
| `data-viewer-kind` | `frame`, `text`, `image`, `shape`, `button`, `coin_counter` |
| `data-viewer-name` | Stable name, unique on the page |
| `data-viewer-layout` | `free`, `row`, or `column` on a frame. Omit it on other kinds |
| `data-viewer-image` | Path of a file in this proposal folder. On a frame, image, shape, or coin counter that shows that file |
| `data-interaction-ref` | Output reference code of an interaction that already exists. Only on the region that fires the game |

A region with `data-interaction-ref` is that interaction. Do not also mark it
as a `button`. The plate, shore, or seal behind it is a separate frame or
image. The interaction sits on that plate. It is not redrawn as a new button.

The proposal may use a solid fill, a radius, opacity, a row, a column, and an
image. A frame may show an image as its cover. An image element may use
`cover`, `contain`, or `fill`, and a solid, dashed, or double border. A shape
is a square, a circle, or a triangle. Type is one of Inter, Barlow, Rajdhani,
Space Grotesk, Outfit, Roboto, or IBM Plex Mono. Character — color, density,
illustration — comes from the open project.

The copied page does not use `box-shadow`, `filter`, `backdrop-filter`,
`linear-gradient`, or `radial-gradient` on an element. Paint that richness
inside an image file instead. A typeface outside the seven families stays on a
separate exploration sheet and is not copied.

## Visual assets

Generate every new texture, plate, medallion, seal, and icon as its own file
next to the HTML, under `textures/` or `icons/` in the same proposal folder.
Point `data-viewer-image` at that file. Reuse a Media Library image the open
project already has instead of drawing a second copy. Do not redraw an icon
that already lives inside an interaction. The new file is the plate or the
frame around that interaction.

## Check

From the Studio repository, run:

`node <installed-skill-root>/references/check-screen-proposal.mjs <proposal-folder>`

The checker reads the HTML and the image paths. It does not import, measure, or
write Live Link. If it prints codes, show the codes and stop. The codes are
`root_missing`, `kind_invalid`, `name_missing`, `name_duplicate`,
`image_missing`, `interaction_as_button`, and `forbidden_style`. An accepted
check is not the user's acceptance.

Open the HTML in the browser and show it. Then stop.

## Acceptance

Revise the HTML and its image files until the user accepts them. Acceptance is
explicit and covers the picture and the files. Silence is not acceptance.

## Import

Import each accepted generated image into the Media Library of the Live Link
project that is open. Do not import it into the website, another game, or
another Live Link project.

Call `live_link__import_generated_image` with the file name, the mime type,
and the content. SVG uses `encoding: utf8`. PNG, JPEG, and WebP use
`encoding: base64`. Confirm the tool is in the active runtime registry before
calling it. One image per preview. Wait for Studio approval. The import writes
the library and does not place the image on the screen. Do not send a disk
path. A file the user selected by hand still uses `live_link__import_project_asset`
and an attachment id from that turn.

If the session does not match the gateway, stop before the first import.

## Transfer table

Measure each region with `getBoundingClientRect` against `data-viewer-root`.
Round to whole pixels. The table has one row per region: name, kind, x, y,
width, height, fill, radius, opacity, text, font family, font size, parent
name, layout, interaction reference, image file, and the Media Library key
returned for that file.

## Copy

Call the published structural edit for new ordinary frames, text, images,
shapes, buttons, and coin counters. Call the published element update for the
measured box, the style, and the imported image. A frame that names
`data-viewer-image` shows that library image. Place the existing interaction
for a row that has `data-interaction-ref` on top of its plate. Each call is
one bounded preview. Wait for Studio approval. Do not export, approve a
submission, publish, or deploy.

Then look at Design and Preview with the user. Keep the HTML and the image
files as the reference. The player runs the Live Link document.

## Left unchanged

No global palette, no required type scale, no new review tool, and no rewrite
of a published Agro contract. An existing screen is redesigned only when the
user asked to redesign that screen.
