---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["assets/styles.css","assets/app.js"]
---

# Surface: gallery home (index.html)

Scope: the gallery home page and its full-screen viewer. Visitor mode: Experience.
Audience: potential clients judging eloi.in's work. Job: be impressed in the first viewport, then open many designs.
Proof/content: 28 live designs from designs/manifest.js (title, description, type, prompt). No invented claims, dates or times.
Constraints: static HTML/CSS/JS, no build; live iframe previews and the full-screen viewer (device widths, prev/next, open in new tab, #folder deep links) must stay. Filter and search are optional and dropped; the recreate prompt stays as a secondary viewer action.
Memorable moment: the split-flap board clattering to a new destination while that design boards live onto the big screen.

## Direction contract

THESIS: The gallery is a station hall. Every design is a departure on a split-flap board, and the one boarding now runs live, at full desktop fidelity, on the big screen. Refuses the category default: a headline over an even grid of equal cards.

OWN-WORLD: The hall is night black (#060606; the owner replaced the original enamel blue); hardware housings (#141414) carry a faint 1px edge so they read against it; the board is a black housing of charcoal flaps with a hinge line, flap letters in off-white (#f2f0e8), the boarding row and live status in signal yellow (#ffc61a). Signage plates: black enamel with an inset white keyline and white heavy caps. One family: Overpass (signage) for copy and plates, Overpass Mono for every flap cell. A real station clock with live local time.

STORY: The visitor sees a real design already running, understands the board lists all 28, watches departures cycle, picks a row to board it, opens it full screen, then walks the platforms wall of live screens below.

FIRST VIEWPORT: Desktop: a black hall. Top: the "AI Designs" enamel sign at left, one imperative line, clock and eloi.in plate at right. Left ~60%: the big screen (black bezel, live iframe rendered at 1280x800 and scaled) under a flap header "NOW BOARDING / No. / DESTINATION", with the primary action "Open full view" and a departure progress line naming the next design. Right ~40%: the departures board, all 28 rows (No., destination in flaps, via line, type), scrolling inside its housing, boarding row in yellow. Mobile: sign, screen at native mobile width, then the board.

FORM: Solari split-flap departures board in a European station hall; position 7 of the ordered list; seed:5d6cdd6ad7de5143. Signature interaction: split-flap character flipping when a departure changes, with timed auto-cycling (hold/resume control, off under reduced motion). Motion grammar: short mechanical flips and straight slides, no floating or glow. Raises: only the boarding design is lit and running (Akari); one strict character grid for the board (ASCII); one imperative per screen (WPA poster); each destination keeps its own tint chip (Sleeping City).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
