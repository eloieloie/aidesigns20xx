// Add one entry per folder in designs/. Each folder must contain an index.html.
window.DESIGNS = [
  {
    folder: 'crosta',
    title: 'Crosta — Pie Shop',
    description: 'Scroll-driven pie shop: clock-hand wipe between flavours, colour flood, flavour dial and a real slice pull-out.',
    type: 'Page',
    prompt: `Build a single-page "pie shop" website called Crosta with a scroll-driven flavour switcher.

Requirements:
- Four pie flavours (Strawberry, Blueberry, Lemon, Chocolate), each with its own accent colour palette (ink/paper/word/flood colours), price, a one-line tasting description, and 2-3 short tasting notes.
- A large circular pie image dominates the screen. Scrolling the page (split into N-1 equal-height steps for N flavours) switches the active flavour with a "clock-hand wipe" transition: the old pie's image is masked away with a rotating conic-gradient sweep while the new pie's image sweeps in, both spinning a full turn during the transition (~1.2s, eased).
- A full-bleed colour "flood" background crossfades to match the new flavour's gradient during the transition.
- Small topping images (e.g. fruit/garnish icons) are scattered around the pie with randomized position, size, rotation, parallax depth (CSS custom properties driven by pointer movement) and subtle blur for depth; they float in with a gentle bobbing idle animation.
- A vertical ring/dial of flavour-name buttons on one side lets you jump directly to a flavour (click to scroll there); keyboard ArrowLeft/ArrowRight and horizontal drag/swipe also switch flavours.
- A "slice" toggle switches the pie display between a whole pie and a wedge cut-out (also via a conic-gradient mask reveal), updating the displayed price between whole-pie and per-slice pricing.
- A small "add to box" button with an item counter that bumps/animates on each click.
- Respect prefers-reduced-motion (disable non-essential animation/transition).
- Self-host all pie and topping images locally (do not hotlink to an external image host); reference them as local files like img/pie-strawberry.webp, img/top-strawberry.webp, etc.
- Plain HTML/CSS/vanilla JS, no build step or framework required.`
  },
  {
    folder: 'theme-toggle',
    title: 'Light / Dark Mode Switch',
    description: 'Sun and moon switch with a circular reveal that expands from the button.',
    type: 'Sample Code',
    prompt: `Build a single light/dark theme toggle button as a standalone HTML/CSS/JS sample.

Requirements:
- A pill-shaped switch button with a sun icon and a moon icon side by side; a sliding circular "knob" moves between them to show the active icon, with an overshoot/bounce easing on the slide.
- Clicking the button toggles a \`data-theme="dark"|"light"\` attribute on <html>, and the toggle must use the View Transitions API (document.startViewTransition) to animate the colour change as a circular reveal that expands outward from the button's position, clipped with a growing circle via clip-path.
- Theme colours are defined as CSS custom properties (e.g. an "ember" accent palette and a "graphite" neutral palette) with separate value sets for :root[data-theme="dark"] and :root[data-theme="light"], covering page background, text, muted text, borders, and a subtle animated/noisy grain background texture.
- Persist the chosen theme in localStorage and restore it before first paint (inline script in <head>) to avoid a flash of the wrong theme.
- Respect prefers-reduced-motion by skipping the transition animation.
- No build step or framework — plain HTML, CSS and a small JS file.`
  },
  {
    folder: 'saas-landing',
    title: 'SaaS Landing Page',
    description: 'Hero, features, and call-to-action sections for a product launch.',
    type: 'Page',
    prompt: `Build a single-page SaaS marketing landing page for a fictional product called "Orbit" (a team project/task-tracking tool).

Requirements:
- Top nav bar: product name on the left, nav links (Features, Pricing, Sign in) on the right.
- Hero section with a purple-to-violet gradient background, a large headline ("Ship projects faster with Orbit"), a short supporting sentence, and a white pill-shaped "Get started free" button.
- A responsive 3-column feature grid below the hero (auto-fit, min 240px columns) with a heading + short description per feature card (e.g. Realtime boards, Smart automation, Insightful reports), each in a bordered rounded card.
- A centered call-to-action band with a light background, a heading, and an accent-coloured pill button ("Start your trial").
- A simple centered footer with a copyright line.
- Plain semantic HTML with an inline <style> block (system-ui font stack), no JS required, fully responsive via CSS grid auto-fit.`
  },
  {
    folder: 'dashboard-spa',
    title: 'Analytics Dashboard',
    description: 'Single-page app with hash-based routing between views.',
    type: 'SPA',
    prompt: `Build a tiny single-page-app analytics dashboard called "Pulse" using only vanilla JS hash routing (no framework, no build step).

Requirements:
- Fixed left sidebar (dark background) with the product name and a nav list of three routes: Overview, Reports, Settings, using links with hrefs #/overview, #/reports, #/settings. The active link gets a highlighted background.
- A single <main id="view"> element whose innerHTML is replaced based on location.hash; listen for the hashchange event and also render once on load.
- Overview view: a row of 3 stat cards (Visitors, Revenue, Conversion) each with a label and a large bold number, plus a simple CSS bar chart below made of divs with inline height percentages.
- Reports view: a simple HTML table listing report name / owner / status rows.
- Settings view: two checkbox toggles with labels (e.g. Email notifications, Weekly digest).
- Card/table/panel surfaces are white rounded boxes with a subtle shadow on a light grey page background; sidebar collapses to full width on narrow viewports (max-width 600px) stacking above the content.
- Implement entirely with a routes lookup object mapping route name -> template-literal-returning function, swapped into the view element.`
  },
  {
    folder: 'pricing-page',
    title: 'Pricing Page',
    description: 'Three-tier pricing with a monthly/yearly toggle.',
    type: 'Page',
    prompt: `Build a single dark-themed pricing page with a monthly/yearly billing toggle.

Requirements:
- Dark background (near-black), centered page content, a heading and one-line subheading.
- A pill-shaped segmented toggle with two buttons ("Monthly" / "Yearly (-20%)"); the active option gets a solid accent-colour background. Clicking a button switches the active state.
- Three pricing cards in a responsive grid (auto-fit, ~240-280px columns): Starter (free), Pro (highlighted/featured — slightly scaled up and accent-coloured border), and Team. Each card has a plan name, a large price figure, a short feature bullet list, and a solid accent-coloured call-to-action button/link.
- Each plan stores both a monthly and a yearly price (as data attributes or a JS object); switching the toggle rewrites every card's displayed price text (e.g. "$29/mo") without a page reload, driven by a small inline script.
- Plain HTML + inline CSS + a small inline <script>, no framework or build step, fully responsive.`
  },
  {
    folder: 'login-form',
    title: 'Login Form Snippet',
    description: 'Sample code: accessible sign-in card with validation.',
    type: 'Sample Code',
    prompt: `Build a single accessible sign-in form sample as a standalone HTML/CSS/JS snippet.

Requirements:
- Centered white card (rounded corners, soft shadow) on a soft pastel gradient background, containing a heading ("Welcome back") and a form with two fields: Email (type=email, autocomplete=email, required) and Password (type=password, autocomplete=current-password, minlength 8, required).
- Each field has a visible <label>, and a dedicated inline error message element below it with role="alert" that is empty by default.
- On submit, prevent the default page reload, run the browser's built-in validity check (input.validity.valid) per field, and if invalid show a specific human-readable message in that field's error element (e.g. "Enter a valid email address." / "Password must be at least 8 characters."). If both fields are valid, show a success message in a status region below the button (role="status") and otherwise leave it blank.
- A full-width accent-coloured "Sign in" submit button, with a visible focus outline on inputs (focus-visible).
- Plain HTML + inline <style> + inline <script>, no framework, no backend — purely client-side validation demo.`
  },
  {
    folder: 'solene-wardrobe',
    title: 'Solène — Wardrobe',
    description: 'A fashion lookbook: outfit cards slowly orbit a full-length model on a leaning oval; pick one and its pieces fly onto her.',
    type: 'Page',
    prompt: `Build a single-page fashion "wardrobe" lookbook scene called Solène, as a Next.js 16 / React 19 app (App Router, TypeScript, Tailwind CSS v4, src/ folder, client components). Structure it as 4 files: a CSS file holding ALL visual rules (the component only ever writes inline CSS custom properties, never classes), a data file shaped like a tiny Shopify catalogue, a shared cart/bag context, and the scene component itself. Follow every detail below exactly — the numbers are tuned, not placeholders.

DATA SHAPE (src/data/looks.ts)
- \`Variant = { id: number; title: string; available: boolean }\`. A \`sizes(list, outOfStock=[])\` helper maps a list of size strings to variants with incrementing numeric ids, marking any size named in \`outOfStock\` as unavailable. Three canonical size sets: CLOTHES = ["XS","S","M","L"], SHOES = ["37","38","39","40","41"], ONE = ["One size"].
- \`Piece = { handle, title, price (cents, number), compareAt? (cents), image (url), detail?, material?, fit?, spot: [xPercent, yPercent], variants: Variant[] }\`. \`spot\` is where this piece sits on the model's photo, in percent from left/top — used to aim the "flying" animation.
- \`Look = { name, line (one-sentence description), tone (hex colour — the page background while this look is active), model (full-length cutout photo url), alt, pieces: Piece[] (exactly 3 pieces per look) }\`.
- Exactly 5 looks, each its own tone colour and 3 pieces with distinct prices/compareAt/sizes, e.g. "Sand" (linen blazer+trousers+sandals), "Terracotta" (knit dress+raffia tote+mules), "Ink" (waistcoat+trousers+loafers), "Sky" (oversized shirt+white jeans+belt bag), "Butter" (slip dress+cardigan+shoulder bag) — reuse this exact structure/colour-coding pattern, substitute your own product line if needed but keep 5 looks × 3 priced pieces × compareAt on at least 2 pieces × size variants with at least one size marked unavailable per look.
- A separate \`DETAILS\` lookup keyed by piece handle supplies \`detail\`/\`material\`/\`fit\` strings, merged onto each piece after the LOOKS array is built (\`Object.assign\`), so the look array itself stays terse.
- \`WARDROBE = { season: "Resort 2027", title: "One wardrobe.\\nFive moods." }\` — a two-line headline, \`\\n\`-joined, each line individually revealed.
- \`money(cents)\` formats as \`"$" + (cents/100).toLocaleString("en-US", {minimumFractionDigits: cents % 100 ? 2 : 0})\`.

SHARED BAG (src/components/bag.tsx, "use client")
- React context exposing \`{ count: number; add(lines, toastMessage) }\`. \`add\` merges line items by variant id (increment qty if already present), stores a toast \`{text, key: Date.now()}\`, and the toast auto-clears after 3200ms via \`setTimeout\`/\`clearTimeout\` in a \`useEffect\` keyed on the toast state.
- Render a fixed-position toast region (\`role="status" aria-live="polite"\`) showing \`<p key={toast.key}><span>{text}</span><a>View bag ({count})</a></p>\` only while a toast is set — the \`key\` forces a fresh mount so the entrance animation replays every time.

THE SCENE COMPONENT (src/components/wardrobe.tsx, "use client")
Core idea: one model stands centre-stage in every one of the 5 looks (all 5 photos stacked, only the current one's opacity turned on), with outfit cards slowly orbiting her on a tilted ellipse ("oval") drawn on the floor, going in front of her on the near half and behind her on the far half. Picking a look spins the oval the short way round until that card reaches the front, then its 3 product photos "fly" from the card to the exact [x%,y%] spot on the model where they're worn, and she cross-fades into the new look.

- Oval math: each look gets TWO card slots around the circle (\`SLOTS = N*2 = 10\`), evenly spaced by \`STEP = 2π/SLOTS\`, so the ring is always fully populated no matter which look is at front. A ref-held state object \`{ rot, target, spread, open, raf, worn, still, seen, hover, pending, rest, timers }\` drives a single \`requestAnimationFrame\` loop (\`loop()\`), not React state, for position — React state (\`front\`, \`worn\`, \`pct\`, \`ready\`, \`flyers\`) only changes on meaningful events, to avoid re-rendering every frame.
- \`place()\` runs every frame: for each of the 10 card buttons, compute its angle \`a = k*STEP - rot\`, derive \`cos\`/\`near = (cos+1)/2\`, then set inline custom properties directly on the DOM node (not React state) for performance: \`--x\`, \`--y\` (ellipse radii rx/ry = container width/height × 0.27/0.14 desktop or 0.36/0.10 phone × current \`spread\`, rotated by a fixed -14° desktop / -10° phone "lean", and raised upward while gathered by \`(1-spread) × height × 0.16\` so the cards sit over the headline during intro), \`--s\` (scale, blended between 0.62–1.04 by nearness and current spread), \`--o\` (opacity 0.55–1.0 by nearness). z-index: in front of the model (\`40 + cos*10\`) when \`cos > 0.12\` (near half), behind her (\`5 + near*10\`) otherwise. Track and return whichever slot has the highest \`cos\` as the current "front" card.
- Opening sequence: an \`IntersectionObserver\` (threshold 0.35) on the whole section starts the intro only once visible. Cards begin gathered small (\`spread\` starts at 0.3) and slowly mill (\`rot += 0.012\` per frame) while a loading counter animates 0→100 over 1400ms with an ease-out-quadratic curve (\`1 - (1-k)²\`), rendered as \`Loading looks\` + a 3-digit zero-padded percentage. When the counter finishes, \`spread\` eases toward 1 (\`spread += (1-spread)*0.07 + 0.002\` per frame) so the cards spread outward onto the full oval, and \`is-ready\` is set to trigger the CSS entrance transitions (headline lines sliding up, intro fading in). If \`prefers-reduced-motion\` is set, skip straight to spread=1, pct=100, ready=true.
- Picking a look: \`bring(slot)\` computes the shortest angular delta to bring that slot to angle 0 (wrapping into [-π, π]), sets it as \`target\` and marks it \`pending\`. The frame loop eases \`rot\` toward \`target\` (\`rot += (target-rot) × 0.085\`) until within 0.004 rad, then calls \`launch(slot)\` and pauses auto-rotation for 1700ms (\`rest = now + 1700\`) to let the change-look animation finish before idly turning again (idle auto-advance: \`rot += 0.0022\`/frame, paused whenever the pointer hovers a card).
- \`launch(slot)\`: if the slot's look differs from what's currently worn, grab the front card's 3 product \`<img>\` elements and the newly-targeted model \`<img>\`'s bounding rects, and for each of the 3 pieces compute a flight: start = card image's screen position, end = model rect position offset by \`piece.spot[0]%\` / \`piece.spot[1]%\`. Push one "flyer" object per piece \`{key, src, x, y, dx, dy, w, k}\` (dx/dy = end−start, as CSS custom properties) into state, add a \`.is-giving\` class to the card (dims its thumbnail image to opacity 0.12 while its pieces are away), and after 620ms set \`worn\` to the new look (the model cross-fades) and after 1500ms clear the flyers array and remove \`.is-giving\`.
- Flight animation (CSS keyframes, ~780ms, \`cubic-bezier(.5,0,.2,1)\`, staggered by \`k × 0.09s\`): piece starts at scale 1 no rotation; at 45% it's translated 42% of dx and \`62% of dy − 6svh\` (an arc lifting it up before it drops), scaled to 1.9×, rotated −9°; by 100% it lands at the full (dx,dy) offset, scaled to 1.5×, rotated back to 0°, opacity fading to 0 only in the final 15%.
- Stepping: \`stepBy(n)\` finds the destination look index (\`(worn+n+N)%N\`) and picks whichever of its two ring slots is angularly nearer the front, then calls \`bring()\` on it — so "next" always takes the shorter way round rather than always spinning one fixed direction.
- Interaction: ArrowLeft/ArrowRight step ±1 look; clicking any ring card calls \`bring(thatSlot)\` directly; a touch swipe (pointerdown/pointerup with ≥50px horizontal delta, and horizontal motion dominant over vertical by 1.2×) also steps ±1; hovering a card with a mouse pointer pauses the idle auto-rotation (\`hover=true\`) until the pointer leaves.
- Layout / DOM: section has \`tabIndex={0}\` and \`aria-label="The wardrobe"\`, giant headline (\`<h2 class="wd-title">\`, two \`<span><i>line</i></span>\` wrappers so each line independently slides up from \`translateY(110%)\` with a 0.25s/0.37s stagger), an \`<span class="wd-oval">\` decorative ellipse outline, a \`.wd-orbit\` wrapper containing the 10 \`<button class="wd-card">\` ring cards (each shows its look's 3 product images absolutely positioned/sized inside a \`.wd-set\` collage — img 1 top-left 62%×78%, img 2 top-right 54%×78%, img 3 bottom-left-ish 40%×40% — plus a \`.wd-label\` with the look's name), a \`.wd-model\` stack of all 5 full-length model \`<img>\` tags (only the current \`is-on\` one visible, cross-fading via opacity/blur/scale transition), a \`.wd-fly\` layer rendering the in-flight piece images, a \`.wd-load\` loading counter (hidden once ready), a bottom-left \`.wd-info\` panel (keyed by \`worn\` index so its children re-run their staggered rise-in animation every look change: count "NN / 05 · Resort 2027", heading "The {name} set", one-line description, total price + piece count, "Add to bag" button calling bag \`add()\` with every available variant, and a "Next →" button calling \`stepBy(1)\`), and a top-right \`.wd-wearing\` aside (hidden on mobile) listing the 3 current pieces with prices.
- Mobile (≤820px): card width shrinks to 19.5vw, model height/position and oval size/rotation adjust (oval widens and tilts the other way, +4° instead of -14°), the "Now wearing" aside is hidden entirely, and \`.wd-info\` becomes a full-width bottom gradient-scrim overlay (description line hidden, actions row stacked tighter).
- Respect \`prefers-reduced-motion: reduce\` globally: collapse all transition/animation durations to ~0.01s and disable the oval's continuous idle turning (effectively instant look switches, no spin).

STACK / FILES
- \`next.config.ts\`: default empty \`NextConfig\`.
- \`src/app/layout.tsx\`: loads Inter + Instrument Serif (400, italic+normal) via \`next/font/google\` as CSS variables \`--font-inter\`/\`--font-serif\`, applies both as classes on \`<html>\`.
- \`src/app/page.tsx\`: wraps the scene in a \`BagProvider\`.
- All imagery is served from fixed external URLs (do not re-host locally) — treat every Look/Piece exactly like a Shopify product block (handle/title/price/variants) so the data file could later be swapped for a real storefront feed with minimal changes.

VERIFY: matches the reference behavior exactly — on load, cards gather small over the headline while a 0→100% counter runs, then spread onto the tilted oval, slowly orbiting and pausing under the pointer; clicking any card spins the oval the short way to bring it forward, its 3 pieces visibly fly from the card to the exact worn positions on the model while she cross-fades into the new look and the whole page tints to that look's colour; "Add to bag" and the bag toast both work; works correctly down to 390px wide; no console errors; no broken image loads.`
  },
  {
    folder: 'solene-runway',
    title: 'Solène — Runway',
    description: 'A fashion runway lookbook: five looks stand one behind another in depth, and the front one steps out as the next steps forward.',
    type: 'Page',
    prompt: `Build a single-page fashion "runway" lookbook scene called Solène, as a Next.js 16 / React 19 app (App Router, TypeScript, Tailwind CSS v4, src/ folder, client components, no extra packages — pure CSS transitions driven by React state). Structure as a CSS file holding all visual rules, a data file shaped like a tiny Shopify catalogue, a shared cart/bag context, and the scene component. Follow every detail below exactly — the numbers are tuned, not placeholders.

DATA SHAPE (src/data/looks.ts) — identical shape to a Shopify product feed:
- \`Variant = { id; title; available }\`, built via a \`sizes(list, outOfStock=[])\` helper with incrementing numeric ids. Size sets: CLOTHES=["XS","S","M","L"], SHOES=["37","38","39","40","41"], ONE=["One size"].
- \`Piece = { handle, title, price (cents), compareAt? (cents), image, detail?, material?, fit?, spot: [xPercent,yPercent], variants }\`.
- \`Look = { name, line, tone (hex — page background while this look is front), model (full-length cutout photo url), alt, pieces: Piece[] (3 per look) }\`.
- Exactly 5 looks (e.g. Sand/linen suit, Terracotta/knit dress+tote, Ink/waistcoat+trousers, Sky/oversized shirt+jeans, Butter/slip dress+cardigan), each with 3 distinctly priced pieces, at least one compareAt discount, and at least one size per look marked unavailable.
- \`COLLECTION = { season: "Resort 2027", title: "Soft tailoring\\nfor long days." }\` — two-line, \`\\n\`-joined headline.
- \`money(cents)\` = \`"$" + (cents/100).toLocaleString("en-US", {minimumFractionDigits: cents%100 ? 2 : 0})\`.

SHARED BAG (src/components/bag.tsx) — same as described for other Solène scenes: context exposing \`{count, add(lines, toastText)}\`, merges by variant id, shows an auto-dismissing (3200ms) toast with \`role="status"\`.

THE SCENE (src/components/runway.tsx, "use client")
Core idea: the 5 looks stand one behind another in depth on an implied runway, each on a fixed "stop" from -1 (just offscreen past the camera) to 4 (deep background), with 0 = front/sharp/life-size and 1..3 waiting progressively smaller/blurrier/more transparent behind it. Stepping, dragging, or clicking a waiting look advances the whole line by one or more stops; a look only ever swaps ends of the queue while fully offscreen, so the line's direction of travel never reverses mid-walk.

- Stop interpolation tables: two hand-tuned lookup tables of \`[xVw, ySvh, scale, blurPx, opacity]\` keyed by stop number, one for desktop (WIDE) one for ≤820px (NARROW), e.g. WIDE: stop 0 → [0,0,1,0,1] (dead centre, sharp, full size/opacity); stop 1 → [18,-5,0.72,2,1]; stop 2 → [28.5,-9.5,0.53,5,0.92]; stop 3 → [35.5,-13,0.4,9,0.7]; stop 4 → [40,-15,0.32,13,0] (invisible, deep background); stop -1 → [-25,8,1.42,12,0] (invisible, having just walked out past camera, oversized/blurred). An \`at(table, v)\` function linearly interpolates between the two bracketing integer stops for fractional \`v\` (used while dragging). A \`wrap(v)\` keeps every look's position within [-1, N-1], wrapping past either end so a look that "exits" at one end re-enters unseen at the other.
- Per-look CSS custom properties written from these tables each render: \`--x\`,\`--y\`,\`--s\`,\`--b\`,\`--o\`, plus \`--d\` (depth, clamped ≥0, used to scale a subtle pointer-follow "lean" of the whole line) and \`--i\` (index, used only for the staggered arrival-transition delay on first load).
- Stepping: \`step(d: 1|-1)\` shifts every look's stored position by \`d\`, with wraparound bookkeeping so any look currently sitting at the extreme stop (≥N-1 or about to go <-1) gets momentarily tagged "still" (no transition) while it's relocated instantly to the opposite end, then on the next animation frame released back into the normal eased transition — this is what makes "offscreen-only" end-swapping invisible to the user. \`go(d)\` chains multiple \`step()\` calls 380ms apart so stepping by more than one look still shows each intermediate look walking out properly rather than jumping.
- Dragging: pointer down/move/up on the stage. While dragging, every look's rendered position is offset by a continuous \`pull\` value (in fractional stops, derived from horizontal pointer delta ÷ ~20% (narrow: ~42%) of stage width, clamped to ±1.4) with NO transition (instant follow). On release, if \`|pull| > 0.22\` snap one stop in the drag direction, else snap back to the original arrangement; this snap briefly also disables transitions (tag all looks "still") then re-enables them one frame later so the settle isn't janky.
- A page-wide subtle "lean": on mouse pointer move (not touch), compute pointer x as a \`-1..1\` fraction of stage width and write it as \`--px\` on the root; each look's \`.rw-lean\` wrapper translates horizontally by \`px × depth × -9px\`, so deeper (more distant) looks shift more — a cheap parallax cue.
- Controls: ArrowLeft/ArrowRight keys step ±1; previous/next round buttons call \`go(±1)\`; a row of tick-mark buttons (one per look) lets you jump directly to any look, always taking the shorter rotational path (\`d = (target-front+N)%N\`, then \`d - N\` if that's shorter the other way); clicking a currently-waiting (stop 1–3) look also jumps straight to it via \`go(itsCurrentStop)\`.
- On load, looks arrive staggered from the back (\`transition-delay: var(--i) * 0.11s\`) over ~1.5s; once "settled" (after ~2.3s, tracked via \`is-settled\` class) that stagger no longer applies to subsequent stepping.
- Numeral + tone: the whole page's background transitions (1.1s) to the front look's \`tone\` colour; a giant low-opacity italic serif numeral (current look's 1-based index, zero-padded, e.g. "01") sits centred behind everything, each digit stacked in a vertically-scrolling strip that translates to the right digit (\`transform: translateY(var(--n) * -0.78em)\`), \`mix-blend-mode: soft-light\`.
- Piece markers: for the front look only, a white circular dot (\`.rw-spot\`) is absolutely positioned at each piece's \`[x%,y%]\` on the model photo, with a continuous soft "ping" ring animation; hovering/focusing a dot (or the matching side-list piece card) sets a shared \`hot\` index so both the dot (scales up, darkens, reveals a name+price tag) and the card (background lightens, nudges sideways, thumbnail scales/rotates slightly) highlight together.
- Panels: bottom-left \`.rw-look\` (re-keyed per look so children replay a staggered rise-in) shows "Look NN / 05", the look's name as a huge italic serif heading, its description line, and an "Add the look" pill button with the summed total price, adding every available-variant piece to the bag at once. Right-side \`.rw-pieces\` list shows each piece as a card: thumbnail, index "NN.k", title, price (+ struck-through compareAt if present), a size \`<select>\` when >1 variant (disabled options for unavailable sizes, else a plain "One size" label), and a round "+" button adding just that piece (using whichever variant is currently selected, defaulting to the first available).
- Top bar: brand wordmark, nav links, and a bag icon with a live item-count badge.
- Mobile (≤820px): the giant headline and the "drag to walk the runway" hint text hide; model stands higher/smaller in frame; the piece list switches from a vertical stack to a horizontal \`scroll-snap-type: x mandatory\` swipeable row below the look panel, each card sized ~76vw and snapping to start; step buttons shrink slightly; the bag toast becomes full-width instead of centred-pill.
- Respect \`prefers-reduced-motion: reduce\`: collapse all transition durations to ~0.01s and disable purely decorative animations (breathing idle motion on the front figure, ping rings, staggered entrance animations).

STACK / FILES
- \`next.config.ts\`: default empty config.
- \`src/app/layout.tsx\`: Inter + Instrument Serif via \`next/font/google\`, same variable pattern as the other Solène scenes.
- \`src/app/page.tsx\`: wraps the scene in \`BagProvider\`.
- All imagery hosted at fixed external URLs — do not re-host; treat each Look/Piece like a Shopify product block so it could be swapped for a real product feed.

VERIFY: 5 looks visibly stand in depth, sharp in front and progressively blurred/scaled/dimmed behind; on load they walk in from the back one after another; dragging sideways, pressing arrows/step buttons, clicking a tick, or clicking a waiting look all correctly walk the front look out past the camera while the next steps forward — and a look only ever changes queue ends while offscreen, never visibly jumping backward through the line; page tone and the giant numeral update with the front look; hovering a piece card or its white dot highlights both together with a name/price tag; "Add the look" and each "+" show the toast and increment the bag count; phone layout (<820px) turns the piece list into a horizontal swipeable row; no console errors; no broken image loads.`
  },
];
