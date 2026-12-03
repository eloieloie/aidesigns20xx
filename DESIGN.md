---
name: AI Designs
description: A station hall of live web designs, listed on a split-flap departures board.
colors:
  hall: "#060606"
  hall-deep: "#0c0c0c"
  hall-ink: "#a9a69c"
  enamel-white: "#ffffff"
  signal: "#ffc61a"
  signal-bright: "#ffd54d"
  clock-amber: "#d39b00"
  housing: "#141414"
  housing-plinth: "#1a1a19"
  housing-lift: "#262622"
  boarding-shade: "#1f1d16"
  flap: "#242424"
  flap-lo: "#1b1b1b"
  hinge: "#070707"
  seam: "#000000"
  rule: "#1f1f1e"
  scroll-thumb: "#4a4a46"
  paper: "#f2f0e8"
  paper-dim: "#b8b5ab"
  lamp-off: "#3a3a36"
  clock-rim: "#e9e7df"
  clock-line: "#c9c6bb"
typography:
  display:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.2rem, 4.2cqi, 3.4rem)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0.01em"
  sign:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.32rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0.005em"
  title:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 800
    lineHeight: 1.2
  body:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.08em"
  label-sm:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.68rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.14em"
  flap:
    fontFamily: "Overpass Mono, ui-monospace, Menlo, monospace"
    fontSize: "1em"
    fontWeight: 700
    lineHeight: 1
  code:
    fontFamily: "Overpass Mono, ui-monospace, Menlo, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  flap: "2px"
  glass: "4px"
  chip: "5px"
  plate: "6px"
  sign: "7px"
  housing-sm: "8px"
  housing: "10px"
  lamp: "50%"
spacing:
  flap-gap: "2px"
  sm: "10px"
  md: "14px"
  lg: "24px"
  gutter: "clamp(16px, 2.4vw, 36px)"
  section: "clamp(48px, 7vw, 96px)"
components:
  button-signal:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.housing}"
    typography: "{typography.label}"
    rounded: "{rounded.plate}"
    padding: "0 16px"
    height: "40px"
  button-signal-hover:
    backgroundColor: "{colors.signal-bright}"
    textColor: "{colors.housing}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.enamel-white}"
    typography: "{typography.label}"
    rounded: "{rounded.plate}"
    padding: "0 16px"
    height: "40px"
  button-line-hover:
    backgroundColor: "{colors.enamel-white}"
    textColor: "{colors.housing}"
  button-line-dark:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.plate}"
    height: "40px"
  button-line-dark-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.housing}"
  button-icon:
    rounded: "{rounded.plate}"
    width: "40px"
    height: "40px"
  sign-plate:
    backgroundColor: "{colors.hall}"
    textColor: "{colors.enamel-white}"
    typography: "{typography.sign}"
    rounded: "{rounded.sign}"
    padding: ".42em .8em .32em"
  flap-cell:
    backgroundColor: "{colors.flap}"
    textColor: "{colors.paper}"
    typography: "{typography.flap}"
    rounded: "{rounded.flap}"
    width: "1.05em"
    height: "1.5em"
  flap-cell-boarding:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.housing}"
  indicator-label:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.housing}"
    rounded: "{rounded.glass}"
    padding: "7px 10px 5px"
  board:
    backgroundColor: "{colors.housing}"
    rounded: "{rounded.housing}"
  board-row:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.plate}"
    padding: "9px 8px 8px"
  board-row-hover:
    backgroundColor: "{colors.housing-lift}"
  board-row-current:
    backgroundColor: "{colors.boarding-shade}"
  screen:
    backgroundColor: "{colors.housing}"
    rounded: "{rounded.housing}"
    padding: "12px"
  monitor-label:
    backgroundColor: "{colors.housing-plinth}"
    textColor: "{colors.enamel-white}"
    padding: "10px 12px 11px"
  segmented-active:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.housing}"
    rounded: "{rounded.chip}"
    height: "34px"
  hold-toggle:
    backgroundColor: "rgba(255, 255, 255, .12)"
    textColor: "{colors.enamel-white}"
    rounded: "{rounded.chip}"
    height: "32px"
    padding: "0 12px 0 10px"
  prompt-field:
    backgroundColor: "#1d1d1c"
    textColor: "{colors.paper}"
    typography: "{typography.code}"
    rounded: "{rounded.plate}"
    padding: "14px"
---

# Design System: AI Designs

## Overview

**Creative North Star: "The Departures Hall"**

The gallery is a European station hall at night. The ground is near-black and the furniture is black hardware one step lighter, picked out by a thin light edge: a Solari split-flap departures board, a bezelled big screen where one design boards and runs live, and a wall of platform monitors. Everything that is not a design behaves like station hardware. Signage is black enamel plates with a white keyline and heavy white caps; every listed fact (number, destination, type) sits in mechanical flap cells; status is lit in one signal yellow. The work inside the screens is colourful and varied; the frame around it is deliberately limited to black, off-white and yellow so the designs lead.

Density is that of a real board: compact, tabular, strictly gridded, readable at a glance. Motion is mechanical and short: flaps clatter through a few random characters before settling, panels slide straight, monitors lift a few pixels. Nothing floats, glows or bounces. Under reduced motion the flaps set instantly and the timed departure cycle starts held.

The hall is flat black plus physical objects. Hardware separates from the ground by a one-step lift in value and a 1px light edge, with soft black drop shadows beneath for weight, never by gradients or glassy effects. The only gradient in the system is the hinge split across a flap cell.

**Key Characteristics:**
- Near-black hall ground, hardware housings one step lighter with a 1px light edge, off-white flap lettering, one signal yellow.
- One type family in two cuts: Overpass for signage and copy, Overpass Mono for every flap cell.
- Split-flap cells as the universal carrier for indexed data (numbers, destinations, type codes).
- Black enamel sign plates with an inset white keyline for section names and the brand.
- Only the boarding item is lit: yellow lamp, yellow number cells, yellow progress line.
- Each design keeps its own tint, shown only as a small chip and as its waiting-screen ground.
- Mechanical motion: flips of a few dozen milliseconds, straight slides, no glow.

## Colors

A railway palette at night: two near-blacks a step apart for the hall and its hardware, warm off-white lettering and a single signal yellow.

### Primary
- **Hall Black** (#060606): the hall ground behind everything, the fill of every sign plate, the viewer backdrop, the scrollbar track and the browser theme colour. The darkest surface in the system; nothing but signage and copy sits directly on it.
- **Hall Deep** (#0c0c0c): the lower hall (the "All platforms" monitor wall); a barely raised black that separates the band from the concourse together with a 1px Rule line, without a new hue.
- **Hall Ink** (#a9a69c): secondary copy set directly on the hall (the imperative line, the boarding description, the "Next" line, the wall line, monitor descriptions).
- **Enamel White** (#ffffff): sign lettering and keylines, line-plate text and outline on the hall, emphasised words on the hall, titles on hardware, the clock face.

### Secondary
- **Signal Yellow** (#ffc61a): the lit state. The Now Boarding label, the boarding row's number cells and lamp, the primary "Open full view" plate, the active segmented option, the departure progress fill, the hover chip on the big screen, the focus ring and text selection.
- **Bright Signal** (#ffd54d): hover state of a signal plate only.

### Tertiary
- **Clock Amber** (#d39b00): the station clock's seconds hand and centre pin only. A darker, duller amber than Signal Yellow so the clock never reads as a lit state.

### Neutral
- **Housing Black** (#141414): every piece of hardware: board, screen bezel, indicator strip, monitor bezels, viewer bar, footer, prompt card. Also the text colour on yellow and on a white plate turned over, and the clock's hands and ticks.
- **Housing Plinth** (#1a1a19): the label strip under each monitor bezel.
- **Housing Lift** (#262622): a board row under the pointer.
- **Boarding Shade** (#1f1d16): the warm-dark ground of the boarding row, the row that carries the yellow.
- **Flap Upper / Flap Lower** (#242424 / #1b1b1b): the two halves of a flap cell, split by the **Hinge** (#070707) line.
- **Seam** (#000000): the hard joins inside hardware: the 2px rule under the board head and under the viewer bar, and the 1px seam between a monitor bezel and its label strip.
- **Rule** (#1f1f1e): the 1px top line of full-bleed bands on the hall (the "All platforms" band and the footer).
- **Scroll Thumb** (#4a4a46): the scrollbar thumb on the page and inside the board.
- **Flap Paper** (#f2f0e8): flap lettering and primary copy on black.
- **Dim Paper** (#b8b5ab): secondary copy on hardware (column heads, via lines, type codes, footer line, viewer type, prompt hint).
- **Lamp Off** (#3a3a36): an unlit row lamp.
- **Clock Rim / Clock Line** (#e9e7df / #c9c6bb): the station clock's outer rim and the fine stroke around its white face.

### Named Rules
**The One Lamp Rule.** Signal yellow marks only what is boarding, active, focused or the primary action. If a yellow element does not answer "what is live or what do I press now", it is not yellow.

**The Two Blacks Rule.** The hall and its hardware are both black, one step apart: Hall Black is the wall, Housing Black is equipment mounted on it, and the step is only legible because mounted hardware carries the 1px light edge (see Elevation & Depth). Never set hardware at the hall's value or drop its edge. Secondary copy takes the ink of its surface: Hall Ink on the hall, Dim Paper on hardware.

**The Tint Chip Rule.** A design's own colour appears only as its 10px tint chip on the board and as the ground of its waiting screen (with ink chosen for contrast). Design tints never colour the hall, the housings or the plates.

## Typography

**Display Font:** Overpass (with Helvetica Neue, Arial)
**Body Font:** Overpass (with Helvetica Neue, Arial)
**Label/Mono Font:** Overpass Mono (with ui-monospace, Menlo)

**Character:** Overpass is a highway-signage face; in heavy weights and caps it reads as enamel station signage, in regular weight as plain timetable copy. Overpass Mono gives every flap a fixed-width cell so the board holds one strict character grid. Both are self-hosted variable fonts (Overpass 100–900, Overpass Mono 300–700) with `font-display: swap` and preloaded Latin subsets.

### Hierarchy
- **Display** (900, clamp(1.2rem, 4.2cqi, 3.4rem), 1): a design's name on its waiting screen, uppercase and balanced, scaled to the screen's container width.
- **Headline** (900, 1.5rem, 1, 0.01em, uppercase): the board title "Departures"; the prompt card title at 1.2rem.
- **Sign** (900, 1.32rem, 1, uppercase): enamel sign plates; 1.02rem for small plates (section and footer signs), 1.12rem on mobile.
- **Title** (800, 1rem–1.05rem, 1.2): monitor names and the viewer title, single line with ellipsis.
- **Body** (400, 1rem, 1.5, max 62ch): the boarding design's description; the imperative line at 600 weight, 1.02rem.
- **Body Small** (400, 0.9rem, 1.45, max 52ch): monitor descriptions, footer line, prompt hint.
- **Label** (800, 0.72–0.82rem, 0.08–0.12em, uppercase): plates, hold toggle, segmented buttons, the Now Boarding label.
- **Label Small** (800, 0.66–0.68rem, 0.14em, uppercase): board column heads and type names under monitors and in the viewer.
- **Flap** (Overpass Mono 700, uppercase, line-height 1): every flap cell. Size is set by the container, not by a fixed scale: the board derives a `--cell` size from its width (9.5px–18px), the indicator uses clamp(15px, 2.85cqi, 30px), monitor labels 14px, the viewer 15px.

### Named Rules
**The Strict Grid Rule.** Indexed data on the board is set in flap cells: one character per fixed cell, Overpass Mono 700, uppercase, with a 2–3px gap. Long destinations drop whole words to fit the cell count (20 cells, 13 on narrow boards); they never shrink cells, wrap or ellipsize inside the flaps.

**The One Family Rule.** Overpass and Overpass Mono are the only faces. Hierarchy comes from weight (400 to 900), caps and tracking, not from a second family.

## Layout

The hall is a full-bleed black page with a fluid gutter (clamp(16px, 2.4vw, 36px)) on every band. Bands stack top to bottom: the hall top (sign at left, imperative centred, clock and credit plate at right, on a three-column auto/1fr/auto grid), the concourse, the monitor wall on Hall Deep under a 1px Rule line, and a Housing Black footer under the same 1px Rule line.

The concourse is a two-column grid, minmax(0, 1.5fr) for the platform and minmax(400px, 1fr) for the board, so the board takes the platform column's height and scrolls its rows inside its own housing. The platform stacks the indicator strip, the 16:10 big screen and a foot row (description and plates at left, hold toggle and next-departure line at right).

The monitor wall is an auto-fill grid of 16:10 monitors at minmax(320px, 1fr), with gaps of clamp(26px, 3vw, 40px) by clamp(18px, 2vw, 28px). Monitors load their live iframe as they near the viewport (300px margin) and unload when far away (1400px).

Live previews are rendered at 1280×800 and scaled to their glass with a transform, so every design is seen at desktop fidelity.

Spacing rhythm: 2–3px inside flap grids, 10px between plates and small controls, 14px between stacked platform parts, 24px between header groups, and clamp(48px, 7vw, 96px) of vertical padding on major bands.

Responsive behaviour:
- **≤1100px:** the concourse becomes one column; the board stops containing its height and lists all rows in flow.
- **≤760px:** the imperative drops below the sign, the header credit plate hides (it stays in the footer), the platform foot stacks, monitors go one per row, the big screen shows the design at native mobile width (390:560), and the viewer drops device widths and the recreate prompt.
- **≤560px:** destination flaps drop from 20 cells to 13.

## Elevation & Depth

Hybrid, black on black: the hall is flat, and the hardware on it is separated by three quiet means at once. It sits one step lighter in value (Housing Black on Hall Black); every mounted piece (indicator strip, big-screen bezel, board, monitor bezel and label strip) carries a 1px light edge, an inset white hairline at 8% that catches its outline the way a station lamp catches a metal rim; and it keeps deep, soft, black drop shadows with large negative spread, which on the black hall read only as a faint weight underneath. Full-bleed bands (the platforms band, the footer) take a 1px Rule line on top instead of an edge. Inside the housings everything is flat apart from two tactile insets: a faint top highlight on each flap cell and a recessed lamp.

### Shadow Vocabulary
- **Edge** (`box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .08)`): the hardware outline against the black hall; layered first, before the drop shadow, on the indicator, screen, board, monitor bezel and monitor label.
- **Housing** (`box-shadow: 0 28px 50px -24px rgba(0, 0, 0, .85)`): board and big-screen housings.
- **Strip** (`box-shadow: 0 14px 30px -16px rgba(0, 0, 0, .7)`): the Now Boarding indicator strip.
- **Monitor rest / lift** (`0 14px 28px -16px rgba(0, 0, 0, .6)` → `0 22px 34px -18px rgba(0, 0, 0, .7)`): monitor bezels, lifting 4px on hover or focus.
- **Sign** (`inset 0 0 0 3px #060606, inset 0 0 0 5px #fff, 0 10px 22px -10px rgba(0, 0, 0, .6)`): the black enamel plate with its white keyline and a short drop.
- **Chip** (`0 6px 16px -6px rgba(0, 0, 0, .6)`): the "Open full view" chip over the big screen.
- **Viewer frame** (`0 0 0 10px #141414, 0 30px 60px -24px rgba(0, 0, 0, .9)`): a Housing Black bezel drawn around the full-screen preview.
- **Modal** (`0 40px 80px -30px rgba(0, 0, 0, .9)`): the prompt card over a black scrim (rgba(0, 0, 0, .78)).

### Named Rules
**The Heavy Hardware Rule.** Shadows are black, soft and offset downward with a negative spread; they say "a heavy object mounted on the wall". No coloured shadows, no glows, no hard offset shadows.

**The Light Edge Rule.** On a black hall a shadow cannot carry an outline, so the 1px light edge does: every piece of mounted hardware gets it, at 8% white and never brighter. It is a hairline, not a border, a glow or a highlight.

## Shapes

Small, firm radii throughout: real hardware with eased corners, never pills. Flap cells 2px; screen glass and small labels 4px; chips, the hold toggle and segmented options 5px; plates and board rows 6px; enamel signs 7px; small housings (indicator, monitors) 8px; large housings (board, screen, prompt card) 10px. The only circles are the row lamps and the station clock. Monitor bezels are square-bottomed (8px 8px 0 0) and sit on a label strip with the matching bottom corners, separated by a 1px Seam line. Plate outlines are drawn with inset box-shadows rather than borders, so they never shift layout. Icons are inline SVG strokes with square caps, matching the signage.

## Components

### Buttons (plates)
Enamel station plates: heavy, tracked caps on a 40px-high rectangle, outlined with an inset keyline.
- **Shape:** gently eased rectangle (6px), height 40px, padding 0 16px; icon-only plates are 40×40.
- **Signal (primary):** Signal Yellow with Housing Black text. One per view: "Open full view", "New tab" in the viewer, "Copy prompt". Hover goes to Bright Signal.
- **Line (on the hall):** transparent with a 2px inset white keyline (85% white) and white text; hover fills white with Housing Black text, like a plate turned over.
- **Line dark (on hardware):** transparent with a 2px inset Flap Paper keyline at 50% and Flap Paper text; hover fills Flap Paper with Housing Black text.
- **Active:** presses down 1px. Colour transitions are 0.18s ease.

### Sign plate
The brand mark and section names ("AI Designs", "All platforms"): a black enamel plate in Hall Black, a 3px black margin then a 2px white keyline inset, white Overpass 900 caps, 7px corners, short drop shadow. The white keyline is what makes it read on the black hall and on the footer. It is signage, not a button; its only interactive use is the home link.

### Split-flap cell (signature)
Each character is a fixed cell (default 1.05em × 1.5em) with an upper flap (#242424) and lower flap (#1b1b1b) split by a 1px hinge line, a faint top highlight and 2px corners. A change flips the cell through 2–6 random characters from A–Z and 0–9 before settling: the old upper leaf falls 90° over the hinge (28ms, ease-in, darkening), then the new lower leaf swings down (28ms, ease-out, from a brighter tone). Cells in a row start 22ms apart; board rows start 45ms apart after a 250ms lead. With reduced motion, characters are set directly.

### Departures board
A Housing Black housing (10px) with the light edge, titled "Departures" in Headline caps, column heads in Label Small Dim Paper (No. / Destination / Type), separated from the rows by a 2px Seam rule. Each row is a button on a four-column grid: two number cells, destination cells with a via line beneath (tint chip plus Dim Paper text, ellipsized), four type-code cells in Dim Paper, and a 12px lamp. Hover warms the row to Housing Lift and turns the number yellow. The boarding row sits on Boarding Shade, its number cells become solid Signal Yellow with black figures, its via line brightens to Flap Paper and its lamp lights. Rows scroll inside the housing with a thin Scroll Thumb scrollbar.

### Now Boarding strip and big screen
A Housing Black strip with the light edge, a yellow "Now boarding" label, two number cells with yellow figures and the destination cells. Below it, the big screen: a 12px Housing Black bezel with the light edge (8px on mobile) around 16:10 glass with the live design. While a design loads, a curtain shows its tint and name. Hover or focus raises a yellow "Open full view" chip from the lower left (6px slide, 0.3s ease-out). The departure cycle (12s per design) is shown as a 4px progress line in yellow under a translucent white "Hold" toggle; held, the line turns 50% white.

### Monitor wall
Each design as a black-bezelled monitor (9px bezel) showing its live page, on a plinth label strip with two flap number cells, the title and the type in Label Small; bezel and label both carry the light edge and meet at a 1px Seam line. Hover or focus lifts bezel and label 4px together (0.35s, cubic-bezier(.16, 1, .3, 1)) and turns the number cells yellow. A short description follows in Body Small Hall Ink.

### Navigation
There is no menu. Wayfinding is the sign plate (home), the board rows, the monitors and the viewer bar. The viewer bar is a Housing Black strip over the Hall Black viewer backdrop, closed by a 2px Seam rule, with a "Departures" back plate, flap number plus title and type, a segmented device switch (inset dark track #262624, active option solid yellow), and line-dark plates for prompt, previous and next, ending in the signal "New tab" plate.

### Inputs / Fields
The only field is the read-only recreate prompt: a dark well (#1d1d1c) with a 1px inset #33332f outline, 6px corners, Flap Paper text in Overpass Mono 13px/1.55.

### Station clock
A white-faced SVG clock showing live local time: a Clock Rim ring, a fine Clock Line stroke around the face, Housing Black butt-capped hour and minute hands, 60 ticks (heavier at hours), and a thin Clock Amber seconds hand and pin. It is the hall's one real-world instrument; keep it accurate and keep it mechanical.

## Do's and Don'ts

### Do:
- **Do** set the hall on Hall Black (#060606) and put every piece of hardware in Housing Black (#141414) with the 1px light edge and the Housing drop shadow.
- **Do** carry numbers, destinations and type codes in split-flap cells in Overpass Mono 700 caps, fitting long names by dropping whole words.
- **Do** reserve Signal Yellow (#ffc61a) for the boarding item, the one primary plate in view, the active option, progress and focus.
- **Do** name sections with an enamel sign plate (Hall Black, inset white keyline, white 900 caps).
- **Do** show designs live in their real pages, rendered at 1280×800 and scaled, inside a black bezel.
- **Do** keep motion mechanical and short (28ms flip leaves, 0.15–0.35s state changes, straight 4–6px slides), and turn flips and auto-cycling off under reduced motion.
- **Do** pair ink with its surface: white or Hall Ink on the hall, Flap Paper or Dim Paper on hardware, Housing Black on yellow and on a white plate.
- **Do** separate full-bleed bands on the hall with a 1px Rule line (#1f1f1e), and joins inside hardware with Seam black.

### Don't:
- **Don't** add a second typeface family or set flap cells in the proportional Overpass.
- **Don't** use yellow decoratively, and don't light more than one row as boarding.
- **Don't** let a design's tint colour the hall, housings or plates; it lives only in its chip and its waiting screen.
- **Don't** use glows, coloured shadows, hard offset shadows, floating or bouncing motion.
- **Don't** mount hardware on the hall without its 1px light edge, or brighten that edge past 8% white; on black, a drop shadow alone does not separate it.
- **Don't** add gradients; the hinge split inside a flap cell is the only one.
- **Don't** round anything into a pill; radii stay between 2px and 10px, with circles only for lamps and the clock.
- **Don't** shrink, wrap or ellipsize text inside flap cells.
