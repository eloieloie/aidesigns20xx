// Add one entry per folder in designs/. Each folder must contain an index.html.
// Optional `tint`: the design's main page colour, shown as a chip on the departures board.
// Optional `via`: a short sub-line for the board when the title has no " — Subtitle".
// Optional `cycle: false`: leave the design out of the home page's automatic rotation.
window.DESIGNS = [
  {
    folder: 'crosta',
    title: 'Crosta — Pie Shop',
    description: 'Scroll-driven pie shop: clock-hand wipe between flavours, colour flood, flavour dial and a real slice pull-out.',
    type: 'Page',
    tint: '#e0182d',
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
    tint: '#1e1e21',
    via: 'Sun and moon switch',
    cycle: false,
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
    tint: '#5b6cff',
    via: 'Product launch',
    cycle: false,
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
    tint: '#ffffff',
    via: 'Hash-routed app',
    cycle: false,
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
    tint: '#0f1117',
    via: 'Monthly / yearly',
    cycle: false,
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
    tint: '#ffffff',
    via: 'Accessible sign-in',
    cycle: false,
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
    tint: '#e9dfd0',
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
    tint: '#e9dfd0',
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
  {
    folder: 'tavola',
    title: 'Tavola — Open Kitchen',
    description: 'A restaurant site built round a table: turn it like a lazy Susan, tap a dish to fly it onto your own table, browse the wine list and book a table.',
    type: 'Page',
    tint: '#2b1410',
    prompt: `Build a single-page restaurant site called Tavola, as a Next.js 16 / React 19 app (App Router, TypeScript, Tailwind CSS v4, src/ folder, client components where needed). Structure as: a global CSS file holding ALL visual rules (classes prefixed "tv-" for the opening scene, "tx-" for everything below it), a config file holding every piece of copy/data, a tiny external order store, and the table scene component. Follow every number below exactly — nothing is a placeholder.

DATA SHAPE (src/config.ts)
- \`BRAND = { name: "TAVOLA", tagline: "Open kitchen · Lisbon", ring: <a repeating phrase stitched round the table in a circle>, currency: "€" }\`.
- \`NAV = ["Menu","Kitchen","Wine","Visit"]\`, each linking to \`#\` + its lowercase name.
- \`INGREDIENTS\`: a dictionary of ~12 cut-out ingredient images, each \`{ file, name, w, h }\` (w/h = the image's real pixel dimensions, used to preserve aspect ratio at any render size).
- \`Dish = { file, course, name: [line1,line2], line, price, linen (tablecloth tint hex), floor (background hex), accent (hex), ingredients: [4 ingredient keys], onThePlate: string[], allergens, pairing }\`. Exactly 8 dishes spanning courses ("To start" ×2, "From the pan", "From the garden" ×2, "From the sea", "From the fire", "To finish"), each with its own linen/floor/accent triad (e.g. a tomato dish uses warm cream linen #f3e4d6 / near-black floor #2b1410 / red-orange accent #e8553a; a risotto dish uses pale yellow linen / dark olive floor / gold accent, etc. — invent your own 8 coherent triads, one hue family per dish).
- \`SCATTER\`: 8 ingredient cut-outs lying loose on the tablecloth between the plates, each \`{ ing, angle (deg), radius (~380-420 table-units), size (~110-150px), turn (deg) }\`, purely decorative.
- Sections below the fold, all in config: \`KITCHEN\` (eyebrow/title-with-*italic-accent-words*/text/3 facts like "1987 Open since"/4 cutout ingredient keys), \`MARKET\` (title + ~10 \`{ing,from}\` items for a scrolling ticker), \`MENU\` (eyebrow/title/note + a \`table\` sub-object describing "your table" photo/ring-text/empty-state copy/clear-and-send button labels/confirmation message, + \`more\`: 2 groups ("On the side", "To drink") of 3-4 \`{file,name,line,price}\` extra items), \`WINE\` (eyebrow/title/text + ~7 \`{name,from,kind,glass,bottle,with: <dish index>}\` rows), \`VISIT\` (eyebrow/title/text/maxGuests=8/times: 7 half-hour slots/hours: 4 day-range rows/address/phone/email/plate: <a dish index to spin decoratively>), \`FOOTER\` (links + small-print).
- \`money(n)\` just concatenates the currency symbol and the number (dishes are priced in whole currency units, not cents).

SHARED ORDER STORE (src/components/tavola/order.ts, "use client")
- A module-level mutable array of \`Line = {key, qty}\` (key is "d"+dish-index for a dish, "s"+index-into-flattened-more-list for a side/drink), NOT React state — exposed to components via \`useSyncExternalStore\` so only subscribed components re-render.
- \`addToOrder(key, qty=1)\`: merge into existing line (cap each line's qty at 9) or push a new one; \`takeFromOrder(key)\`: decrement or remove; \`clearOrder()\`: empty the array. All three notify subscribers via a Set of listener callbacks.
- \`lineInfo(key)\`/\`orderCount(lines)\`/\`orderTotal(lines)\` helpers resolve a key back to its name/price/image and sum quantities/totals.

THE TABLE SCENE (src/components/tavola/table.tsx, "use client")
Core idea: a round table seen from directly above, 8 plates arranged evenly round its rim near the edge. Turning the table (drag/swipe/wheel/arrow keys/dot-indicators) brings the plate under a fixed on-screen "front" direction forward: it grows ~25%, its two-line name rises up from below with a slide-and-fade, and the whole scene's cloth tint / background colour / nav-pill tint crossfade to that dish's colours (all via a 1.1-1.2s eased CSS transition on custom properties). Clicking the front plate opens its detail view: the camera pushes in closer, 4 ingredient cut-outs burst outward around the plate with a staggered pop-in, and a details panel (ingredients list, allergens, pairing, portion stepper, add-to-order button) swaps in where the summary/controls were.

- Units: everything is measured in "table units" — the table disc itself is 2000×2000, a plate is 460 across, and the 8 plates sit on a ring of radius 700 at evenly spaced angles (STEP = 360/8 = 45°).
- Two nested transformed layers do all the work: a zero-size "world" div (the camera: translated+scaled via inline transform, computed every frame) containing a "table" div (the disc, just rotated — the plates are DOM children so they inherit the table's rotation and photographed-from-above dishes always look upright-correct no matter the angle; this is why each plate img is then counter-rotated by its own fixed angle so it reads upright at every position, scaled up when near the front).
- A single \`requestAnimationFrame\` loop drives all motion (not React state per frame): \`pos\` eases toward \`target\` (lerp factor 0.075 normally, 0.35 while actively dragging) — \`target\` is the index (allowed fractional while turning) of the dish that should be at front. For each of the 8 plates compute angular distance \`d\` from \`pos\` (wrapped into [-4,4]), a "nearness" 0-1 via smoothstep of \`1-|d|\`, and set that plate's scale (1 + 0.25×nearness), z-index, and an un-rotated drop-shadow offset that always points the same screen direction regardless of table rotation.
- Three named camera views are computed from viewport width/height every resize: "browse" (table pushed right-and-down on desktop so the left half of the screen is floor for the copy; centred lower on phone), "detail" (zoomed in further on the front plate when its details are open), and "overview" (the whole table centred, used only during the opening intro). On load the camera eases in from overview to browse over ~2.6s with a quart-ease-out, while the table spins in from an extra -150° offset that unwinds to 0 over the same period.
- Autoplay: if untouched for 8000ms, auto-advance one dish every 5200ms (paused while dragging, while a detail panel is open, or while the tab is hidden); skip entirely under prefers-reduced-motion.
- Dragging: pointer-down/move/up on the stage computes motion along the tangent at the front-plate's angle (so dragging left/right or up/down "feels right" regardless of which screen-direction the front position is), converts pixels moved into a fractional dish-index delta (perStep = ring-radius × current-camera-scale × step-angle-in-radians), and on release applies momentum via a smoothed velocity estimate clamped to ±1.5 dishes, rounding to the nearest integer target. A touch drag that is more vertical than horizontal (by 1.2×) is treated as page-scroll, not table-turn. Horizontal mouse-wheel also turns the table one dish per ~60px of accumulated deltaX, debounced 180ms. ArrowLeft/ArrowRight step one dish. Clicking a non-front plate smoothly turns to bring it to front (always the short way round); clicking the front plate toggles its detail view open/closed; clicking the open backdrop (not a plate) while open closes it.
- Detail burst: 4 ingredient cut-outs for the open dish are positioned at fixed [angle,distance,size,tilt] offsets from the plate's on-screen position (read from CSS custom properties the frame loop writes: --fx/--fy/--pd), starting scaled-down/rotated-off/transparent and animating in with a staggered (80ms × index) spring-like ease-out over ~1s; each also bobs gently (±9px, 3deg) on an infinite 6s loop, offset per item so they don't move in sync.
- Layout/DOM: a tabbable \`<section class="tavola">\` (adds \`.is-open\` while a detail is shown) containing: the draggable \`.tv-stage\` (world → table-shadow, table [linen cloth image + SVG ring of repeating brand text + the loose SCATTER ingredients + the 8 plate buttons, each with its own shadow span] → a soft directional light overlay); a \`.tv-burst\` ingredient layer; a top \`.tv-nav\` (brand wordmark+tagline, a frosted nav pill with the 4 NAV links, and an order pill showing a live item count badge that pops/scales on change); a "scroll for more" link bottom-right; and a \`.tv-copy\` block (course label, two-line dish name with per-character... no, per-line slide transitions using mirrored enter/exit classes keyed by index, then a \`.tv-swap\` grid where the browse-summary [price + "View the dish" CTA + prev/next arrows + 8 dot indicators] and the open-detail panel [ingredients list, allergens/pairing definition list, portion qty stepper 1-9, add-to-order button showing a 1800ms "Added ✓" confirmation] occupy the same grid cell and cross-fade/slide between each other, toggled by inert/aria-hidden].
- Below the fold ("tx-" classes, plain scroll sections, each revealed via an IntersectionObserver adding \`.is-in\` to any \`[data-rv]\` element for a 0.9-1.1s fade+rise-up): KITCHEN (statement headline with italic accent phrase, paragraph, 3 big stat numbers, 4 ingredient cut-outs drifting slowly as the section is scrolled past, driven by a CSS custom property \`--p\` 0→1 tied to scroll position via an IntersectionObserver ratio or similar, each cut-out translating/rotating along its own fixed path); MARKET (an infinitely-scrolling horizontal marquee of "in this morning" ingredient chips, 46s linear loop, pauses on hover, masked to fade at both edges); MENU — the big one: a two-column layout where the left/sticky column holds "Your table": a round cloth (or a photographed table image) that starts empty with a ring of hint text and fills as dishes are tapped. Tapping any dish row (grouped by course, each a button with thumbnail/name/price/a rotating "+" that becomes a rotated "×" while present) adds it both to a receipt-style "order slip" (dashed-border lines with qty, a clear-table link, a running total, a "send to kitchen" button that is disabled while empty and opens a confirmation modal with a ready-time message) and visually places a little plate for it on the table cloth at a computed position (re-flowing all current plates' left/top whenever the set changes, animated via CSS transition on left/top/width so plates glide into their new slots rather than jumping); each table-plate shows a quantity badge and darkens with a "−" overlay on hover to signal it removes that line. On screens under 1000px this whole section switches to the table being sticky-pinned at the top while the dish list scrolls underneath it, and the order slip collapses to a compact total+send bar. WINE — a simple list/table of ~7 bottles (name/region/style, glass price, bottle price), each row highlighting a "goes with" dish thumbnail that rotates on hover. VISIT — a reservation form: a guest-count stepper (max 8, "phone us" copy beyond that), a row of clickable time-slot pills (one active at a time via aria-pressed), name/email/phone text inputs, a submit button that replaces the form with a "held for 15 minutes" confirmation card, plus a small "find us" block (opening hours table + address + phone/email links) and a huge low-opacity slowly-spinning (90s linear) plate image bleeding off the section's corner. FOOTER: a row of 4 text links and a giant faint gradient-masked wordmark of the brand name, plus a one-line copyright.
- Phone layout (≤759px): the opening scene's dark text-wash gradient flips to come from the bottom (so the table fills the screen from below, with copy pinned near the bottom in a flex column); detail view becomes a bottom sheet (rounded top corners, max-height ~56-66svh, slides up via translateY, a sticky buy-bar stays pinned at its bottom while the sheet content scrolls); nav links collapse to just the brand + order pill (≤1000px already hides the centre nav pill).
- Respect \`prefers-reduced-motion: reduce\`: disable the scroll-reveal transitions/animations outright (content simply visible), skip table auto-spin and the opening zoom-in intro, and disable the market marquee's continuous scroll (fall back to native horizontal scroll).

STACK / FILES
- \`next.config.ts\`: default empty \`NextConfig\`.
- \`src/app/layout.tsx\`: DM Sans (--font-sans) + Fraunces serif (--font-serif) via \`next/font/google\`, both as html classes; metadata title/description naming the restaurant and theme-color matching the darkest floor tone.
- \`src/app/page.tsx\`: renders just \`<Table />\` inside \`<main>\`.
- All imagery (plates, ingredient cut-outs, tablecloth linen, side/drink icons, table photo) is served from a fixed external base URL — do not re-host; every dish/ingredient/side acts like a tiny structured-data row so the config file could be swapped for a real CMS feed later with minimal changes.

VERIFY: matches the reference behavior exactly — the table can be turned by drag, swipe, mouse-wheel (sideways), arrow keys, the dot indicators and the prev/next arrows, always taking the short way round; whichever dish is at front grows, names and colours change together; clicking the front plate zooms in and bursts its 4 ingredients around it with a staggered pop while the rest of the controls swap for the ingredient list/allergens/pairing/portion-stepper/add-to-order; the "your table" cloth in the menu section fills with correctly-repositioned mini plates as dishes are tapped, the order slip and running total update live, send-to-kitchen shows a confirmation; wine list and reservation form (guest stepper, time-slot pills, submit → held confirmation) work; everything still works correctly down to 390px wide (bottom-sheet detail, sticky table-then-scrolling-menu, one-row ticket bar); no console errors; no broken image loads.`
  },
  {
    folder: 'necta',
    title: 'Necta — Wild Honey',
    description: 'A honey product hero where jars float in on balloons over their own valleys, with pollen drifting, bees circling, and a honeycomb to pick the flavour.',
    type: 'Page',
    tint: '#b98be8',
    prompt: `Build a single-page honey product hero called Necta, as a Next.js 16 / React 19 app (App Router, TypeScript, Tailwind CSS v4, src/ folder, client components). Structure as a global CSS file (classes prefixed "nc-"), a config file holding every honey's data, a tiny WebGL pollen-particle helper module, and the scene component. Follow every number below exactly — nothing is a placeholder.

DATA SHAPE (src/config.ts)
- \`BRAND = { name: "NECTA", tagline, currency: "€" }\`; \`NAV\` = 4 nav labels; \`SIZES = ["250 g","500 g"]\`; \`HANG = 0.425\` (the fraction, from the left edge of the jar image, where its lid/string-tie point sits — these jars have a dipper sticking out one side so their visual balance point isn't centred).
- \`Honey = { jar, balloons, world, word (the huge sky-word, e.g. "Lavender"), name, line, tags: [3 strings], story, origin, harvest, pairs, taste: {sweet,floral,body} (each 0-5), prices: [size0,size1], accent (hex), ink (hex, text colour on glass panels), spark: [r,g,b] (0-1 floats, the pollen's tint while this honey is current) }\`. Exactly 5 honeys (e.g. Lavender/purple, Orange Blossom/orange, Sunflower/gold, Heather/pink-red, Clover/green), each with a distinct accent/ink/spark triple, its own origin/harvest story, and taste ratings that make sense for the flavour (e.g. heather = low sweet, high body; clover = high sweet, low floral).

THE SCENE (src/components/necta/necta.tsx, "use client")
Core idea: one jar hangs below a bunch of balloons in the middle of the screen, floating over the painted valley its flowers grow in. Changing honey carries the current jar+balloons up and off-screen (or down, depending on direction) while the next one rises in from the opposite edge; the valley image underneath cross-fades, the giant word in the sky swaps letter-by-letter, two bees keep circling the jar throughout, and pollen drifts upward through the whole scene via a tinted WebGL particle layer. Clicking the jar gives it a little shove (sets it swinging) and opens/closes a tasting-notes panel.

- Per-honey "rig": a weightless positioned div holding that honey's balloon image above and its jar image hanging below from a shared pivot point. Only the active rig (plus whichever is mid-transition) is visible — the rest sit parked far enough off-screen (|y| > 1.35 screen-heights) to be hidden.
- Physics, driven by one \`requestAnimationFrame\` loop reading/writing a single mutable ref object (not React state per-frame):
  - Height: each honey has a spring value \`y\` (current, in screen-heights off its resting position) chasing a \`goal\` (0 = resting on screen; ±1.5 = parked off top/bottom) with velocity \`vy\`, spring stiffness ~0.012×frames-at-60fps and velocity damping ~0.86^frames — so a honey overshoots its resting mark slightly and settles, rather than easing linearly.
  - Swing: a single shared pendulum angle \`theta\`/\`vtheta\` in degrees, clamped to ±24°, nudged by: a pointer-driven rest angle (pointer-x × 3.2° + a slow idle sine wobble), the active rig's own vertical velocity (a rig that's moving yanks the jar), and an explicit kick (±2.2°) applied at the instant the honey changes (direction-dependent) plus a bigger kick (±3.4°, direction = away from current pointer side) when the jar itself is clicked. Balloons rotate at 45% of theta in the opposite sense (they lean the other way from the jar, like a real pendulum system).
  - Pointer: raw pointer position (−1..1 across the viewport) is captured on \`pointermove\` and eased toward with a 0.06×frames lerp before being written as CSS vars --px/--py on the root (used by the parallax valley/clouds and fed into the pollen shader) and used for the swing's pointer bias.
  - Detail-open interpolation \`k\` (0↔1, eased 0.08×frames toward whichever is wanted): on desktop shifts the whole rig system left (knotX -= 20% width × k) to make room for the notes panel; on phone instead shrinks the rig (scale 1 − 0.36k) and raises it, while the jar's base height itself also shrinks on phone (27svh vs 34svh desktop) — the knot Y position is interpolated the same way.
  - Bees: two bees (b=0,1) each follow a tilted ellipse of their own orbital speed/phase round the jar's current screen position: \`angle = t×(0.75+b×0.22)×dir + phase\`; one is scaled up/forward and z-ordered in front when sin(angle)>0 (its "near half"), smaller/behind otherwise; their x/y use cos/sin of that angle scaled by the jar height and a scatter multiplier (1 + up-to-1.3× extra spread for ~1s right after any honey change or jar-click, decaying by 0.965^frames); both fade to invisible while a honey is more than 60% off its resting position (mid-transition) and flip horizontally to always face their direction of travel.
  - Autoplay: after 9000ms idle, auto-advance to the next honey every 6500ms (paused whenever the notes panel is open or the tab is hidden; skipped entirely under reduced motion).
- Interaction: a sideways pointer swipe (≥56px, and more horizontal than vertical by 1.3×) advances ±1; horizontal mouse-wheel (debounced, ~70px threshold, 700ms re-lock) does the same; ArrowLeft/Down and ArrowRight/Up step ∓1/±1; clicking any of the 5 honeycomb-cell buttons jumps straight to that honey (always via the same transition machinery, direction chosen by whichever is nearer); clicking the jar itself (if not immediately following a swipe) toggles the tasting-notes panel and gives the swing/scatter kick described above.
- Pollen (src/components/necta/pollen.ts): a small hand-written WebGL (no library) point-sprite system — a few hundred motes (desktop ~520, phone ~260) seeded once with a tiny deterministic PRNG so they're in the same places every load, each with an (x,y,depth 0-1,phase). A vertex shader drifts each mote slowly sideways with a per-mote sine wobble and a pointer-driven lean proportional to its depth (nearer motes lean/move more — cheap parallax), scrolls them upward over time at a rate blended from a constant slow drift plus a decaying "gust" value that spikes to 1 and decays ~0.04^dt-per-second whenever triggered (on every honey change and on add-to-basket, giving the pollen a visible upward surge), sizes each point bigger the nearer its depth and twinkles its size/alpha with a per-mote sine, and fades motes out near the very top/bottom of the viewport so none pop in/out abruptly. A fragment shader draws each as a soft radial glow (smoothstepped circle, squared for a tighter core) tinted by a colour that eases toward the current honey's \`spark\` RGB (so the pollen visibly recolours over ~1s as you change honey), using premultiplied-alpha blending so the glow looks additive/luminous against the sky rather than flat. Exposed as \`startPollen(canvas, state, count)\` where \`state\` is a plain mutable object the scene writes into every frame (gust/color/px/py) and the module reads every frame — returns a cleanup function; skipped/no-op entirely under reduced motion.
- Layout/DOM: \`<section class="necta">\` (+\`.is-open\`) containing: \`.nc-worlds\` (5 stacked valley photos, only the active one's opacity on, 1.3s crossfade + a slow 2.6s scale-settle, the whole layer parallax-shifted by the pointer); \`.nc-clouds\` (2-3 drifting cloud images on independent slow infinite horizontal keyframe loops, different durations/delays/opacities, also pointer-parallaxed); a \`.nc-word\` layer with all 5 honey words stacked, each letter its own \`<i>\` that rises in with a per-letter stagger (~45ms × index) via a bouncy cubic-bezier and exits by dropping back down + rotating off when that honey stops being current; the \`.nc-stage\` (petals drifting on two independent long looping diagonal fall animations, the 5 jar/balloon rigs, 2 bee images, 1 flapping butterfly wandering a slow lazy figure path); a full-bleed \`<canvas class="nc-pollen">\` for the particle layer; a top \`.nc-nav\` (brand mark, nav pill, a basket pill with a live count badge that pops on change); a bottom-left frosted-glass \`.nc-card\` (small index "02/05 · origin" line, honey name, one-line description, a row of 3 tag chips, a honeycomb-shaped price "sticker" badge rotated and pinned to the card's top-right corner showing the smaller size's price, and a full-width "Tasting notes →" CTA with a slow diagonal shine sweep animation) — hidden/dimmed with \`inert\` while the panel is open; a bottom-right \`.nc-comb\` honeycomb picker: 5 hexagonal (clip-path polygon) cells arranged in two offset rows, each a frosted glass button holding that honey's little jar image and rimmed in its own accent colour, the current cell enlarged (scale 1.14) with its face filled solid in its accent colour, a glow drop-shadow, and its jar lifted/enlarged and gently bobbing — with the current honey's word printed to the right below the comb; all "glass" surfaces (nav pill, card, comb cells, detail panel) share one frosted-glass treatment (translucent gradient fill, soft border, layered shadow, backdrop-blur ~22px + saturate). Clicking the jar opens \`.nc-detail\`: a frosted glass side panel (desktop: fixed width ~480px top-right below the nav; phone: a bottom sheet) with a close button (rotates 90° on hover), the honey's full name/story paragraph, a "taste" list of 3 rows (Sweetness/Floral/Body) each rendered as 5 small hexagonal cells, the rated-out-of-5 ones filled solid in accent colour and popping in with a staggered bouncy scale-in; a harvest/pairs definition list; a size selector (2 pill buttons, selected one filled solid); a quantity stepper (1-9); and an "Add to basket · price" button that shows a brief "In your basket ✓" confirmation and bumps the nav basket badge + nudges the pollen gust.
- Mobile (≤759px): jar/balloon base heights shrink (27svh/26svh vs 34svh/33svh), the sky-word repositions/shrinks, the card's description line is hidden (that copy lives in the tasting notes instead) and the card shrinks/repositions to a smaller rounded card near the bottom, the comb collapses from a two-row hex cluster into a single horizontal row of smaller cells spanning the width with its name label hidden, and the tasting-notes panel becomes a bottom sheet (rounded top corners, slides up via translateY, a sticky add-to-basket bar pinned at the sheet's bottom while its content scrolls).
- Respect \`prefers-reduced-motion: reduce\`: disable all transitions/animations outright (petals hidden entirely, pollen module not started, jar/balloon motion jumps straight to each goal state with no spring/pendulum).

STACK / FILES
- \`next.config.ts\`: default empty config.
- \`src/app/layout.tsx\`: DM Sans (--font-sans) + Fraunces serif with its SOFT/opsz variable axes enabled (--font-serif, used for the big rounded sky-word and headings) via \`next/font/google\`; metadata title/description about the product, theme-color matching the sky's base lilac/purple.
- \`src/app/page.tsx\`: renders just \`<Necta />\` inside \`<main>\`.
- All imagery (jars, balloons, valley backgrounds, bees/butterfly/petals/clouds) is served from a fixed external base URL — do not re-host; each Honey entry acts like a tiny structured product row so the config could be swapped for a real feed later.

VERIFY: matches the reference behavior exactly — one jar hangs under its balloons over its own valley, swinging gently from a pointer-biased pendulum; swiping, the wheel, arrow keys or any honeycomb cell changes which honey is current, carrying the old jar off and bringing the next one in from the opposite side while the valley crossfades, the sky-word's letters swap, and two bees keep orbiting the jar throughout; pollen visibly drifts upward and surges/recolours to the new honey's tint on every change; clicking the jar nudges its swing and opens tasting notes (tasting bars, size selector, qty stepper, add-to-basket with a confirmation and basket-count bump); everything still works correctly down to 390px wide (single-row comb, bottom-sheet notes, shrunk card); no console errors; no broken image loads.`
  },
  {
    folder: 'tall-order',
    title: 'Tall Order — Burger Bar',
    description: 'A burger bar on one screen: tap a layer on the tray and it drops onto the burger with a bounce, a paper receipt adds it up and a ruler measures the stack, and "Crown it" drops the top bun and confirms the order.',
    type: 'Page',
    tint: '#0f3327',
    prompt: `Build a single-page burger-building hero called Tall Order, as a Next.js 16 / React 19 app (App Router, TypeScript, Tailwind CSS v4, src/ folder, "use client" where needed). Structure as a global CSS file (classes prefixed "to-"), a config file holding brand/layer/side data, and one stack component. Follow every number below exactly — nothing is a placeholder.

DATA SHAPE (src/config.ts)
- \`BRAND = { name, tagline, ready: "about 12 minutes", currency: "$" }\`; \`NAV\` = 4 labels.
- \`BUN = { name: "Brioche bun", price: 3, bottom: {img,w:1,ratio:0.272,rise:0.74}, top: {img,w:0.99,ratio:0.399,sink:0.07} }\` — ratio is image height÷width, rise is how much of the piece's own height the stack grows by once it lands, sink is how far it settles into whatever is under it (a share of its own height).
- \`Layer = {id,name,note,price,img,w,ratio,rise,sink}\`: exactly 10 layers (beef patty $4.50, crispy chicken $4.50, cheddar $1, bacon $2, lettuce $0.50, tomato $0.50, red onion $0.50, pickles $0.50, fried egg $1.50, house sauce $0.50), each with its own w/ratio/rise/sink tuned so thick items (patties) rise a lot and sink a little, thin items (sauce, cheese) rise a little and sink almost entirely into what's below.
- \`SIDES\` = fries ($3.50) and a vanilla shake ($5), each just {id,name,price,img}.
- \`START = ["beef","cheese"]\` — the burger the page opens with, bottom to top. \`MAX_LAYERS = 12\`. \`BUN_CM = 11\` (real-world bun width, used for the ruler's units).

THE STACK (src/components/tall/tall.tsx, "use client")
Core idea: one burger, assembled vertically from a fixed bottom bun. Everything is measured in "bun-widths" (--W, a registered CSS custom property so it can transition smoothly) so the whole stack scales together.
- An \`arrange()\` function walks the list of placed pieces bottom-up: starting at \`BUN.bottom.ratio × BUN.bottom.rise\`, each piece's resting "bottom" offset is the running top minus its own \`sink × height\`, then (unless the piece is mid-removal) the running top advances by \`rise × height\`. This single pass produces every piece's --b (bottom offset) and the overall stack height.
- Adding a layer (tray tap) appends it to the pieces array with a 0ms animation delay and schedules a "thud" — a stackRef Web Animations squash/stretch (scaleX 1.025/scaleY 0.95 at 35%, settling by 70%, 360ms ease-out) 330ms later. The new piece's own img plays a 520ms "drop" keyframe: starts translated up 62svh and rotated by a per-piece deterministic tilt (((key×37)%9)-4 deg), becomes visible at 12%, overshoots with a squash at 64% (scale 1.04,0.84), rebounds slightly at 82%, settles at 100%.
- Removing a piece (click it in the stack, or the "−" button on its receipt line) flags it \`leaving\`, keeping it in the arrangement pass (so the stack doesn't jump) but excluding it from the running-top advance; after a 340ms "to-leave" animation (fades out, translates 70%/-30%, rotates 16deg) it's actually spliced out.
- "Crown it" (disabled until at least one layer is on, re-disabled once crowned) sets \`crowned\`, scrolls to top if needed, fires two thuds (strength 1.6 at 300ms, 0.7 at 760ms) and opens the order-placed card after 1500ms. The top bun ("--lid") hovers \`LID_GAP=0.2\` bun-widths above the stack with an infinite 2.6s bob (±5% translateY, ±1.2deg rotate) until crowned, at which point it drops to \`top − sink×height\` over a faster 0.3s ease and a small toothpick-flag SVG-ish element (\`.to-pick\`) swings into view at the same moment.
- A ruler (\`.to-ruler\`) runs up the left side of the stack with tick marks every 1/11th of a bun-width and shows the live height in cm, computed as \`(stack top + 0.93×top-bun-height) × BUN_CM\`, animated via a \`useCount\` hook that eases any changed number toward its target over 420ms with a cubic ease-out (also used for the running total).
- The receipt (right side, aside.to-bill) always lists the bun first, then one line per distinct layer id with a ×qty suffix when more than one, then any toggled side; a "−" button removes the most-recently-added instance of that layer. Total = bun price + Σ(layer qty×price) + Σ(side price), counted up with the same useCount easer. "Start over" flags every piece leaving and clears sides; "Build another" does the same plus increments the order number (starts at 42).
- The tray (bottom bar) is a flex row of one button per layer (thumbnail + name + price, a badge showing count-on-stack if >0) plus a divider plus the 2 side buttons (toggle, checkmark badge when on); every tile disables once MAX_LAYERS(12) live pieces are on or the order is crowned.
- An order-placed modal (veil + card) shows the order number, layer-kind count, final height in cm and total, with "Build another"/"Close" actions; Escape key also closes it.
- Images and fonts: every picture is hosted at a fixed external base URL (do not re-host); 3 next/font/google faces — a sans body/display face, a mono face for the eyebrow/receipt/prices, and an italic serif accent face used for "Order" in the wordmark/receipt and the emphasised words in headings.

LAYOUT
Desktop: a full-height (100svh, min 660px) dark-green scene. Header spans the top; the words/eyebrow/sub/"just added" note sit on the left (~27vw wide); the stack is centred with a glowing disc + ground shadow beneath it; the receipt sits top-right as a torn-paper ticket (conic-gradient zigzag mask on the bottom edge, slightly rotated); the tray is a frosted pill anchored to the bottom edge, full width. ≤1100px: nav and extra copy hide. ≤820px: everything becomes a single scrolling column — header, centred short copy, the stack, the tray as a 4-column icon grid, then the receipt (unrotated) with actions pinned above the lines.

VERIFY: tapping any tray tile drops that layer onto the stack with the bounce animation and bumps the receipt/ruler/total; tapping a layer in the stack (or its receipt "−") removes it with the leave animation; toggling fries/shake adds them beside the burger and to the receipt; "Crown it" is disabled with an empty stack, otherwise drops the lid, shows the flag pick, and opens a confirmation card with the right count/height/total; "Start over"/"Build another" reset correctly and increment the order number; the tray disables once 12 layers are stacked or after crowning; works correctly at 390px wide (single scrolling column, 4×3 tray grid); no console errors; no broken image/video loads.`
  },
  {
    folder: 'sixer',
    title: 'Sixer — Donut Box',
    description: 'A donut shop on one screen: tap a donut on the counter and it flies into an open box of six, an order slip adds it up, and "Close the box" drops the lid on, stamps a sticker and confirms the order.',
    type: 'Page',
    tint: '#2a45e2',
    prompt: `Build a single-page donut-shop hero called Sixer, as a Next.js 16 / React 19 app (App Router, TypeScript, Tailwind CSS v4, src/ folder, "use client" where needed). Structure as a global CSS file (classes prefixed "sx-"), a config file holding brand/donut/box data, and one scene component. Follow every number below exactly — nothing is a placeholder.

DATA SHAPE (src/config.ts)
- \`BRAND = { name: "Sixer", tagline, ready: "10 minutes", currency: "$" }\`; \`NAV\` = 4 labels.
- \`Donut = {id,name,note,price,img}\`: exactly 10 flavours (Glazed $3.25, Chocolate $3.75, Strawberry $3.75, Pistachio $4.25, Blueberry $3.75, Caramel $4, Cookie crumb $4, Cinnamon $3.25, Lemon curd $4.25, Matcha $4.25), each a top-down cut-out image and a one-line tasting note shown when it's the most recently added.
- \`EXTRAS\` = Flat white coffee ($4) and donut holes ($3.50) — bought beside the box, not placed inside it.
- \`BOX = { open: img, closed: img, ratio: 0.676 (height÷width of the box image), size: 0.272 (one donut's width as a share of box width), slots: 6 {x,y} centre-points as fractions of the box's width/height — two rows of three at x≈0.2/0.502/0.804, y≈0.292/0.716 — deal: 2 (discount once all 6 slots are filled) }\`. \`START = ["glazed","strawberry"]\` — what's in the box on load.

THE SCENE (src/components/sixer/sixer.tsx, "use client")
Core idea: a 3-column desktop layout — counter on the left, box in the middle, order slip on the right. Six fixed "slots" above an open-box image; tapping a counter donut sends a cut-out flying from its shelf tile into the next empty slot.
- Each box slot is an entry in a \`slots: (Piece|null)[]\` array (Piece={key,id,delay,leaving?}). Adding finds the first empty slot, records the clicked tile's on-screen rect (via getBoundingClientRect on its \`.sx-thumb\`) into a \`flights\` map keyed by the new piece's key, then a \`useLayoutEffect\` measures where the piece actually rendered in the box and plays a 560ms Web Animations flight: starts translated/scaled/rotated back to the shelf tile's position (rotation ±210deg depending on flight side), arcs through a lifted midpoint (offset 0.55, lift = min(90, 30+distance×0.12)), and lands with a small overshoot (scale 1.03 at 94%) before settling at 1. 470ms after any add, the whole box plays a brief "thud" squash (scale 0.984 at 40%, 1.006 at 75%, back to 1, 340ms ease-out).
- The box is "full" once all 6 slots hold a non-leaving piece; the counter tiles (and the box) then disable adding, and the slip's primary button reads "Close the box" (otherwise "Pick N more"). Clicking it when full sets \`closed\`, scrolls the box into view, thuds hard (strength 2.2) at 430ms, and reveals the order-placed card at 1650ms.
- The lid (\`.sx-lid\`, an absolutely-positioned image of the closed box) stays hidden/rotated/offset until \`.is-closed\`, then animates in over 0.5s with a sharp ease-in cubic-bezier; a circular wax-seal sticker (\`.sx-seal\`) pops in 0.85s later, scaling from 2.4×/-40deg down to a fixed -9deg tilt, showing "Sixer" and "n° {order}".
- Removing a donut (click it in the box, or its slip "−") flags it leaving — it shrinks/rotates away (scale 0.5, rotate -70deg, translateY -34%, 300ms ease-in) before the slot is nulled.
- The order slip lists one line per distinct flavour (qty× suffix), then any extras, then a "Box of six" discount line (−$2, shown in a pink/berry colour) only once the box is full; total = Σ(flavour qty×price) + Σ(extra price) − deal, never shown below $0, animated with the same 420ms useCount ease as Tall Order/other demos in this family. "Fill another" (after closing) resets everything and increments the order number (starts at 118); "Empty it" resets without incrementing.
- The counter note line is reactive: shows the most-recently-added donut's tasting note, or "The box is full…" once full, or "Boxed and on its way…" once closed, else a generic instruction.
- A live meter (\`.sx-meter\`) above the box shows 6 small dots (lit as slots fill) plus "N of 6" text. Images/fonts: a fixed external base URL for every picture (never re-hosted); 3 next/font/google faces — a rounded display face for the wordmark/headline/slip heading/seal/card, a sans body face, and a mono face for the eyebrow/prices/slip lines.

LAYOUT
Desktop: a CSS grid (3 named-area columns: copy/shelf on the left ~29vw, the box centred flexibly, the slip on the right ~20vw) filling 100svh (min 660px). The order slip is a torn note-pad look (radial-gradient punch-hole mask along the top edge), slightly rotated. ≤1100px: nav hides, columns tighten. ≤860px: becomes one scrolling column — the box becomes sticky-pinned near the top (so a donut is always seen landing) while the 4-column counter grid scrolls underneath it, then the slip below with actions pinned above the lines; the 2 extras relocate onto the box's lower corners.

VERIFY: tapping a counter donut flies it into the next empty box slot with the box thudding; tapping a boxed donut (or its slip "−") removes it with a shrink-and-rotate exit; the primary button reads "Pick N more" until the box holds 6, then "Close the box", which drops the lid, stamps the seal, and opens a confirmation card with the right flavour/extra summary and total (discount applied only when full); toggling coffee/donut holes adds them beside the box and to the slip; "Fill another"/"Empty it" reset correctly, the former incrementing the order number; works correctly at 390px wide (sticky box, scrolling counter, compact slip); no console errors; no broken image loads.`
  },
  {
    folder: 'sable',
    title: 'Sable — Lookbook',
    description: 'A fashion lookbook hero: eight cut-out figures on a rail you drag, a huge serif word and a page tint that change with each look, and a click that slides the model aside for sizes, fabrics and add-to-bag.',
    type: 'Page',
    tint: '#e8dfd0',
    prompt: `Build a single-page fashion lookbook hero called Sable, as a Next.js 16 / React 19 app (App Router, TypeScript, Tailwind CSS v4, src/ folder, "use client"). Structure as a global CSS file (classes prefixed "sable-"), a config file holding the 8 looks, and one carousel component driven entirely by a non-React requestAnimationFrame loop (no per-frame React state). Follow every number below exactly — nothing is a placeholder.

DATA SHAPE (src/config.ts)
- \`BRAND = { name: "SABLE", season: "Autumn / Winter 2026", line, currency: "€" }\`; \`NAV\` = 4 labels.
- \`SIZES = { wear: [XS,S,M,L,XL], shoe: [37..43], one: ["One size"] }\`.
- \`Piece = {name,price,fabric,kind}\`; \`Look = {file,w (image width at a fixed 1400px height, for stable aspect-ratio while loading),word (huge background word),title,tint (page/panel background hex),ink (word/accent hex),note,pieces: Piece[]}\`. Exactly 8 looks, each 3 pieces, each with a distinct tint/ink pair and a themed single-word backdrop (e.g. "Camel"/long camel coat, "Charcoal"/soft suit, "Rust"/bias slip dress, "Trench"/storm trench, "Ivory"/ivory set, "Indigo"/fisherman knit, "Leather"/bomber, "Noir"/column dress) — invent coherent prices/fabrics per piece.

THE RAIL (src/components/sable/lookbook.tsx, "use client")
Core idea: 8 absolutely-positioned full-height cut-out figures share one invisible "rail". A \`rail\` ref holds {pos,target,dragging,open,detail,...}; every animation frame, \`pos\` eases toward \`target\` (lerp 0.085 normally, 0.3 while dragging) and each figure's on-screen x/y/scale/opacity is computed purely from its signed circular distance \`d\` from \`pos\` (wrapped into [-4,4] for 8 looks) — nothing here goes through setState except which look index is "active".
- Per-figure placement: gap = max(fh×0.42, min(viewport-width×0.2, fh×0.6)) bun-width-style unit; x = d×gap(×1.25 while the detail panel is opening); scale = (1 − 0.3×min(|d|,1) − 0.07×clamp(|d|-1,0,2)) adjusted by a "fit" factor while the panel is open; opacity/visibility fade to 0 past |d|≈2.2–3.1 so the wrap-around jump is never seen; an entrance stagger (the middle figure rises first) uses a cubic ease over the first ~1s after mount.
- Drag/swipe: pointerdown/move/up on the stage locks to the horizontal axis once movement exceeds 6px in either direction (a more-vertical drag is left to the browser as a page scroll on touch); dragging sets \`target = startTarget − dx/gap\`; releasing applies a flick (velocity-based, clamped ±1.2 looks) then rounds to the nearest integer look. Horizontal trackpad wheel (deltaX > deltaY) steps one look per ~60px accumulated, debounced 180ms. ArrowLeft/ArrowRight step ±1. Clicking any non-active figure jumps to it the short way round; clicking the active (middle) figure toggles the detail panel.
- Autoplay: after 7000ms with no interaction, auto-advances one look every 4200ms; paused while dragging or while the panel is open; skipped under prefers-reduced-motion (a single static frame is shown instead).
- The huge background word (\`.sable-words\`) stacks all 8 words absolutely centred; the incoming one slides up from translateY(112%) over 1.05s (120ms delay), the outgoing one slides further up and out over a faster 0.7s ease-in; its font-size is \`min(30vw, 150vw/word-length, 46svh)\` so short and long words both fill the available width without overflowing the stage height.
- The info band (bottom) shows: look count "02 / 08", the title (keyed so it re-animates per look), a list of that look's pieces+prices (clicking a row also opens the panel), a centred prev/next-arrow + numbered-tick control cluster (ticks show the active one via aria-current), and a price/CTA block ("Shop the look" → opens panel). Everything in this band fades/slides in on an initial 1.2s delayed entrance and re-triggers its inner animations (via React key) on every look change.
- The detail panel: a right-hand column on desktop (var(--panel-w) = min(44vw,540px)), a bottom sheet on phones (≤720px). Opening it (via \`rail.detail\` easing 0.1/frame toward 1 or 0) slides the rail left by half the panel's width (desktop) or lifts+shrinks the active figure to fit above the sheet (phone, computed from measured panel/band heights each resize via ResizeObserver), fades the info band/season line out, and slides the panel in via translateX/Y with a visibility delay so it's not tabbable while hidden. It lists each piece with a number, name, fabric, price, and a row of size pills (role="radiogroup", one checked at a time, defaulting to the middle size) sized per piece's \`kind\`; a footer repeats the look's total price beside an "Add the look to bag" button that shows "Added to bag ✓" for 1.8s and bumps a nav "Bag" counter (which pops via a keyed scale animation). Escape or the × button (which rotates 90° on hover) closes the panel and refocuses the rail.
- Images/fonts: every figure cut-out is a fixed external base URL (never re-hosted, width/height set from config \`w\`×1400 to reserve layout space while it loads); 2 next/font/google faces — a sans body face and an italic-capable serif accent face used for the brand mark, the huge background word, and headings.

LAYOUT
Desktop: one 100svh (min 560px) section in 3 stacked absolute bands — a 76px nav, a stage between nav and the info band (--fh = remaining height), and a clamp(150-200px) info band pinned to the bottom, with a soft radial light-pool + horizontal vignette behind the middle figure. ≤900px: nav links hide. ≤720px: band heights shrink, the info band becomes a 2-column grid (look info/price top row, prev-next-ticks control spanning the bottom row), the piece-price list hides, and the detail panel becomes a rounded-top bottom sheet with a sticky add-to-bag footer.

VERIFY: dragging/swiping the rail (mouse or touch), the arrow keys, the prev/next arrows and the numbered ticks all move to the correct look, always the short way round; the active figure is centred, full scale, and its word/page tint/info band update together; left alone for 7s it auto-advances every ~4.2s and stops as soon as it's touched; clicking the centred figure (or "Shop the look"/any piece row) opens the detail panel with correct pieces/fabrics/prices and size pills, the rail shifting aside and the background fading; selecting a size and clicking "Add the look to bag" shows the confirmation and bumps the nav bag count; Escape/× closes the panel; works correctly at 390px wide (bottom-sheet panel, 2-row info band); no console errors; no broken image loads.`
  },
  {
    folder: 'nova',
    title: 'Nova — Particle Universe',
    description: 'Ninety thousand GPU particles become an orb, a DNA helix, a landscape, a black hole and a galaxy as you scroll — one continuous WebGL cloud with no per-shape geometry swap.',
    type: 'Page',
    tint: '#030306',
    prompt: `Build the opening section of a scroll-driven particle-universe hero called Nova, as a Next.js 16 / React 19 app (App Router, TypeScript, Tailwind CSS v4, src/ folder, "use client" for the engine) using gsap, lenis and three.js. Structure as a global CSS file (Tailwind + a couple of custom keyframes/vignette), a config file holding all copy, a chrome module (loader/smooth-scroll/nav/finale) and a WebGL engine module. Follow every number below exactly — nothing is a placeholder.

DATA SHAPE (src/config.ts)
- \`BRAND = {name:"NOVA",tagline,domain}\`; \`NAV = {links:[4 {label,href}], cta:{label,href}}\`.
- Copy blocks for each scroll chapter, each with a \`headline\` using \`*word*\` to mark the italic-serif accent span: \`HERO\` (badge/headline/sub/primary+secondary CTA/scroll cue), \`RESULTS\` (label/headline/3 stats {label,value,note} e.g. "68%" efficiency gain, "3.2×" faster decisions, "2,400+" live deployments), \`GROWTH\`, \`GRAVITY\`, \`ECOSYSTEM\` (badge/headline/body/2 CTAs each), \`FINALE\` (label/headline/body/cta), \`FOOTER\` (line + 3 columns of 4 links each + copyright).

THE ENGINE (src/components/nova/engine.tsx, "use client", three.js + a hand-written GLSL shader pair — no particle library)
Core idea: ONE THREE.Points cloud (90,000 particles desktop / 32,000 mobile) that morphs between 6 pre-computed formations as you scroll; nothing is destroyed/recreated between shapes — only two buffer attributes (current-shape position, next-shape position) and one uniform (uMix 0..1) change.
- Formations, each a pure function returning a Float32Array(n×3), generated once at mount: \`orb\` (110 dotted latitude rings at radius 11.5, each ring's radius perturbed by a hand-rolled value-noise fbm for an organic, non-perfect sphere); \`pinch\` (transition-only — the orb cinched to an hourglass waist via sin(θ)^5, owns no on-screen chapter, sits between orb and helix); \`helix\` (two counter-wound DNA strands at radius 3.4 over height 34 across 2.6 turns, each point gaussian-scattered off its strand, plus discrete cross-rungs at 26 steps); \`terrain\` (a 92×60-unit ridged-noise landscape, height = ridge(1−|noise|)×5.5 + fbm detail, offset −7.5 on y); \`vortex\` (an accretion disk from radius 6.8 to 36 with density falling off as r^1.7 and vertical thickness shrinking exponentially outward — a hollow core); \`galaxy\` (3 logarithmic-ish spiral arms plus a dense central bulge, 1-in-5 particles reserved for the bulge).
- Each particle also carries a 4-float \`aRand\` attribute: size weight (skewed toward small via pow(random,2.6)), a phase, a tint/core value, and a per-particle morph delay (0–1) — the vertex shader staggers the morph per-particle by up to 55% of the transition window keyed off this delay, so a morph sweeps through the cloud like fluid rather than crossfading uniformly.
- Vertex shader: mixes current/next position by the staggered, smoothstepped \`k\`; adds a per-formation idle "wobble" (3 sine terms using the position and uTime, amplitude blended between the two adjacent formations' tuned wobble constants [0.14,0.2,0.1,0.08,0.22,0.12]); ONLY for the hero-orb chapter (ripple weight 1→0.45→0 by formation [1,0.45,0,0,0,0]) adds travelling surface waves (3 sine terms combined) plus a pointer-driven dent: a ray from the camera through the pointer intersects the orb's radius-11.5 sphere, and nearby particles are pushed outward by an exponential falloff of distance to that hit point, amplitude easing in/out over ~1/3s as the pointer becomes active/inactive; rotates the whole cloud around Y by an accumulated spin whose angular velocity is blended per-formation [0.05,0.07,0.1,0,0.28,0.12] (terrain must not spin); point size = base×particle-size-weight×(280/−viewZ) for perspective-correct sizing; a warm/cool gradient varying by world Y and X position plus per-particle tint jitter, and a per-particle twinkle (sine of time+phase) are passed to the fragment shader.
- Fragment shader: discards outside a circular point sprite, smoothstepped soft edge, mixes a warm color (#ff5a3c) and cool color (#3f6dff) by the gradient varying, adds a bright core highlight weighted by the tint value, additively brightens particles currently being pushed by the pointer ("touched particles kindle"), uses additive blending with no depth-write so the cloud reads as luminous dust rather than flat dots.
- Scroll binding: a Lenis smooth-scroller is driven by GSAP's ticker (so GSAP ScrollTrigger stays in sync); one ScrollTrigger per \`[data-chapter]\` section (chapter 0, the orb/hero, owns no trigger — it IS formation 0) spans from "top 130%" to "top 20%" and eases its own \`target\` segment value with a smoothstep; chapter 1 (results) sweeps 2 segments so the camera passes through the hourglass "pinch" formation on its way from orb to helix; later chapters each own exactly one segment. The render loop's \`prog\` chases \`target\` at a fixed per-frame rate (reduced motion snaps instantly); the active formation pair, wobble/spin/ripple uniforms, and the camera are all driven by \`floor(prog)\` and its fractional remainder.
- Camera: one keyframe per formation ({pos:[x,y,z], look:[x,y,z], fov}) — e.g. orb at (0,0,30) fov 50, pinch diving to (0,1.5,17) fov 60, helix at (1,0,24) fov 50, terrain horizon at (0,2.2,26) look down slightly fov 55, vortex face-on from above at (0,30,10) fov 55, galaxy tilted at (0,22,15) fov 50 — smoothly interpolated by the same eased fractional progress, plus a small mouse-drift offset (position lerped toward normalized pointer coords at 2.5×dt).
- A secondary faint starfield (1400 points on a 150–240 radius sphere) fades in (opacity → 0.65) only once scroll has passed the orb (prog > 1.6).
- Chrome (src/components/nova/chrome.tsx): \`Loader\` — a full-screen #030306 curtain with the pulsing wordmark and a gradient loading bar that scales in from 0 over 1.2s, fading the whole curtain out at 1.1s and unmounting at 1.75s; \`Smooth\` — mounts/destroys the Lenis instance tied to the GSAP ticker (no-op under reduced motion); \`Nav\` — fixed header, transparent until scrollY>40 then a blurred dark bg, brand mark (small gradient diamond SVG + wordmark), 4 nav links (desktop only), a pill CTA; \`Finale\` — the closing footer: eyebrow label, headline with the italic-accent word, body copy, a glowing pill CTA, then a 4-column link grid (brand blurb + 3 link columns) and a copyright line.

LAYOUT / FILES
- \`next.config.ts\`: default empty config. Dependencies: gsap, lenis, three (install via npm alongside the create-next-app scaffold).
- \`src/app/globals.css\`: void-black (#030306) html/body background, a \`.vignette::after\` fixed radial-gradient overlay (z-index 5) that fades the particle edges like a lens, a \`loadbar\` scaleX keyframe.
- \`src/app/layout.tsx\`: Inter (--font-inter) + Instrument Serif italic/normal (--font-instrument) via next/font/google; \`<body className="vignette">\`.
- \`src/app/page.tsx\`: renders \`<Loader/><Smooth/><Nav/><NovaEngine/>\` inside \`<main>\` (the canvas is \`position: fixed\`, full-viewport, behind the scrolling chapter sections which live further down the page with \`data-chapter\` attributes and the RESULTS/GROWTH/GRAVITY/ECOSYSTEM copy, ending in \`<Finale/>\`).
- The canvas is \`aria-hidden\`, fixed inset-0, with a radial-gradient CSS fallback background matching the WebGL clear colour.

VERIFY: the opening section loads (brief pulsing-wordmark curtain, then the orb is visible and gently breathing/wobbling, with the cursor pressing a soft visible dent into its surface that "kindles" nearby particles); scrolling smoothly (Lenis) morphs the particle cloud through pinch → helix → terrain → vortex → galaxy in sync with each chapter's copy, the camera moving and the whole cloud recolouring/rotating per formation, and the morph visibly sweeps through the cloud rather than snapping; the starfield fades in once past the orb; the nav becomes solid once scrolled; reduced-motion shows one still orb frame with no particle motion and a plain instant scroll; works correctly at 390px wide (reduced particle count, chapters stack normally); no console errors; no WebGL context errors.`
  },
  {
    folder: 'fernhollow',
    title: 'Fernhollow — Night Flower Valley',
    description: 'Full-screen hero over an interactive 3D night valley of glowing flowers: scroll to fly the camera, the cursor pushes and lights the blooms, and hovering the arrow scatters them into particles.',
    type: 'Page',
    tint: '#000000',
    prompt: `# Fernhollow — Night Flower Valley Hero (exact recreation prompt)

Give me a single-file, full-screen hero for a regenerative design studio called **Fernhollow**. It sits on top of an interactive 3D night valley of glowing flowers. A centred cream headline "Grown, not built." in tall condensed type sits over the valley, with a short caption, a round arrow button, a top nav and a sound toggle.

The valley is the 3D flower valley from gladeye.com, used with permission. It is not rebuilt. The page runs the original compiled engine: their webpack runtime and chunks, including three.js r154, the valley scene class, its shaders and its post-processing. It also loads their ten valley assets. The supplied **HTML Code** section contains everything inlined in one file: every script chunk, every asset as a base64 data URI, and both fonts. Use that file as the source of truth. The prompt below describes the interface layer and how the valley is started.

How the valley behaves (all from the original engine):
- **Flowers:** thousands of point-sprite flowers and leaves are scattered over a terrain map. Flowers bloom from small to full size as they approach the camera, and leaves grow in further back.
- **Camera path:** the camera flies along a path baked into \`camera-path07.glb\`. Wheel or touch moves along it through a virtual scroller (20× touch multiplier). When idle it drifts forward slowly by itself.
- **Mouse:** pushes every point on screen away from the cursor in screen space, with the strongest push close by. Points nearest the cursor glow, and the camera tilts slightly toward the mouse.
- **Effects:** bloom, a split-RGB noise pass, depth fog, light ray sprites, dust particles and a vignette that tightens as you move faster.
- **Hover transition:** \`startHoverTransition()\` eases the flight to a stop, disperses the flowers outward into floating glowing particles, and muffles the ambient sound through a low-pass filter. \`stopHoverTransition()\` reverses all of it.
- **Audio:** a looping ambient track through the three.js \`AudioListener\`. It starts muted and fades in and out when toggled.

---

## 1. Page basics

- Title: \`Fernhollow\`
- Meta description: \`A regenerative design studio. Wander through a night valley of flowers that grows as you move.\`
- Fonts: \`https://fonts.googleapis.com/css2?family=Antonio:wght@400&family=Manrope:wght@400;500&display=swap\`. Antonio is the headline face, and Manrope is used for everything else. The supplied file embeds both.
- Colours: black background, cream \`#f5efe2\` text, dark text \`#151510\` on the cream pill.
- Unit: \`--u:min(calc(100vw/1600),calc(100vh/900))\`, which becomes \`1px\` at 820px and below.
- \`html\` and \`body\` have overflow hidden. \`#valley\` is fixed full screen and holds \`.js-canvas-container\`, which the engine mounts its canvas into. The engine's debug panel (\`.lil-gui\`) is hidden.

## 2. Interface (fixed above the canvas, \`pointer-events:none\` except links and buttons)

- **Header,** padding 24u top and 44u sides: the wordmark \`Fernhollow\` at 26u, weight 500. On the right, \`Work\`, \`About\`, \`Journal\` at 14.5u uppercase with .16em tracking and 44u gap, then the cream pill \`Let’s talk\`, 46u tall with 26u side padding.
- **Hero,** centred horizontally and vertically (\`top:50%\`, \`translateY(-46%)\`):
  - \`Grown, not built.\` in Antonio 400 at 158u, line height .92, tracking -.012em, no wrapping.
  - \`Rooted in nature.\` / \`Built for what’s next.\` at 20u, line height 1.3, 48u below.
  - A 58u circle with a 1.5px cream border holding a right arrow, 34u below. It fills cream on hover.
- **Bottom right,** at 44u: \`Scroll to wander\` at 12.5u uppercase with .16em tracking, a 1px divider 26u tall, then a 28u speaker icon button. It shows a speaker with an X when muted and with waves when playing.
- **Loader:** a black full-screen cover with one pulsing 9u cream dot. It fades out over 1s when the engine reports it has loaded.
- **Interface reveal:** it starts at opacity 0 and fades in over 1.6s the first time the engine reports its intro has finished.

## 3. Starting the original engine

After all chunks have run:

\`\`\`js
self.webpackChunk_N_E.push([[90001],{},function(r){window.__req=r}]);
__req(889);                                   // the valley module
const Valley=window.__GE.et(), audioStore=window.__GE.Y();
let introShown=false;
const valley=new Valley(document.getElementById('valley'),
  ()=>loader.classList.add('gone'),           // onLoaded
  ()=>{ if(!introShown){ introShown=true; ui.classList.add('on') } });  // onIntroDone, called every frame after the intro
audioStore().initAudio();
sound.onclick=()=>{ const s=audioStore(); if(!s.isInitialized) return; const muted=s.toggleMute(); sound.setAttribute('aria-pressed', String(!muted)) };
go.addEventListener('pointerenter',()=>valley.startHoverTransition());
go.addEventListener('pointerleave',()=>valley.stopHoverTransition());
\`\`\`

The page chunk is patched with one line before its \`var ew=e=>{\` so the module exposes its classes: \`window.__GE={et:()=>et,Y:()=>Y};\`

In the single-file version, each \`"valley/…"\` asset path inside the page chunk is replaced by its data URI. The camera path GLB URI must include \`name=camera-path.glb\`, because the engine picks its loader from the text after the first dot.

## 4. Phones (820px and below)

Header padding is 18px, and the nav links are hidden so only the \`Let’s talk\` pill shows (40px tall, 12px text). The headline is \`clamp(64px,19vw,96px)\` and may wrap. The caption is 17px. \`Scroll to wander\` and the sound button are centred at the bottom, 30px up.

---

## Interface code

This is the interface page as served next to the original \`_next/static/chunks/\` and \`valley/\` files. The HTML Code section has the same page with all of them inlined.

\`\`\`html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Fernhollow</title>
<meta name="description" content="A regenerative design studio. Wander through a night valley of flowers that grows as you move.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Antonio:wght@400&family=Manrope:wght@400;500&display=swap" rel="stylesheet">
<style>
:root{--u:min(calc(100vw/1600),calc(100vh/900));--cream:#f5efe2}
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%;background:#000;overflow:hidden}
body{color:var(--cream);font-family:Manrope,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
#valley{position:fixed;inset:0}
.js-canvas-container{position:absolute;inset:0}
.js-canvas-container canvas{display:block;width:100%!important;height:100%!important}
.lil-gui{display:none!important}
.ui{position:fixed;inset:0;z-index:2;pointer-events:none;opacity:0;transition:opacity 1.6s ease}
.ui.on{opacity:1}
.ui a,.ui button{pointer-events:auto}
header{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;justify-content:space-between;padding:calc(24*var(--u)) calc(44*var(--u)) 0}
.logo{font-size:calc(26*var(--u));font-weight:500;letter-spacing:-.02em}
nav{display:flex;align-items:center;gap:calc(44*var(--u));font-size:calc(14.5*var(--u));font-weight:500;letter-spacing:.16em;text-transform:uppercase}
nav a:not(.pill){transition:opacity .2s}nav a:not(.pill):hover{opacity:.6}
.pill{display:inline-flex;align-items:center;height:calc(46*var(--u));padding:0 calc(26*var(--u));border-radius:99px;background:var(--cream);color:#151510;transition:transform .25s}
.pill:hover{transform:translateY(-1px)}
.hero{position:absolute;left:0;right:0;top:50%;transform:translateY(-46%);display:flex;flex-direction:column;align-items:center;text-align:center}
h1{font:400 calc(158*var(--u))/.92 Antonio,"Arial Narrow",sans-serif;letter-spacing:-.012em;white-space:nowrap}
.cap{margin-top:calc(48*var(--u));font-size:calc(20*var(--u));line-height:1.3}
.go{display:grid;place-items:center;margin-top:calc(34*var(--u));width:calc(58*var(--u));height:calc(58*var(--u));border:1.5px solid var(--cream);border-radius:50%;transition:background .3s,color .3s}
.go:hover{background:var(--cream);color:#151510}
.go svg{width:calc(22*var(--u));height:calc(22*var(--u));fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.corner{position:absolute;right:calc(44*var(--u));bottom:calc(44*var(--u));display:flex;align-items:center;gap:calc(18*var(--u));font-size:calc(12.5*var(--u));font-weight:500;letter-spacing:.16em;text-transform:uppercase}
.corner i{width:1px;height:calc(26*var(--u));background:rgba(245,239,226,.45)}
.sound{display:grid;place-items:center;width:calc(28*var(--u));height:calc(28*var(--u))}
.sound svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.sound .w{transition:opacity .3s}.sound[aria-pressed=false] .w{opacity:0}
.sound[aria-pressed=true] .x{opacity:0}
.loader{position:fixed;inset:0;z-index:3;display:grid;place-items:center;background:#000;transition:opacity 1s ease;pointer-events:none}
.loader.gone{opacity:0}
.loader span{width:calc(9*var(--u));height:calc(9*var(--u));min-width:6px;min-height:6px;border-radius:50%;background:var(--cream);animation:pulse 1.2s ease-in-out infinite}
@keyframes pulse{50%{transform:scale(.4);opacity:.4}}
a:focus-visible,button:focus-visible{outline:2px solid var(--cream);outline-offset:3px}
@media (max-width:820px){
  :root{--u:1px}
  header{padding:18px 18px 0}
  nav a:not(.pill){display:none}
  .pill{height:40px;padding:0 18px;font-size:12px}
  .hero{left:20px;right:20px}
  .corner{left:20px;justify-content:center}
  h1{font-size:clamp(64px,19vw,96px);white-space:normal}
  .cap{font-size:17px}
  .corner{right:20px;bottom:30px;font-size:11px}
}
@media (prefers-reduced-motion:reduce){.loader span{animation:none}}
</style>
</head>
<body>
<div id="valley" aria-hidden="true"><div class="js-canvas-container"></div></div>
<div class="ui" id="ui">
  <header>
    <a class="logo" href="#" aria-label="Fernhollow">Fernhollow</a>
    <nav aria-label="Main"><a href="#">Work</a><a href="#">About</a><a href="#">Journal</a><a class="pill" href="#">Let’s talk</a></nav>
  </header>
  <section class="hero">
    <h1>Grown, not built.</h1>
    <p class="cap">Rooted in nature.<br>Built for what’s next.</p>
    <a class="go" href="#" id="go" aria-label="See our work"><svg viewBox="0 0 24 24"><path d="M4 12h16M14 6l6 6-6 6"/></svg></a>
  </section>
  <div class="corner"><span>Scroll to wander</span><i></i>
    <button class="sound" id="sound" aria-pressed="false" aria-label="Ambient sound"><svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5Z"/><path class="w" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/><path class="x" d="m16 10 4 4m0-4-4 4"/></svg></button>
  </div>
</div>
<div class="loader" id="loader"><span></span></div>
<script src="_next/static/chunks/webpack-a76c04a7ba9aa4ef.js"></script>
<script src="_next/static/chunks/fd9d1056-76aadce26f555392.js"></script>
<script src="_next/static/chunks/123-3b7f3df3cc5866d7.js"></script>
<script src="_next/static/chunks/450-96e2a31dde902aa5.js"></script>
<script src="_next/static/chunks/567-6466d5cc81546a43.js"></script>
<script src="_next/static/chunks/340-4c85e05b44fc7370.js"></script>
<script src="_next/static/chunks/15-91b52fecfdd8e21a.js"></script>
<script src="_next/static/chunks/780-35f43a00462f78e8.js"></script>
<script src="_next/static/chunks/419-c9aec889e32d9e7b.js"></script>
<script src="_next/static/chunks/131-8efcfd03f067c029.js"></script>
<script src="_next/static/chunks/app/layout-681f1a9fe4dd4628.js"></script>
<script src="_next/static/chunks/4b5b508e-6dceef0b9f02cb18.js"></script>
<script src="_next/static/chunks/8-5234b317a5794281.js"></script>
<script src="_next/static/chunks/785-3ec288b614fa287f.js"></script>
<script src="_next/static/chunks/b536a0f1-51636bd4ac051d8f.js"></script>
<script src="_next/static/chunks/596-40a806be0d0d2bb3.js"></script>
<script src="_next/static/chunks/app/page-4c279de0997d388f.js"></script>
<script>
// boot the original flower valley from its own bundle, outside of its React page
self.webpackChunk_N_E.push([[90001],{},function(r){window.__req=r}]);
__req(889);
const Valley=window.__GE.et(),audioStore=window.__GE.Y();
let introShown=false;
const valley=new Valley(document.getElementById('valley'),
  ()=>document.getElementById('loader').classList.add('gone'),
  ()=>{if(!introShown){introShown=true;document.getElementById('ui').classList.add('on')}});
audioStore().initAudio();
const sound=document.getElementById('sound');
sound.onclick=()=>{const s=audioStore();if(!s.isInitialized)return;const muted=s.toggleMute();sound.setAttribute('aria-pressed',String(!muted))};
// hovering the arrow eases the camera to a stop and muffles the sound, like the original call to action
const go=document.getElementById('go');
go.addEventListener('pointerenter',()=>valley.startHoverTransition());
go.addEventListener('pointerleave',()=>valley.stopHoverTransition());
</script>
</body>
</html>
\`\`\``
  },
  {
    folder: 'maison-vell',
    title: 'Maison Vell — Runway Depth',
    description: 'Six models stand in a receding line; drag, scroll or press arrows to walk the line forward while the product rail and look number roll in sync.',
    type: 'Page',
    tint: '#ffffff',
    prompt: `Build a single-file, full-viewport fashion page called Maison Vell in plain HTML, CSS and one vanilla script (no libraries). Six models stand in one line that recedes from the right of the screen into a blurred distance on the left. Dragging, scrolling or pressing arrow keys walks the whole line forward: the front model grows and slides out behind the product column, everyone else takes the next place, and a new model arrives out of the haze at the back. The product column on the right scrolls in sync and a big look number rolls over at bottom left. It loops forever.

Six rules:
1. One number drives everything. p is the current look position as a float. Each model's depth is d = wrap(i - p, 6) moved into -1..5. Models, product column and look number are computed from p alone.
2. Depth is a table. Position (centre X), feet Y, height, blur and opacity are read from seven stops (depth -1..5) and interpolated linearly. KX=[1.2,.744,.496,.346,.235,.15,.085], KF=[1.14,.89,.777,.704,.651,.616,.59], KH=[1.18,.832,.574,.436,.334,.258,.19], KB(px)=[0,0,1.5,4,8,12,17], KO=[1,1,1,1,.86,.5,0], all as fractions of stage size. z-index = 100 - round(d*10).
3. Two sprite sheets cropped with SVG: all six transparent models from one image (960x540 measured space, y 48-496, x ranges 12-176, 178-330, 331-470, 476-633, 634-767, 767-956) and twelve products from another (960x720 measured space). Each is shown through an inline <svg viewBox> holding a nested <svg> so nothing outside the box can show.
4. Layers scale, they don't resize: models are laid out once at 1.2 x stage height and only transform changes; blur is divided by the scale.
5. Drag is direct, release snaps: during a drag target = start + dx / max(150, stageWidth*.2); on release (or 150ms after the wheel stops) it rounds to a whole look. p chases target with p += (target-p)*(1-exp(-dt*.0072)), dt capped at 50ms, snapping under .0004. A press that moves under 6px on a model jumps to that look. Wheel adds clamp(deltaY+deltaX,-120,120)/420. Arrow Right/Down go forward, Left/Up back. Reduced motion jumps p to target.
6. The product column wraps: twelve cards on one looping track, exactly three visible, card y = wrap(i*card - p*2*card, 12*card).

Design: Michroma uppercase wide-tracked for logo, tabs, nav, headings, labels and look number; Inter for paragraph and prices. Ink #16191f, mid #737b86, dim #a4adb8, white page, rail #f3f6fa, stage gradient from #f1f5fa through #e7eff6. Unit --u:min(100vw/1600,100vh/900), 1px at 820px and below. Header with logo, tabs (Runway, The Maison, Lookbook, Shop), Login/search/heart/bag icons/Cart (0), and a second nav row (Collections, Clothing, Lookbook, Beauty, Accessories, Our World). Stage top-left: "Spring Summer 2027" and a short paragraph; bottom-left: "Look" with a rolling 15-20 number window and an underlined "Shop the look" link. Each model has a soft elliptical floor shadow. A 46u ring cursor follows the pointer at 32% per frame and becomes an 84x34 pill while dragging (mouse only). Rail cards: heart toggle (fills #d8a7a0), contained product image, name, price and a plus button that increments the cart. Phones: rail becomes a horizontal track of 160px cards along the bottom, tabs/second nav/paragraph/ring hidden.`
  },
  {
    folder: 'mainframe',
    title: 'Mainframe — Scrub Hero',
    description: 'Agency hero over a full-screen video you scrub with the mouse, with a blurred intro, typewriter greeting and pill actions. Built with React, TypeScript, Vite and Tailwind.',
    type: 'Page',
    tint: '#000000',
    prompt: `Build a full-screen hero landing page for a creative agency called "Mainframe" using React, TypeScript, Vite and Tailwind CSS.

Fonts: load Helvetica Now Display Medium (heading) and Helvetica Now Display W01 Regular (body) from onlinewebfonts via stylesheet links in index.html. Define --font-heading and --font-body in :root; body uses --font-body; only the logo uses --font-heading.

Background video: a fixed full-screen <video> (z-index 0, object-fit cover, object-position 70% center), muted, playsInline, preload="auto", no autoplay. It scrubs with horizontal mouse movement: on window mousemove track prevX, compute delta = x - prevX and add (delta / innerWidth) * 0.8 * duration to targetTime, clamped to 0..duration. Seek via video.currentTime and use an onSeeked handler to queue the next seek, so seeks never flood.

Navbar (fixed, z-10): px-5 sm:px-8 py-4 sm:py-5, space-between. Logo "Mainframe®" (21px / 26px, tracking-tight, heading font) with a decorative ✳︎ beside it (25px / 30px). Desktop (md+) centre links Labs, Studio, Openings, Shop separated by ", " at 23px with hover:opacity-60; right-hand underlined "Get in touch". Below md: a 3-bar hamburger (w-6 h-[2px], gap 5px) that turns into an X (top bar rotate 45deg + 7px down, middle fades, bottom -45deg + 7px up, 300ms) and opens a z-9 overlay (bg-black/90, backdrop-blur-md, left-aligned column, px-8 gap-8, 32px links plus underlined "Get in touch") that fades in and out.

Hero (z-1, h-screen, flex column, justify-end pb-12 on mobile, justify-center on md, px-5 sm:px-8 md:px-10, overflow hidden), content max-w-xl:
1. Blurred intro label (blur 4px, pointer-events none, clamp(18px,4vw,26px)): "Hey there, meet A.R.I.A," / "Mainframe's Adaptive Response Interface Agent".
2. Typewriter via a useTypewriter(text, speed = 38, startDelay = 600) hook returning { displayed, done }: "Glad you stopped in. Good taste tends to find us. Now, what are we building?" with a blinking 2px cursor (blink 1s step-end infinite) that disappears when done. min-height 54px.
3. Five pill buttons that fade and slide up (opacity 0 to 1, translateY 8px to 0, 0.4s) 400ms after load, independent of typing. Four white pills: "Pitch us an idea", "Come work here", "Send a brief hello", "See how we operate" (hover black with white text). One outline pill "Reach us: hello@mainframe.co" (email underlined) with a 12x12 two-rectangle copy icon; hover fills white; click copies the address to the clipboard.

Dependencies: React, ReactDOM, Tailwind CSS and Vite only.`
  },
  {
    folder: 'outfit-carousel',
    title: 'Try the Look — Runway',
    description: 'Nike streetwear outfit carousel: six models turn on a 3D ring, a "View look" popup pins each piece, and a styling bag tracks sizes and bundle pricing.',
    type: 'Page',
    tint: '#ffffff',
    prompt: `# Try the Look. — Runway: exact recreation prompt

Build a single page that recreates the user's own static export of a Shopify "runway" section called "Try the Look." exactly as it is. It is a Nike-branded streetwear outfit carousel. Six full-body models stand on a white stage, arranged in depth on a turning 3D ring with blurred outer figures. The carousel advances every 5 seconds, with a 01–06 progress bar, arrows and a pause button. It has a custom "Drag / View" cursor and a "View look" popup with numbered product pins. A right-hand "In this look" panel lists the pieces with plus buttons and size pickers, and ends with a "Complete the look" bundle price and an "Add full look to bag" button. A local "styling bag" dialog keeps the shortlist. Keep every Nike name, product name, price and shop link exactly as listed below.

Write plain HTML, CSS and vanilla JavaScript with no frameworks. The section is a custom element \`<runway-section>\` defined with \`customElements.define\`. Every number in this brief comes from the final source and must be used as given.

---

## 1. Page basics

- \`<html lang="en">\`, \`<meta charset="utf-8">\`, \`<meta name="viewport" content="width=device-width,initial-scale=1">\`, \`<meta name="theme-color" content="#ffffff">\`.
- Title: \`Try the Look — Runway\`.
- Meta description: \`Six looks, styled head to toe. Explore the runway, isolate a look, and tap a pin to see the piece.\`
- Preload the first model: \`<link rel="preload" as="image" href="https://reel-ref-try-the-look.vercel.app/assets/model-1-640.webp" fetchpriority="high">\`.
- Global reset: \`* {box-sizing:border-box}\`. \`html, body\` have margin 0, padding 0, max-width 100%, font-family \`Helvetica, Arial, sans-serif\`, colour \`#151413\` and background \`#fff\`. \`body\` has \`overflow-x:hidden\`. Buttons, inputs and selects use \`font: inherit\`. Links have \`color: inherit\` and no underline. Buttons have \`color: inherit\`. Buttons and links have \`-webkit-tap-highlight-color: transparent\`. \`button:focus-visible\` and \`a:focus-visible\` get \`outline: 2px solid #151413; outline-offset: 4px\`. \`[hidden]\` is \`display:none !important\`. \`:root\` has \`color-scheme: light\`.
- Root theme variables (mirroring Shopify Horizon tokens): \`--font-body--family: Helvetica,Arial,sans-serif\`, \`--font-body--weight: 400\`, \`--font-heading--family: Helvetica,Arial,sans-serif\`, \`--font-heading--weight: 400\`, \`--color-primary-button-background: #151413\`, \`--color-primary-button-text: #fff\`, \`--style-border-radius-buttons-primary: 0px\`.
- Document order inside \`<body>\`:
  1. \`<header class="site-header shopify-section-group-header-group">\`. The class name \`shopify-section-group-header-group\` matters because the script measures it to fit the section under the header.
  2. \`<main>\` holding the \`<runway-section>\`.
  3. \`<dialog id="bag-dialog">\`, the styling bag.
  4. \`<div id="bag-status" role="status" aria-live="polite">\`, the toast.
  5. The script (deferred).

### 1.1 Site header

- Height 88px, padding \`0 40px\`, flex row, \`align-items:center\`, gap 32px, \`border-bottom: 1px solid #e4e4e4\`, background \`#fff\`, \`position:relative\`, z-index 50.
- Brand link \`<a href="./" class="brand" aria-label="Runway home">\` with \`margin-right:auto\`, inline-flex. It holds \`<img>\` of the Nike swoosh (https://reel-ref-try-the-look.vercel.app/assets/nike-logo.svg) with \`width=68 height=24 alt="Nike"\`. The image is display block, 68×24 px, \`object-fit: contain\`.
- \`<nav aria-label="Main navigation">\`: flex, gap 28px, font-size 14px, font-weight 600, font-family \`Inter, Helvetica, Arial, sans-serif\` (the only place Inter is used). Each link has padding \`12px 0\`. On hover the link gets \`text-decoration: underline; text-underline-offset: 4px\`. The links, in order:
  1. \`Home\` → \`./\`
  2. \`Nike Orbit\` → \`https://nike-makknzjs.myshopify.com/pages/nike-orbit\` (\`target="_blank" rel="noopener noreferrer"\`)
  3. \`Hand Rail Pro\` → \`https://nike-makknzjs.myshopify.com/pages/scene-rail\` (\`target="_blank" rel="noopener noreferrer"\`)
  4. \`Runway\` → \`./\` with \`aria-current="page"\`
- Bag button \`<button id="open-bag" aria-label="Open styling bag">\`: flex, centred, gap 5px, no background or border, min 44×44, pointer cursor. It contains:
  - An outline shopping-bag SVG, 22×24, viewBox \`0 0 24 26\`, no fill, \`stroke="currentColor"\`, stroke-width 1.3, path \`M4 8h16l1 16H3L4 8zM8 8V6a4 4 0 0 1 8 0v2\`.
  - \`<span data-cart-count>0</span>\` at 10px.

### 1.2 The section element and its attributes

The \`<runway-section>\` has \`id="Runway-template--28035983671601__the_runway_wdM8BG"\` and classes \`rw rw--add-icon rw--popup rw--list has-dividers has-border\`. Its data attributes, which the script reads:

| attribute | value | meaning |
|---|---|---|
| \`data-feel\` | \`balanced\` | spring stiffness 95, follow lag 0.04 s per place in line |
| \`data-blur\` | \`true\` | depth blur on queue bodies |
| \`data-mblur\` | \`true\` | motion blur (line mode only, desktop; unused in ring) |
| \`data-style\` | \`ring\` | desktop layout = 3D ring |
| \`data-mstyle\` | \`classic\` | phone layout = classic diagonal line |
| \`data-fit\` | \`true\` | desktop frame = viewport minus header height |
| \`data-height-mode\` | \`original\` | desktop height rule |
| \`data-height-vh\` | \`100\` | (unused in original mode) |
| \`data-mheight-mode\` | \`custom\` | phone height = custom percentage |
| \`data-mheight-vh\` | \`109\` | phone frame = 109% of the viewport height |
| \`data-reflect\` | \`false\` | no floor reflection |
| \`data-autoplay\` | \`true\` | autoplay on |
| \`data-speed\` | \`5000\` | 5 s per look |
| \`data-after-add\` | \`stay\` | stay on page after adding |
| \`data-bundle-code\` | \`""\` | no discount code |
| \`data-msg-choose\` | \`Pick a size for: [items]\` | message when sizes are missing |
| \`data-msg-error\` | \`Couldn’t add to bag. Please try again.\` | error copy (curly apostrophe) |
| \`data-msg-soldout\` | \`Sold out\` | sold-out label |

Its inline style sets the design tokens listed in section 4.

---

## 2. Assets

All images are referenced by absolute URL on the user's deployment, \`https://reel-ref-try-the-look.vercel.app/assets/…\`. Do not re-host them and do not use relative \`assets/\` paths. Model and product images are transparent-background WebP cut-outs (they have an alpha channel), and they sit directly on the white stage and panel.

### 2.1 Logo

| URL | shows | where |
|---|---|---|
| https://reel-ref-try-the-look.vercel.app/assets/nike-logo.svg | Black Nike swoosh, viewBox \`135.5 361.38 1000 356.39\` (no fill set, so it renders black) | Header brand, 68×24 desktop / 48×17 phone, \`object-fit: contain\` |

### 2.2 Model cut-outs (runway figures)

Each look uses one 640-wide image as \`src\` and its 1080-wide original in \`srcset\`. Every model \`<img>\` has \`srcset="<640 url> 640w, <1080 url> 1080w"\`, \`sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px"\`, \`loading="eager"\`, \`decoding="async"\`, \`width="1100" height="1956"\`, \`draggable="false"\`, the attribute \`data-model-image\`, and \`alt\` = the look name. Clones made by the script get \`loading="lazy"\`.

| Look # (index) | 640 px src (640×1138) | 1080 px srcset (1080×1920) | shows |
|---|---|---|---|
| 1 (0) "The City Edit" | https://reel-ref-try-the-look.vercel.app/assets/model-1-640.webp | https://reel-ref-try-the-look.vercel.app/assets/original-look-1.webp | Young man with curly dark hair, arms crossed, charcoal-grey crew knit, wide light-blue denim, grey sneakers |
| 2 (1) "Gallery Opening" | https://reel-ref-try-the-look.vercel.app/assets/model-5-640.webp | https://reel-ref-try-the-look.vercel.app/assets/original-look-5.webp | Man with braids, white oversized tee, very wide washed vintage denim, white sneakers |
| 3 (2) "Gallery Opening" | https://reel-ref-try-the-look.vercel.app/assets/model-4-640.webp | https://reel-ref-try-the-look.vercel.app/assets/original-look-4.webp | Man in olive-green chunky knit, brown wide trousers, tan shoes |
| 4 (3) "Studio Day" | https://reel-ref-try-the-look.vercel.app/assets/model-6-640.webp | https://reel-ref-try-the-look.vercel.app/assets/original-look-6.webp | Man in sunglasses, black tee, chain necklace, pale wide jeans, white sneakers |
| 5 (4) "Studio Day" | https://reel-ref-try-the-look.vercel.app/assets/model-3-640.webp | https://reel-ref-try-the-look.vercel.app/assets/original-look-3.webp | Man in burgundy/rust knit over white tee, grey wide jeans, black shoes |
| 6 (5) "Studio Day" | https://reel-ref-try-the-look.vercel.app/assets/model-2-640.webp | https://reel-ref-try-the-look.vercel.app/assets/original-look-2.webp | Man in light-grey crew sweatshirt, light washed wide denim, white sneakers |

Note the non-sequential file mapping: look 2 uses model-5, look 3 uses model-4, look 4 uses model-6, look 5 uses model-3 and look 6 uses model-2. Each model image appears three times in the DOM:
- in the queue body (\`.rw__model\`) for the look,
- in the clone of that body (the script clones bodies 0–5 into bodies 6–11),
- in the matching hero (\`.rw__hero\`).

The hero's \`data-probe\` attribute holds the same 640 URL, which the script uses for feet detection (section 8.6). In the popup the clone's \`sizes\` is rewritten to \`round(h × 0.5625)px\`.

Model images start at \`opacity:0\`. When \`image.decode()\` resolves (or on load, if decode throws but \`naturalWidth\` exists), they get class \`is-decoded\`, which sets \`opacity:1\`. There is no transition: the image appears in one step.

### 2.3 Product images (panel thumbnails, size-sheet thumbnails, bag rows)

| URL | natural size | shows | used for product |
|---|---|---|---|
| https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit-copy.webp | 400×400 | Low-top sneaker, light grey/cream with dark-brown swoosh and small pink accents, side view | "Air Jordan 12 Retro" |
| https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit.webp | 400×400 | Air Jordan 3 style: white leather, black collar, grey elephant print, red accents | "Tatum 5 Orbit" |
| https://reel-ref-try-the-look.vercel.app/assets/source-air-jordan-12-retro-copy.webp | 400×400 | Black low-top leather sneaker with white midsole | "Luka 5" |
| https://reel-ref-try-the-look.vercel.app/assets/source-tshirt.webp | 400×563 | Black jersey tee on a hanger, pink rib collar, white gothic "Reign" print with a star | "Tshirt" |
| https://reel-ref-try-the-look.vercel.app/assets/source-sweatshirt.webp | 400×581 | Beige crew-neck sweatshirt on a hanger, small chest print | "Sweatshirt" |
| https://reel-ref-try-the-look.vercel.app/assets/source-sweatshirt-plus.webp | 393×600 (HTML says 400×610) | Bottle-green hoodie, cream varsity "VERDO ORIGINAL" lettering | "Sweatshirt Plus" |
| https://reel-ref-try-the-look.vercel.app/assets/source-hoodie.webp | 400×555 | Heather-grey hoodie with black "THANK GOD I'M AN ATHEIST" print | "Hoodie" |
| https://reel-ref-try-the-look.vercel.app/assets/source-hoodie-black.webp | 400×536 | Black hoodie with a grey star/snowflake graphic | "Hoodie Black" |

In the panel these are \`<img loading="lazy" decoding="async" alt="">\` with \`width=400\` and \`height\` = the natural height from the table. Shoes are 400. The others are tee 563, sweatshirt 581, sweatshirt plus 610, hoodie 555, hoodie black 536. In the mobile size sheet they are \`width=160\` with heights scaled the same way: shoes 160, tee 225, sweatshirt 232, sweatshirt plus 244, hoodie 222, hoodie black 214.

### 2.4 Data and other files

- Product catalog JSON for the bag: https://reel-ref-try-the-look.vercel.app/native-catalog.json (described in section 6.3). In the standalone version, inline its contents as a JS object, with every \`image\` rewritten to the absolute asset URL above, rather than fetching a relative \`native-catalog.json\`.
- Font: https://reel-ref-try-the-look.vercel.app/assets/inter-600.woff2 (section 3).
- The original registers a service worker \`./sw.js\` (https://reel-ref-try-the-look.vercel.app/sw.js) with errors swallowed. Leave it out in the standalone.
- Complete list of asset URLs used (22): inter-600.woff2, model-1…6-640.webp, original-look-1…6.webp, nike-logo.svg, and source-air-jordan-12-retro-copy, source-hoodie-black, source-hoodie, source-sweatshirt-plus, source-sweatshirt, source-tatum-5-orbit-copy, source-tatum-5-orbit and source-tshirt (all .webp). Every one sits under \`https://reel-ref-try-the-look.vercel.app/assets/\`.

---

## 3. Fonts

- **Inter 600 (header nav only).** Declare \`@font-face { font-family: Inter; src: url(<woff2>) format('woff2'); font-weight: 600; font-style: normal; font-display: swap; }\`. In the standalone file, embed the woff2 as a base64 data URI (\`data:font/woff2;base64,…\`). The original file is https://reel-ref-try-the-look.vercel.app/assets/inter-600.woff2 (39,620 bytes). Apply it only to \`.site-header nav\` (\`font-family: Inter, Helvetica, Arial, sans-serif\`), at 14px / 600 on desktop and 11px on phones.
- **Everything else** uses the system stack \`Helvetica, Arial, sans-serif\`, at weight 400 by default. The heading family \`--rw-hf\` resolves to the same stack at weight \`--rw-hw: 400\`. Product names, buttons and the bundle title use weight 500. Pin numbers, thumbnail number badges and the "New" tag use 600. Nothing loads from Google Fonts.
- The section uses \`-webkit-font-smoothing: antialiased\`. Tick labels, the popup kicker and counts use \`font-variant-numeric: tabular-nums\`.

---

## 4. Tokens

### 4.1 Inline tokens on the section (exact values)

| token | value |
|---|---|
| \`--rw-c-stage\` | \`#ffffff\` (stage background) |
| \`--rw-c-panel\` | \`#ffffff\` (panel background) |
| \`--rw-c-text\` | \`#151413\` |
| \`--rw-c-muted\` | \`#66625c\` |
| \`--rw-c-accent\` | \`#0e0e0e\` |
| \`--rw-c-on-accent\` | \`#ffffff\` |
| \`--rw-c-line\` | \`#c8c8c8\` |
| \`--rw-card\` | \`#DFDFDF\` (card mode only, unused in list mode) |
| \`--rw-hf\` | \`var(--font-heading--family, inherit)\` |
| \`--rw-hw\` | \`400\` |
| \`--rw-h-d\` / \`--rw-h-m\` | \`46px\` / \`24px\` (title) |
| \`--rw-sub-d\` / \`--rw-sub-m\` | \`12px\` / \`12px\` |
| \`--rw-eyebrow-d\` / \`-m\` | \`11px\` / \`10px\` (no eyebrow element in this export) |
| \`--rw-label-d\` / \`-m\` | \`10px\` / \`9px\` |
| \`--rw-chip-d\` / \`-m\` | \`17px\` / \`18px\` (popup look name) |
| \`--rw-ph-d\` / \`-m\` | \`18px\` / \`16px\` (panel heading) |
| \`--rw-pt-size-d\` / \`-m\` | \`13px\` / \`12px\` (product title) |
| \`--rw-price-d\` / \`-m\` | \`12px\` / \`12px\` |
| \`--rw-opt-d\` / \`-m\` | \`11px\` / \`11px\` |
| \`--rw-total-d\` / \`-m\` | \`16px\` / \`16px\` |
| \`--rw-thumb-d\` / \`-m\` | \`92px\` / \`62px\` |
| \`--rw-tag-top\` / \`--rw-tag-left\` | \`18px\` / \`0px\` |
| \`--rw-thumb-radius\` | \`0px\` |
| \`--rw-morph\` | \`900ms\` |
| \`--rw-bar-r\` | \`20px\` (mobile docked panel radius) |
| \`--rw-panel-w\` | \`380px\` |
| \`--rw-panel-pad-d\` | \`32px\` |
| \`--rw-radius\` | \`0px\` |
| \`--rw-max\` | \`none\` |
| \`--rw-speed\` | \`5s\` |
| \`--rw-ax\` | \`40%\` (rewritten by the script to the hero x in %) |
| \`--rw-btn-radius\` | \`0px\` |
| \`--rw-pill-radius\` | \`30px\` |
| \`--rw-add-radius\` | \`20px\` |

### 4.2 Derived tokens (on \`runway-section\`)

- Desktop sizes: \`--rw-h\`, \`--rw-sub\`, \`--rw-label\`, \`--rw-chip\`, \`--rw-ph\`, \`--rw-pt-size\`, \`--rw-price\`, \`--rw-opt\`, \`--rw-total\` and \`--rw-thumb\` take their \`-d\` values. \`--rw-panel-pad\` = 32px. \`--rw-model-h\` defaults to 560px and is overwritten by the script.
- Colours: \`--rw-stage\` = #ffffff, \`--rw-panel\` = #ffffff, \`--rw-text\` = \`--rw-head\` = #151413, \`--rw-muted\` = #66625c, \`--rw-accent\` = #0e0e0e, \`--rw-on-accent\` = #ffffff, \`--rw-line\` = #c8c8c8.
- Buttons: \`--rw-btn-bg\` = \`--color-primary-button-background\` = #151413, \`--rw-btn-fg\` = #fff, \`--rw-btn-radius\` = \`--style-border-radius-buttons-primary\` = 0px.
- Easings:
  - \`--rw-ease: cubic-bezier(.16,1,.3,1)\`: long, silky deceleration, used almost everywhere.
  - \`--rw-ease-silk: cubic-bezier(.65,0,.35,1)\`: symmetric, for the light sweep.
  - \`--rw-ease-spring: cubic-bezier(.34,1.56,.64,1)\`: overshoot, for pin pop-ins and pills.
  - \`--rw-ease-sheet: cubic-bezier(.32,.72,0,1)\`: bottom-sheet slide.
- \`--rw-pin-base: .15s\` (\`.6s\` only in morph modes).
- The section is \`display:block; position:relative\`, with colour \`--rw-text\`, background \`--rw-panel\` and the body font family and weight.

---

## 5. Layout

### 5.1 Frame and grid (desktop ≥1100px)

- \`.rw__sticky\` has height \`var(--rw-frame-h, 100svh)\` and is a flex column. The script sets \`--rw-frame-h\` (section 8.1). On desktop this is \`max(380, innerHeight − 88)\`, so the header plus the section fill exactly one screen.
- \`.rw__grid\` is a grid with \`grid-template-columns: minmax(0,1fr) 380px\` and \`grid-template-rows: minmax(0,1fr)\`, full width, \`max-width: none\`, centred.
- **Left column \`.rw__left\`**: relative, flex column, background white (stage), \`overflow:hidden\`. It contains \`.rw__head\`, \`.rw__stage\`, \`.rw__controls\` and the popup \`.rw__lb\`.
- **Right column \`.rw__panel.has-rule\`**: background white, \`border-left: 1px solid #c8c8c8\`. \`.rw__panel-inner\` is \`position:absolute; inset:0\`, a flex column.

### 5.2 Head

- \`.rw__head\` is flex, \`justify-content: space-between\`, \`align-items: flex-end\`, gap 24px, padding \`44px 56px 0\`, z-index 5.
- \`.rw__intro\` is a flex column, gap 12px, max-width 640px. It contains:
  - \`<h2 class="rw__title">Try the Look.</h2>\`: margin 0, heading family, weight 400, 46px, line-height 1, letter-spacing −0.02em, colour #151413.
  - \`<p class="rw__sub">Six looks, styled head to toe. Tap a pin to see the piece.</p>\`: 12px, line-height 1.55, colour #66625c, max-width 46ch.
- Next to the intro is the visually hidden live region \`<span class="rw__sr" aria-live="polite" aria-atomic="true" data-rw-live>\`. It announces e.g. "Look 2: Gallery Opening" on each change.
- \`.rw__sr\` is the standard screen-reader-only style: absolute, 1×1, \`clip: rect(0,0,0,0)\`, nowrap.

### 5.3 Stage

- \`.rw__stage[data-rw-stage]\` has \`tabindex="0" role="region" aria-roledescription="carousel"\` and \`aria-label="Try the Look. — use arrow keys or swipe to change look"\`. It is relative, \`flex: 1 1 auto\`, \`min-height: 0\`, \`touch-action: pan-y\`, \`user-select: none\`, \`cursor: grab\` (\`grabbing\` while dragging), no outline, \`overflow: hidden\`, z-index 0. \`:focus-visible\` gives \`box-shadow: inset 0 0 0 2px #0e0e0e\`.
- Children, in order:
  1. \`.rw__actors[data-rw-actors]\` (absolute, inset 0) with the six \`.rw__model\` queue bodies. The script appends six clones to it.
  2. \`.rw__heroes[data-rw-heroes]\` (absolute, inset 0, \`pointer-events:none\`, z-index 1500) with the six \`.rw__hero\` elements.
  3. \`<span class="rw__sweep">\` (absolute, inset 0, z-index 1550, \`mix-blend-mode: soft-light\`, no pointer events).
  4. The custom cursor \`<span class="rw__cursor" data-rw-cursor>\`, which contains \`<span class="rw__cursor-in">\` holding \`<span class="rw__cursor-label rw__cursor-drag">Drag</span><span class="rw__cursor-label rw__cursor-view">View</span>\`.
  5. \`<span class="rw__walk"><span class="rw__walk-line"></span></span>\` (phone-only progress line).
- **Queue body** \`.rw__model[data-rw-model][data-index=i][aria-hidden=true]\` is absolute at left 0, bottom 0, with \`transform-origin: 50% 100%\`, \`will-change: transform, opacity\` and initial opacity 0. Inside it:
  - \`<span class="rw__shadow">\`.
  - \`.rw__figure\` with style \`--rw-ar: 0.5625\`: relative, height \`var(--rw-model-h)\`, \`aspect-ratio: var(--rw-ar)\` (9:16).
  - Inside the figure, \`.rw__art\` (absolute, inset 0, \`transform: translateY(calc(var(--rw-foot,0) * 100%))\`) holds the \`<img>\` and a \`<button class="rw__hit" data-rw-go="i" aria-label="Look N: Name" tabindex="-1">\`.
  - The image is absolute, inset 0, 100%×100%, \`object-fit: contain\`, \`object-position: 50% 100%\`, no pointer events, not draggable.
  - \`.rw__hit\` is absolute, inset 0, z-index 1, transparent, no border, radius 24px, pointer cursor. On \`:focus-visible\` it gets a 2px accent outline at 6px offset.
- **Contact shadow** \`.rw__shadow\`: absolute, left 58%, bottom 0, width 150%, height 9% (min 14px, max 46px), \`transform: translate(-50%, 50%)\`, \`filter: blur(2px)\`. Background \`radial-gradient(closest-side, rgb(20 16 12/.30), rgb(20 16 12/.14) 45%, rgb(20 16 12/.04) 75%, rgb(20 16 12/0))\`.
- **Hero** \`.rw__hero[data-rw-hero][data-index=i]\` carries \`data-name\`, \`data-label="Look N: Name"\` and \`data-probe=<640 URL>\`. The first hero has class \`is-on\`. It is absolute at \`left: var(--rw-hx, 72%)\` and \`bottom: var(--rw-hy, 30px)\`, with \`transform: translateX(-50%) scale(var(--rw-fs,1))\` and origin \`50% 100%\`. It contains \`.rw__morph\`, which holds a shadow and a figure. The figure's art holds the image, then:
  - \`<button class="rw__zoom" data-rw-zoom aria-label="View look: Name" tabindex="-1">\`: absolute, inset 0, z-index 1, transparent, radius 24px, \`cursor: zoom-in\`.
  - \`.rw__pins\` with three pin buttons (data in section 6.2).
- **Pin** \`<button class="rw__pin" data-rw-pin="n" data-tip="Product" style="left:X%; top:Y%; --pi:n" aria-label="n: Product" tabindex="-1">\` contains \`<span class="rw__pin-dot">n</span>\`.
  - Hit area is 44×44, centred on the point with \`margin: -22px 0 0 -22px\`, transparent, grid centred.
  - The dot is 24×24, circular, background \`rgb(255 255 255/.86)\` with \`backdrop-filter: blur(6px)\`, text #151413, 11px, weight 600, line-height 1, shadow \`0 4px 14px -4px rgb(0 0 0/.35)\`.
  - Pin styling and animation are in section 9.4.
  - Because the section has class \`rw--popup\`, the pins inside the runway heroes are \`display:none !important\`. Pins only appear in the "View look" popup.

### 5.4 Controls row

- \`.rw__controls\` is flex, centred vertically, gap 20px, padding \`6px 44px 30px\`, z-index 5. Left to right:
  1. **Prev** \`<button class="rw__icon" data-rw-prev aria-label="Previous look">\` with a 26×14 arrow SVG (stroke currentColor, width 1.3, round caps and joins, path \`M25 7H1M7 1L1 7l6 6\`).
  2. **Ticks** \`.rw__ticks\`: flex 1, gap 6px, min-width 0. It holds six \`<button class="rw__tick" data-rw-tick="i" aria-current="true|false" aria-label="Look N: Name">\`. Each contains \`<span class="rw__tick-bar">\` and \`<span class="rw__tick-label">0N<span class="rw__tick-name">&nbsp;&nbsp;Name</span></span>\`. The labels are \`01  The City Edit\`, \`02  Gallery Opening\`, \`03  Gallery Opening\`, \`04  Studio Day\`, \`05  Studio Day\`, \`06  Studio Day\`, with two non-breaking spaces before the name.
  3. **Autoplay** \`<button class="rw__icon rw__auto" data-rw-auto aria-pressed="false" aria-label="Autoplay">\` with a play SVG (14×14, viewBox 0 0 24 24, fill currentColor, path \`M7 4.5v15l12.5-7.5z\`) and a pause SVG (path \`M6.5 4.5h3.5v15H6.5zM14 4.5h3.5v15H14z\`). The pause icon shows while \`is-playing\`; otherwise the play icon shows.
  4. **Next** \`<button class="rw__icon" data-rw-next aria-label="Next look">\` with arrow path \`M1 7h24M19 1l6 6-6 6\`.
- \`.rw__icon\` is 44×44, grid centred, no border or background, colour #151413, \`position: relative\`.
  - \`::before\` is a ring: inset 2px, circular, 1px currentColor border, opacity 0, \`scale(.55)\`, transitioning transform \`.7s var(--rw-ease)\` and opacity \`.4s\`. On hover it goes to opacity .22 and \`scale(1)\`.
  - On hover the SVG of prev moves \`translateX(-4px)\` and the SVG of next moves \`translateX(4px)\`. On \`:active\` the SVG scales to .88. SVG transitions are \`.5s cubic-bezier(.2,1.6,.4,1)\`.
  - Focus-visible: 2px accent outline, offset 2px, radius 4px.
- **Tick**: \`flex: 0 1 44px\`, min-width 14px, height 44px, flex column centred, gap 9px, colour #66625c, left aligned. It transitions \`flex-basis .8s cubic-bezier(.2,1.25,.3,1)\` and \`color .3s\`.
  - The current tick (\`aria-current="true"\`) is \`flex: 0 0 190px\` in #151413.
  - On hover the colour becomes #151413 and the bar gets \`scaleY(1.5)\` (\`.5s var(--rw-ease)\`).
  - **Bar**: 2px tall, full width, overflow hidden, background \`color-mix(in srgb, #151413 14%, transparent)\`. Its \`::after\` fill is #151413 at \`scaleX(0)\` with origin left, transitioning transform \`1s var(--rw-ease)\`, opacity \`.4s\` and background \`.4s\`.
  - Past ticks (\`.is-past\`): fill \`scaleX(1)\` at opacity .35. The current tick: fill \`scaleX(1)\` in the accent colour at opacity 1 (overridden by autoplay, section 8.5).
  - **Label**: 10px, letter-spacing .12em, nowrap, ellipsis, tabular numbers. \`.rw__tick-name\` is hidden except on the current tick. There it shows inline and animates \`rw-name-in 1.1s var(--rw-ease) .1s backwards\`, which goes from opacity 0 and letter-spacing .34em to normal.

### 5.5 Panel ("In this look")

- **Head** \`.rw__panel-head\`: flex, space-between, baseline, gap 12px, padding \`44px 32px 18px\`. It contains \`<h3 class="rw__panel-title">In this look</h3>\` and \`<span class="rw__label" data-rw-pieces>\`.
  - The title is heading family, 400, 18px, line-height 1.1.
  - The script fills the label from the active look's \`<template data-rw-pieces-text>3 pieces</template>\`, so it shows "3 pieces". \`.rw__label\` is 10px, letter-spacing .16em, uppercase, #66625c, nowrap. On each change it replays \`rw-fade .8s var(--rw-ease)\` (opacity 0, translateY 6px → normal).
- **Look panels**: six \`<div class="rw__look-panel" data-rw-panel="i">\`. Only the active one is visible; the others have \`hidden\`. The first starts with class \`is-in\`. Each is a flex column, \`flex: 1 1 auto\`, \`min-height: 0\`, and contains:
  1. \`.rw__mhead\`, the phone-only header: \`<span class="rw__mhead-title">Look name</span><span class="rw__label">3 pieces</span>\`. It is hidden on desktop.
  2. \`<ul class="rw__items" role="list">\`: no list style, padding \`6px 32px 20px\`, flex column, \`overflow-y: auto\`, \`flex: 1 1 auto\`, \`min-height: 0\`, \`overscroll-behavior: contain\`, thin scrollbar.
  3. \`.rw__bundle.has-rule\`, the bundle footer (section 10.4).
  4. \`<template data-rw-pieces-text>3 pieces</template>\`.
- **Product row** \`<li class="rw__item" data-rw-card="n" style="--i:n" data-title="Product">\`:
  - It is relative, a grid with columns \`var(--rw-thumb) minmax(0,1fr) 44px\` (92px | text | 44px), column-gap 18px, centred, padding \`18px 0\`.
  - List mode with dividers: \`border-top: 1px solid #c8c8c8\`; the last row also gets \`border-bottom\`.
  - \`::after\` is a 1px accent underline at the bottom (bottom −1px, left/right 0) at \`scaleX(0)\` with origin left, transitioning \`.9s var(--rw-ease)\`. It reaches \`scaleX(1)\` on \`.is-hot\` and on hover (hover-capable devices).
  - **Children**, in order:
    - Optional tag \`<span class="rw__tag"><span class="rw__tag-text">New</span></span>\`.
    - \`<a class="rw__media" href=<product url> target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">\` containing the thumbnail \`<img>\` and \`<span class="rw__num">n</span>\`.
    - \`.rw__info\`, a flex column with gap 5px:
      - \`<span class="rw__type">\`: the vendor line, 10px, .14em, uppercase, muted, ellipsis.
      - \`<a class="rw__name" href=… target="_blank" rel="noopener noreferrer">\`: 13px, weight 500, line-height 1.3, \`align-self: flex-start\`. It has an animated underline: \`background: linear-gradient(currentColor,currentColor) 0 100% / 0 1px no-repeat\`, which grows to \`100% 1px\` on hover over \`.7s var(--rw-ease)\`.
      - \`<span class="rw__price"><span>$149.00</span></span>\`: 12px, flex, gap 8px.
    - The add button.
    - The picker.
  - **Media**: block, \`aspect-ratio: 4/5\`, radius 0, overflow hidden, background \`color-mix(in srgb, #151413 5%, #fff)\`. The image fills it with \`object-fit: cover\` and \`transition: transform 1.4s var(--rw-ease)\`. On row hover the image scales to 1.07 (none on \`hover:none\` devices).
  - **Number badge** \`.rw__num\`: absolute, top 6px, right 6px, 20×20, circular, \`rgb(255 255 255/.9)\`, #151413, 10px, weight 600. Background and colour transition \`.3s\`; transform transitions \`.45s cubic-bezier(.2,1.6,.4,1)\`. When the row is hot or hovered it turns accent (#0e0e0e) with white text and \`scale(1.12)\`.
  - **Tag** \`.rw__tag\`:
    - Absolute at \`top: calc(18px − 7px) = 11px\` and \`left: calc(0px + 8px) = 8px\`, z-index 2, flex column, \`transform-origin: 10px 0\`, no pointer events.
    - \`::before\` is a 1px × 11px string line with \`margin-left: 10px\`, coloured \`color-mix(#151413 50%, transparent)\`.
    - The text sits on a #151413 background with white (panel) text: 9px, weight 600, .14em, uppercase, padding \`4px 6px\`, radius 2px.
    - On row hover it swings with \`rw-swing 1.4s cubic-bezier(.3,.7,.4,1)\`, rotating −16° → 11° → −7° → 4° → −2° → 0 at 0/25/45/65/82/100%.
  - **Add button** \`<button class="rw__add" data-rw-add aria-expanded="false" aria-controls="Picker-…" aria-label="Add to bag: Product" data-added-label="Added to bag: Product">\`:
    - 44×44, grid, no border or background, \`align-self: end\`. It holds three stacked SVGs (\`grid-area: 1/1\`):
      - plus: 20×20, stroke 1.3, path \`M12 4v16M4 12h16\`.
      - check: 20×20, stroke 1.5, path \`M4.5 12.5l5 5L19.5 7\`.
      - spinner: 18×18, stroke 1.5, path \`M12 3a9 9 0 1 1-9 9\`.
    - Check and spinner start at opacity 0. The SVGs transition transform \`.55s cubic-bezier(.2,1.6,.4,1)\` and opacity \`.2s\`.
    - \`::before\` is a hover ring: inset 4px, radius \`var(--rw-add-radius)\` = 20px, 1px currentColor border, opacity 0 at \`scale(.55)\`, going to opacity .22 at \`scale(1)\` (\`.7s var(--rw-ease)\`).
    - States are in section 10.1.

---

## 6. Data

### 6.1 Looks

| # | index | look name | model image | pieces (row order) | pieces label | bundle |
|---|---|---|---|---|---|---|
| 01 | 0 | The City Edit | model-1 / original-look-1 | Air Jordan 12 Retro · Tshirt · Sweatshirt | 3 pieces | ~~$547.00~~ **$492.30** |
| 02 | 1 | Gallery Opening | model-5 / original-look-5 | Tatum 5 Orbit · Hoodie Black (tag "New") · Tshirt | 3 pieces | ~~$547.00~~ **$492.30** |
| 03 | 2 | Gallery Opening | model-4 / original-look-4 | Sweatshirt Plus · Tatum 5 Orbit (tag "New") · Tshirt | 3 pieces | ~~$547.00~~ **$492.30** |
| 04 | 3 | Studio Day | model-6 / original-look-6 | Hoodie Black · Air Jordan 12 Retro · Tshirt | 3 pieces | ~~$547.00~~ **$492.30** |
| 05 | 4 | Studio Day | model-3 / original-look-3 | Sweatshirt · Tatum 5 Orbit · Tshirt | 3 pieces | ~~$547.00~~ **$492.30** |
| 06 | 5 | Studio Day | model-2 / original-look-2 | Hoodie · Luka 5 · Tshirt | 3 pieces | ~~$547.00~~ **$492.30** |

Catalog look descriptions (in the JSON, not displayed):
1. "A charcoal knit and easy denim."
2. "A clean white tee and relaxed denim."
3. "Olive knitwear. A grounded palette."
4. "Black, white and laid-back denim."
5. "Burgundy layers. A tailored perspective."
6. "A grey crew and your favourite denim."

The catalog \`source\` is \`https://nike-makknzjs.myshopify.com/pages/runway\`.

### 6.2 Pins per look (hero/popup, \`left\` / \`top\` as % of the figure box)

| look | pin 1 | pin 2 | pin 3 |
|---|---|---|---|
| 1 The City Edit | "Air Jordan 12 Retro" 47% / 27% | "Tshirt" 48% / 58% | "Sweatshirt" 45% / 96% |
| 2 Gallery Opening | "Tatum 5 Orbit" 50% / 28% | "Hoodie Black" 48% / 58% | "Tshirt" 45% / 88% |
| 3 Gallery Opening | "Sweatshirt Plus" 50% / 28% | "Tatum 5 Orbit" 48% / 58% | "Tshirt" 45% / 88% |
| 4 Studio Day | "Hoodie Black" 50% / 28% | "Air Jordan 12 Retro" 48% / 58% | "Tshirt" 45% / 88% |
| 5 Studio Day | "Sweatshirt" 50% / 28% | "Tatum 5 Orbit" 48% / 58% | "Tshirt" 45% / 88% |
| 6 Studio Day | "Hoodie" 50% / 28% | "Luka 5" 48% / 58% | "Tshirt" 45% / 88% |

Each pin's \`data-tip\` is the product name (the tooltip text), \`aria-label\` is "n: Name", and \`--pi\` = n (used for stagger). Pin n is linked to panel row \`data-rw-card="n"\` of the same look.

### 6.3 Products (8 unique; the same product can appear in several looks)

| catalog id | displayed name | vendor line (\`.rw__type\`) | price | option legend | values (in this order; first is pre-checked) | link |
|---|---|---|---|---|---|---|
| tatum-5-orbit-copy | Air Jordan 12 Retro | \`Nikey \\| Password: 1\` | $149.00 | Shoe size | 40, 41, 42, 43, 44, 45, 46 | https://nike-makknzjs.myshopify.com/products/tatum-5-orbit-copy |
| tshirt | Tshirt | \`Nike\` | $199.00 | Size | S, L, M, XL | https://nike-makknzjs.myshopify.com/products/tshirt |
| sweatshirt | Sweatshirt | \`Nike\` | $199.00 | Size | S, L, M, XL | https://nike-makknzjs.myshopify.com/products/sweatshirt |
| tatum-5-orbit | Tatum 5 Orbit | \`Nikey \\| Password: 1\` | $149.00 | Shoe size | 40–46 | https://nike-makknzjs.myshopify.com/products/tatum-5-orbit |
| hoodie-black | Hoodie Black | \`Nike\` | $199.00 | Size | S, L, M, XL | https://nike-makknzjs.myshopify.com/products/hoodie-black |
| sweatshirt-plus | Sweatshirt Plus | \`Nike\` | $199.00 | Size | S, L, M, XL | https://nike-makknzjs.myshopify.com/products/sweatshirt-plus |
| hoodie | Hoodie | \`Nike\` | $199.00 | Size | S, L, M, XL | https://nike-makknzjs.myshopify.com/products/hoodie |
| air-jordan-12-retro-copy | Luka 5 | \`Nikey \\| Password: 1\` | $149.00 | Shoe size | 40–46 | https://nike-makknzjs.myshopify.com/products/air-jordan-12-retro-copy |

The vendor line is literally \`Nikey | Password: 1\` for the three shoes. Keep it verbatim. Apparel sizes are in the store's order S, L, M, XL, not S, M, L, XL. The catalog's \`type\` is "From the original lookbook" for every item (not displayed).

**Variant IDs.** Each \`.rw__picker\` holds a \`<script type="application/json" data-rw-variants>\` array of \`{id, a:true, o:[value]}\`. All variants are available. The IDs are listed in option order.

| product | variant ids |
|---|---|
| Air Jordan 12 Retro | 40: 57015167025457 · 41: 57015167058225 · 42: 57015167090993 · 43: 57015167123761 · 44: 57015167156529 · 45: 57015167189297 · 46: 57015167222065 |
| Tatum 5 Orbit | 40: 57015166730545 · 41: 57015166763313 · 42: 57015166796081 · 43: 57015166828849 · 44: 57015166861617 · 45: 57015166894385 · 46: 57015166927153 |
| Luka 5 | 40: 57015176364337 · 41: 57015176397105 · 42: 57015176429873 · 43: 57015176462641 · 44: 57015176495409 · 45: 57015176528177 · 46: 57015176560945 |
| Tshirt | S: 56835911582001 · L: 56835911614769 · M: 56835911647537 · XL: 56835911680305 |
| Sweatshirt | S: 56835806396721 · L: 56835806429489 · M: 56835806462257 · XL: 56835806495025 |
| Sweatshirt Plus | S: 56836143743281 · L: 56836143776049 · M: 56836143808817 · XL: 56836143841585 |
| Hoodie | S: 56836002185521 · L: 56836002218289 · M: 56836002251057 · XL: 56836002283825 |
| Hoodie Black | S: 56836251681073 · L: 56836251713841 · M: 56836251746609 · XL: 56836251779377 |

**Element ids.**
- Picker ids follow \`Picker-template--28035983671601__the_runway_wdM8BG-look_<key>-<n>\`.
- Radio names follow \`Opt-template--28035983671601__the_runway_wdM8BG-look_<key>-<n>-1\`.
- Look keys in order: \`bndthK\`, \`XckgG6\`, \`rLfAhC\`, \`FKg67q\`, \`8KREEE\`, \`N3bfm9\`.
- Radios carry \`data-rw-option="0"\`.

**Catalog JSON shape** (native-catalog.json): \`{ source, looks: [{name, description, image, products:[ids]}], items: [{id, name, type, price (number), image, sizes, variants:[{id,a,o}], url}] }\`. Items are listed in the order of the product table above.

### 6.4 Bundle maths

- Every look holds one shoe ($149) and two apparel pieces ($199 each): 149 + 199 + 199 = **$547.00**.
- The bundle note reads "Bundle all 3 and save 10%", so the bundle price is 547 × 0.9 = **$492.30**.
- These values are static in the markup, identical for all six looks:
  - \`<s>$547.00</s>\` and \`<strong>$492.30</strong>\`.
  - The phone CTA reads \`Add full look — $492.30\`, with an em dash.
- The discount is display-only. \`data-bundle-code\` is empty, and the bag sums each piece at its full catalog price.

---

## 7. Carousel math (desktop "ring", phone "classic")

### 7.1 Bodies and state

- n = 6 looks. Body count N = n × ceil(8 / n) = **12**. Bodies 0–5 are the originals; bodies 6–11 are deep clones of bodies 0–5, marked \`data-rw-clone\` with their images set to lazy loading. Body a shows look \`a mod 6\`.
- State values:
  - \`index\`: active look 0–5.
  - \`target\`: continuous position the ring is heading to; it can grow past 5 or go negative.
  - \`cur\`: current rendered position.
  - \`vel\`: velocity.
- Feel \`balanced\`: K = 95, C = 2√K ≈ 19.49 (critically damped, no overshoot), lag = 0.04 s.
- Entrance offset: \`start\` = 1.15, or 0 under reduced motion. At start \`cur\` = −1.15 while \`target\` = 0, so on first view the ring turns 1.15 steps (34.5°) into place. In classic mode every body starts 1.15 places further back and walks forward.

### 7.2 Frame and model height (computed in \`measure()\`)

- **Desktop**: \`frameH = max(380, innerHeight − headerHeight)\`. The header height is the summed height of visible \`.shopify-section-group-header-group\` / \`#shopify-section-header\` / \`#shopify-section-announcement-bar\` elements that do not contain the section, which here is 88px. The result is written to \`--rw-frame-h\`.
- **Phone**: \`frameH = vh × clamp(109, 50, 120) / 100 = 1.09 × vh\`. Here vh is the stored innerHeight. It is only re-latched when the width changes or the height changes by 160px or more, which ignores URL-bar resizes.
- Stage rect gives W and H.
- \`fs\` = 1.08 in ring mode (the active model stands 8% taller) and 1 otherwise. It is written to \`--rw-fs\`.
- Model height:
  - ring: \`modelH = max(200, round((H − 34 − 18) / 1.08))\`.
  - classic: \`max(200, round(H − 24 − 18))\` on phone (36 instead of 24 on desktop).
  - The result is written to the stage as \`--rw-model-h\`.
- The hero anchor \`--rw-hx\` / \`--rw-hy\` is written on the stage:
  - ring: \`hx = 0.5W\`, \`hy = 34px\`.
  - classic phone: \`hx = 0.3W\`, \`hy = 22px\`.
  - \`--rw-ax\` on the section = hx / W in %.
- Each body's width \`s.w\` = offsetWidth, which is roughly modelH × 0.5625.

### 7.3 Placement primitive \`put(s, x, bottom, scale, opacity, blur, z)\`

- If \`x + w·scale/2 < −4\` or \`x − w·scale/2 > W + 4\`, opacity is forced to 0 (off-screen cull).
- \`transform: translate3d(x px, −bottom px, 0) translateX(−50%) scale(scale)\`, with origin 50% 100% from CSS.
- \`opacity\` gets 3 decimals and \`z-index\` gets z. \`visibility\` is hidden when opacity < 0.01. \`pointer-events\` is none when opacity < 0.5.
- \`filter: blur(b px)\` with b rounded to 0.1, written only when it changes, and removed when b ≤ 0.05.

### 7.4 Ring mode (desktop ≥750px, \`data-style="ring"\`)

Constants: cx = 0.5W, R = 0.62W (0.72W if mobile), P = 1.65W (1.9W if mobile), floor = H − 34, horizon = 0.36H, unit = max(120, 0.3W) (90 minimum on mobile), step = 2π/12 = 30°.

For each body a:
- φ = ((a − cur) · step) mod 2π, wrapped into (−π, π]
- z = R · (1 − cos φ)  (depth)
- persp = P / (P + z)
- sl = |φ| / step  (slots from the front)
- scale = persp · (1 + (fs − 1) · clamp(1 − sl, 0, 1))
- x = cx + R · sin φ · persp
- feet = horizon + (floor − horizon) · persp, so bottom = H − feet
- blur = sl ≤ 1 ? 1.8·sl : min(1.8 + (sl − 1)·2, 6.5)
- opacity = clamp((cos φ + 0.55) / 0.3, 0, 1)
- At rest (\`still\`) and sl < 0.02, opacity = 0, because the identical hero takes the front place.
- z-index = round(scale · 1000)

Resulting slots on desktop (mirror x around 0.5W for negative slots):

| slot | scale | x | blur | opacity | z |
|---|---|---|---|---|---|
| 0 (front) | 1.080 | 0.500W | 0 | 1 (0 at rest; hero shown instead) | 1080 |
| ±1 | 0.952 | 0.795W / 0.205W | 1.8px | 1 | 952 |
| ±2 | 0.842 | 0.952W / 0.048W | 3.8px | 1 | 842 |
| ±3 | 0.727 | 0.951W / 0.049W | 5.8px | 1 | 727 |
| ±4 | 0.640 | 0.843W / 0.157W | 6.5px | 0.167 | 640 |
| ±5, 6 | 0.588, 0.571 | – | 6.5px | 0 | – |

The back of the ring shrinks toward the horizon line at 36% of the stage height, so the outer figures stand higher and smaller, giving a turning carousel of 7–9 visible figures. Larger z draws in front.

Spring (ring): each animation frame, dt = min(0.034, Δt/1000) (1/60 on the first frame), split into 3 sub-steps. In each sub-step, \`acc = −K(cur − target) − C·vel; vel += acc·h; cur += vel·h\`. The ring has settled when |cur − target| ≤ 0.0005 and |vel| ≤ 0.0005; it then snaps to the target. Every frame calls \`renderAll()\`.

### 7.5 Classic mode (phones ≤749px, \`data-mstyle="classic"\`)

- Constants (phone): ax = 0.3, ay = 22, sx = 0.32, sy = 22, sr = 0.76, ex = 0.55, d = 4. unit = max(90, W · 0.32 · 1.6).
- Desktop classic values exist but are unused here: ax .4, ay 36, sx .125, sy 58, sr .76, ex .38, d 5.
- Each body has its own spring. \`goal = wrapN(a − target)\`, which is the place in line from 0 to 11.
  - A "trip" starts when the goal jumps by more than N/2 (the body wraps from front to back or back to front). At that moment \`from = x\`.
  - Follow target g eases toward goal with \`g += (goal − g)·(1 − e^(−dt/τ))\`. τ is 0.016 while dragging, 0.1 on a trip, and otherwise 0.03 + 0.04·min(goal, 4). That gives the staggered walk: bodies further back follow later.
  - x then springs to g with K = 95 and C = 19.49 (3 sub-steps). A body settles at 0.0006 tolerance; a trip ends when |x − goal| < 0.02.
- Place k = x (e = −1), except:
  - Trip forward (goal > from), with u = |x − from| / |goal − from|:
    - u < 0.5: exit e = 2u · 1.4.
    - otherwise: k = goal + 2(1 − u), re-entering from two places further back.
  - Trip backward:
    - u < 0.5: k = from + 2u.
    - otherwise: e = 2(1 − u) · 1.4, entering from the camera side.
  - Not on a trip but k < 0: e = min(−k, 1.4).
- Exit pose (e ≥ 0): x = W(ax − ex·e), bottom = ay − 22e, scale = 1 + 0.14e, opacity = max(0, 1 − 1.05e), blur = 4·min(e, 1), z = 1100. The model walks out past the camera to the left, growing.
- Line pose: x = W(ax + sx·k), bottom = ay + sy·k, scale = sr^k.
  - Opacity = 1 − 0.13k for k ≤ d − 1 = 3; otherwise max(0, 0.61 · (4 − k)).
  - Blur = min(0.9k, 3.2).
  - z = 1000 − round(10k).
  - At rest, k ≈ 0 has opacity 0 because the hero shows instead.
- Phone slots: k = 0 at 0.30W (scale 1); k = 1 at 0.62W, bottom 44px, scale .76, opacity .87, blur .9px; k = 2 at 0.94W, bottom 66px, scale .578, opacity .74, blur 1.8px; k ≥ 3 is culled off-screen.

### 7.6 Hero ↔ body hand-off (ring and classic are not "morph" modes)

- Only cinema and scroll modes morph. In ring and classic, \`.rw__morph\` has no transition, filter or transform.
- The active hero (\`.is-on\`) is hidden while anything is moving. It shows (opacity 1, visible) only when the section has \`rw--still\`, at the same moment the matching front body drops to opacity 0. The hero sits at \`left: hx; bottom: hy; scale(fs)\`, exactly over the front body, so the swap is invisible.
- \`setStill(false)\` runs on every moving frame. When the loop settles, \`setStill(true)\` applies and the frame re-renders.
- For reference, the morph-mode CSS is kept:
  - \`.rw__morph\` starts at opacity 0, visibility hidden, \`filter: blur(16px) brightness(1.25)\`, \`transform: scale(.96,.97)\`.
  - Transitions: opacity \`calc(900ms·.9) cubic-bezier(.4,0,.2,1)\`, filter \`900ms\`, transform \`calc(900ms·1.2) cubic-bezier(.19,1,.22,1)\`, visibility \`0s linear 900ms\`.
  - \`.was\` uses \`scale(1.04,1.03)\`.
  - \`.is-on\` returns to normal with a delay of \`900ms·.18\` on each property.

### 7.7 Light sweep

Every non-silent look change (when motion is allowed) replays class \`is-sweep\` on the stage. \`.rw__sweep::before\` is a band:
- top −20%, bottom −20%, width 42%.
- Background \`linear-gradient(100deg, transparent, rgb(255 255 255/.25) 42%, rgb(255 255 255/.55) 50%, rgb(255 255 255/.25) 58%, transparent)\`.
- Rest position \`translateX(−130%) skewX(−12deg)\`, opacity 0.
- Animation \`rw-sweep 1.5s var(--rw-ease-silk)\`: at 0% it is at −130% with opacity 0, at 18% opacity 1, and at 100% it is at \`translateX(330%)\` with opacity 0.
- It blends with \`soft-light\` above the models.

### 7.8 Render loop

\`requestAnimationFrame\` runs only while the section is visible (IntersectionObserver, threshold 0) and the document is not hidden. It stops when everything has settled and nothing is being dragged. \`kick()\` restarts it on visibility, resize, index change and drag.

---

## 8. Autoplay, timing and lifecycle

### 8.1 Measure and resize

- \`measure()\` runs on init. It runs again on window resize (debounced 120ms) and from a ResizeObserver on the stage.
- At the 749/750px boundary it switches mode (ring ↔ classic). It also re-docks any open mobile sheet into its card when going back to desktop.

### 8.2 Intro reveal

- The script adds \`rw--js\`. That hides the title, sub and panel head (opacity 0, translateY(22px), blur(8px); the title also gets letter-spacing .03em), and also the stage, controls and panel (opacity 0).
- A second IntersectionObserver (threshold 0, rootMargin \`0px 0px -22% 0px\`) waits for the section to be visible. Two nested rAFs later it adds \`is-revealed\`. The transitions then are:
  - title / sub / panel head: opacity 1.1s, transform 1.4s, filter 1.1s and letter-spacing 1.8s, all \`var(--rw-ease)\`. The title's letter-spacing goes from .03em to −.02em. Delays: title .12s, sub .26s, panel head .34s.
  - stage: opacity 1.6s with delay .1s.
  - panel: opacity 1.2s with delay .25s.
  - controls: opacity 1.2s with delay .55s.
- At the same time the ring walks in from −1.15 steps.
- Under reduced motion \`is-revealed\` is added immediately and nothing transitions.

### 8.3 Index change \`setIndex(i)\`

- Updates \`index\` and kicks the loop.
- Accessibility of queue bodies: for each body, rank k is computed (ring rank is signed, in −6..6). Bodies with k ≠ 0 and |k| ≤ 2 (ring) or ≤ 3 (classic) get \`tabIndex = 0\` on their \`.rw__hit\`, aria-hidden false, and the body loses \`aria-hidden\`. Every other body is aria-hidden with \`tabIndex = −1\`.
- On a real change:
  - Closes the popup and, on phones, closes any size sheet.
  - Sets \`--rw-progress = (i + 1)/6\` (3 decimals) on the section.
  - Toggles heroes: \`.is-on\` on the new one, \`.was\` on the old one, aria-hidden, and the zoom button \`tabIndex\` 0 only on the active one.
  - Replays the sweep.
  - Writes the live region text (e.g. "Look 3: Gallery Opening").
  - Updates ticks: \`aria-current\`, and \`.is-past\` for j < i.
  - Shows the active panel (\`hidden = false\`), removes \`is-in\` from all panels, forces reflow, then adds \`is-in\` to the new one to replay the row entrance.
  - Sets the pieces label to "3 pieces" and replays \`is-swap\`.
  - Clears hot states and restarts the autoplay bar.
- The first call is silent: no sweep, no announcement, no entrance replay. The first panel already has \`is-in\` in the markup.

### 8.4 Navigation functions

- \`next()\` = \`moveTo(round(target) + 1)\`. \`prev()\` = \`moveTo(round(target) − 1)\`.
- \`go(i)\` takes the shortest way round the loop: d = (i − index) mod 6, and if d > 3 then d −= 6. It then calls \`moveTo(round(target) + d)\`.
- \`moveTo(T)\` sets \`target = T\`, calls \`setStill(false)\` and \`setIndex(T mod 6)\`. The ring loops forever in either direction.

### 8.5 Autoplay

- It starts on init when \`data-autoplay="true"\`, unless reduced motion or the Shopify editor is active. \`play(true)\` adds \`is-playing\` and sets \`aria-pressed="true"\` on the autoplay button, which then shows the pause icon.
- **Progress bar**: while playing, the current tick's fill is \`scaleX(0)\`. Restarting the bar removes \`is-run\` from every tick, forces reflow and adds \`is-run\` to the current tick. That tick's fill then runs \`rw-fill 5s linear forwards\` (\`var(--rw-speed)\`), going from scaleX 0 to 1. When it is not playing, the current fill is full and accent-coloured. Past ticks are full at .35 opacity, and future ticks are empty on a 14% track.
- **Timer**: \`setTimeout(5000)\`. When it fires, \`next()\` runs if \`playing && visible && !dragging && !document.hidden && !panelHover && !zoomed && !engaged\`. Otherwise the bar and timer simply restart. Every \`setIndex\` restarts the bar and timer, so a manual change gives the new look a full 5 s.
- **Panel hover** (mouse pointerenter on \`.rw__panel\`) sets \`panelHover\`. The look then holds, and the bar keeps restarting each cycle. Pointerleave clears it and restarts the bar.
- **Engage** (shopper working with products) sets \`engaged = true\` and calls \`play(false)\`, which stops autoplay for good. It fires on:
  - any click on a button, a, input, select or label inside the panel,
  - any \`change\` in the panel or the size sheet,
  - a pin click,
  - opening the popup.
- **Autoplay button**: if not playing, it first clears \`engaged\`, then toggles \`play(!playing)\`.
- On phones the controls are hidden, but autoplay still runs (classic is not scroll mode) and the walk line shows progress.

---

## 9. Interactions

### 9.1 Pointer drag / swipe (stage)

- **pointerdown**: primary mouse button or any touch. Records the start x/y, \`t = target\`, the pointer id and velocity samples (keeping the last 6 \`{x, time}\`).
- **pointermove**:
  - Becomes a drag once |dx| > 8 and |dx| > 1.2·|dy|. It then adds \`is-dragging\` to the section and captures the pointer.
  - If |dy| > 10 first, the gesture is abandoned, leaving vertical page scroll.
  - A mouse move with the button released ends the drag.
  - While dragging, \`target = t − dx / unit\` (ring and classic; cinema would add) and the loop is kicked. In ring mode, dragging left turns the ring toward the next look.
- **pointerup / pointercancel**:
  - Velocity vx = (last.x − first.x) / (last.time − first.time) in px/ms. sign = −1. from = round(t).
  - **Phones**: one swipe moves one look. If |dx| > 30 or |vx| > 0.3, \`moveTo(from + sign · (dx>0 ? 1 : −1))\`, so a swipe right goes to the previous look and a swipe left to the next. Otherwise \`moveTo(from)\`.
  - **Desktop** momentum: i = round(target + sign·vx·160 / unit). If i == from and |vx| > 0.3, step one look in the fling direction. Then clamp i to from ± 2 and \`moveTo(i)\`.
  - Clicks are suppressed for 60ms after a drag (capture-phase click handler).

### 9.2 Trackpad, keyboard and clicks

- **Trackpad horizontal wheel** (|deltaX| > |deltaY|): \`preventDefault\`, accumulate deltaX. When |acc| > 45, positive acc (fingers moving left) calls \`next()\` and negative calls \`prev()\` (inverted only in cinema). Then reset acc and lock for 520ms.
- **Keyboard**:
  - On the focused stage, ArrowRight calls \`next()\` and ArrowLeft calls \`prev()\` (preventDefault).
  - Escape anywhere in the section closes an open phone size sheet first and returns focus to its plus button. Otherwise it closes the popup.
- **Clicks** (delegated on the section, in this priority order):
  1. pick-close
  2. popup close button
  3. click on the popup backdrop or popup stage (beside the model) closes the popup
  4. \`[data-rw-zoom]\` opens the popup
  5. next
  6. prev
  7. tick: \`go(i)\`
  8. autoplay toggle
  9. pin: engage, then \`hot(n, scroll=true)\`
  10. queue body \`[data-rw-go]\`: if its rank k ≠ 0 and |k| < 6, \`moveTo(round(target) + k)\` brings that model to the front. If k = 0 it opens the popup.
  11. size confirm
  12. plus button
  13. "add full look"
- Ticks, arrows and the autoplay toggle are real buttons with focus-visible outlines.

### 9.3 Custom cursor (desktop with \`(hover: hover) and (pointer: fine)\` only; otherwise the element is removed)

- The section gets \`rw--cursor\`, which sets \`cursor: none\` on the stage and everything in it.
- \`.rw__cursor\` is an absolute 0×0 point at the stage's top-left, z-index 1700, no pointer events, moved by \`translate3d(x, y, 0)\`.
- **Inertia**: on every mouse pointermove the target is the pointer position relative to the stage. A rAF loop lerps \`x += (tx − x)·0.18\` (1 under reduced motion) until the remaining distance is under 0.2px. On first entry it jumps straight to the pointer and adds \`is-on\`.
- **Ring** \`.rw__cursor-in\`:
  - Absolute at −42/−42, 84×84, circular, grid-centred, colour #151413.
  - Border \`1px solid color-mix(#151413 28%, transparent)\`, background \`color-mix(#fff 40%, transparent)\`, \`backdrop-filter: blur(6px)\`.
  - Hidden state: opacity 0, \`scale(.3)\`. Transitions: transform \`.6s var(--rw-ease)\`, and opacity, background, border-color and colour \`.35s\`.
- **Labels**: "Drag" and "View" are stacked in one grid cell. They are 10px, letter-spacing .24em with padding-left .24em to optically centre, uppercase, nowrap. Opacity transitions \`.25s\` and letter-spacing \`.7s var(--rw-ease)\`.
- **States**:
  - \`is-on\`: opacity 1, scale 1. It shows "Drag" by default.
  - \`is-view\`: shows "View" when hovering the front hero's \`.rw__zoom\` and not dragging.
  - \`is-link\`: over a pin or a queue body's \`.rw__hit\`, not dragging. The ring shrinks to \`scale(.2)\` and fills with the accent, with a transparent border and hidden labels, leaving a small black dot.
  - Dragging: \`scale(.74)\`, accent fill and border, white text, letter-spacing .42em, so "DRAG" spreads out.
- Pointerleave on the stage removes \`is-on\`, \`is-link\` and \`is-view\`.

### 9.4 Pins and hot linking

- **Pin dot halos**:
  - \`::after\`: inset −5px, circular, \`1px solid rgb(255 255 255/.8)\`, running \`rw-ring 2.6s cubic-bezier(.2,.6,.3,1) infinite\` (scale .8 at opacity .9 → scale 1.7 at opacity 0).
  - \`::before\`: the same with border alpha .55 and a 1.3s delay, giving a double ripple.
- **Dot hover or \`.is-hot\`**: \`scale(1.3)\`, background #0e0e0e, white number. Halo shadow \`0 0 0 6px color-mix(#0e0e0e 22%, transparent), 0 8px 20px -6px rgb(0 0 0/.45)\`. Transitions: transform \`.5s cubic-bezier(.2,1.6,.4,1)\`, background and colour \`.25s\`. On \`:focus-visible\` the dot gets \`box-shadow: 0 0 0 2px #fff, 0 0 0 4px #0e0e0e\`.
- **Tooltip** (\`.rw__pin::after\`, content \`attr(data-tip)\`):
  - Placed at \`left: calc(100% − 6px)\`, \`top: 50%\`, max-width 200px (150px on phones), ellipsis, padding \`7px 12px\`, radius 999px.
  - Background \`rgb(255 255 255/.88)\` with \`backdrop-filter: blur(10px)\`, #151413 text at 11px, weight 500, letter-spacing .04em, line-height 1, shadow \`0 10px 26px -12px rgb(0 0 0/.4)\`.
  - Hidden state: opacity 0, \`translate(−8px, −50%) scale(.96)\` with origin left. Transitions: opacity \`.35s\`, transform \`.6s var(--rw-ease)\`.
  - It is shown (opacity 1, \`translate(0, −50%)\`) on \`.is-hot\`, on \`:focus-visible\`, and on hover where \`(hover: hover)\` applies.
- **Hot linking**:
  - \`hot(n)\` clears all \`.is-hot\`, then adds \`.is-hot\` to pin n (in the popup if it is open, otherwise in the front hero) and to row \`data-rw-card=n\` of the active panel.
  - Hovering a panel row with a mouse calls \`hot(n)\` without scrolling. Pointerout that leaves the card clears it.
  - Clicking a pin calls \`hot(n, true)\`, which reveals the row:
    - If the list scrolls horizontally (phone), it smooth-scrolls to \`card.left − list.left − 20\`.
    - Else if it scrolls vertically, it scrolls to \`card.offsetTop − list.offsetTop − 12\`.
    - Else, if the card is outside the window (top < 0 or bottom > innerHeight − 140), it scrolls the window by \`card.top − 0.3·innerHeight\`.
    - Smooth, or instant under reduced motion.

---

## 10. Panel & bag

### 10.1 Plus button and single-piece add

- No product has a direct \`data-variant-id\`, so the plus always toggles the size picker.
- **Opening**:
  - Opens the picker and focuses the checked radio (without scrolling). On desktop it also reveals the card.
  - The row gets \`.is-picking\`: the plus rotates 45° (becoming ×) and the hover ring shows (opacity .22).
  - \`aria-expanded\` becomes \`true\`.
  - Pressing the plus again closes it.
  - Opening one picker does not close others on desktop. On phones only one sheet is open at a time.
- **Confirm** ("Add to bag") adds the selected variant: \`{id, quantity: 1}\` via the bag.
- **States while adding**:
  - \`.is-loading\`: plus hidden; spinner shown and spinning (\`rw-spin .8s linear infinite\`). A shimmer runs over the thumbnail: \`linear-gradient(100deg, transparent 30%, rgb(255 255 255/.5) 50%, transparent 70%)\`, translated −100% → 100% over 1.1s, infinitely.
  - On success the row gets \`.is-added\`:
    - The check shows in the accent colour, popping with \`rw-pop .6s cubic-bezier(.2,1.6,.4,1)\` (scale .4 → 1.25 → 1).
    - Its path draws in: stroke-dasharray 24, offset 24 → 0, \`.7s var(--rw-ease)\` with a .1s delay.
    - A burst ring (\`::after\`, inset 4px, 1px accent border) runs \`rw-burst 1s var(--rw-ease) forwards\` (scale .55 at opacity .9 → scale 1.7 at opacity 0). The hover ring hides.
    - The picker closes and re-docks.
    - The button's aria-label becomes "Added to bag: Product" and \`aria-expanded\` is removed.
    - Phones vibrate for 12ms when supported and motion is allowed.
    - An added row cannot be added again.
  - On error: \`.is-loading\` is removed and the message line shows the error text.

### 10.2 Inline picker (desktop)

- \`.rw__picker[data-rw-picker][hidden]\` spans the full row (\`grid-column: 1 / -1\`), as a flex column with gap 14px and padding-top 16px.
- When it opens: \`rw-drop .7s var(--rw-ease)\` (opacity 0, translateY(−8px) → normal). The fieldset and confirm button run \`rw-rise .8s var(--rw-ease)\` (opacity 0, translateY 14px → normal), with the confirm delayed .16s.
- \`.rw__picker-head\` (thumbnail, title, price, close) is hidden on desktop.
- **Fieldset** \`.rw__opt\`: no border, padding or margin. Legend \`.rw__opt-name\` is "Shoe size" or "Size", 11px, #151413, margin-bottom 8px.
- **Values** are flex-wrapped with gap 8px. Each pill is \`<label class="rw__pill"><input type="radio" …><span class="rw__pill-label">42</span></label>\`. The radio is invisible and covers the label.
  - Pill label: inline-flex centred, min-width 44px, min-height 40px, padding \`0 14px\`, radius 30px, \`1px solid #c8c8c8\`, transparent background, #151413 text at 11px.
  - Transitions: background, colour and border \`.3s\`; transform \`.45s var(--rw-ease-spring)\`; box-shadow \`.45s\`.
  - Hover: border #151413. Checked: background #151413, white text, border #151413. Active: \`scale(.94)\`. Focus-visible: 2px accent outline, offset 2px.
  - Unavailable values get \`.is-unavailable\`: muted text and a 1px diagonal strike drawn with a linear-gradient. With the current data none are unavailable.
- **Confirm** \`<button class="rw__confirm" data-rw-confirm>\` contains \`<span data-rw-confirm-label data-add="Add to bag">Add to bag</span>\` and a hidden \`<span class="rw__sr"> — Product</span>\`.
  - Min-height 46px, no border, radius 0, background #151413, white, 11px, weight 500, letter-spacing .02em, flex centred, gap 10px, relative, overflow hidden.
  - Hover: \`translateY(−1px)\` (\`.4s cubic-bezier(.2,1.5,.4,1)\`), plus a shine sweep. The \`::before\` band is 60% wide, \`linear-gradient(100deg, transparent, rgb(255 255 255/.26) 50%, transparent)\`, moving from \`translateX(−140%) skewX(−18deg)\` to \`translateX(260%) skewX(−18deg)\` over 1.1s \`var(--rw-ease)\`.
  - Disabled (no available match): opacity .45 and the label "Sold out".
- **Option change**:
  - Recomputes the selected values and finds the matching variant.
  - Toggles \`is-unavailable\` per value: a value is available if some available variant has it and matches the other current selections.
  - Enables or disables confirm.
  - Stores \`card.dataset.selected = variantId\`. Any non-initial change also sets \`card.dataset.touched = "1"\`.
  - Clicking confirm also marks the card touched.

### 10.3 Bag (localStorage "styling bag")

- **Storage**: key \`runway-styling-bag-v3\`. Entries are \`[{id, quantity}]\`; on load they are filtered to safe integers with quantity between 1 and 20, and capped at 50 entries. Every storage access is wrapped in try/catch.
- **Catalog**: loaded once from the catalog JSON and validated. Every item needs a string id and name, a finite price ≥ 0, and variants with safe-integer id, boolean \`a\` and string-array \`o\`. A failed load throws "The product list could not load."; a failed validation throws "The product list is unavailable."
- **Adding**: \`add(items)\` takes a list of \`{id, quantity: 1}\`. Each id must match an available variant, or it throws "Please choose an available size." An existing entry's quantity increments (max 20); otherwise a new entry is pushed. Then it saves, re-renders and shows a toast:
  - one item: "Piece saved to your styling bag".
  - several: "Look saved to your styling bag".
- **Counter**: every \`[data-cart-count]\` shows the sum of quantities. It starts at 0.
- **Toast** \`#bag-status\`: fixed, bottom 24px, centred with \`translateX(−50%)\`, background #151413, white, padding \`12px 20px\`, 12px, z-index 2147483002, opacity 0 with a \`.25s\` transition, no pointer events. \`.is-on\` sets opacity 1 for 2.5 s; each new toast restarts the timer.
- **Dialog** \`<dialog id="bag-dialog">\`, opened by the header bag button with \`showModal()\` after a render:
  - Border \`1px solid #d9d9d9\`, white, #151413, padding 24px, width \`min(560px, 100vw − 32px)\`, max-height 85dvh, scrolls. Backdrop \`#0005\` with \`backdrop-filter: blur(4px)\`.
  - Head \`.bag-heading\`: flex, space-between, gap 20px. It holds \`<h2>Your styling bag</h2>\` (25px, weight 400, margin 0) and \`<button id="close-bag" aria-label="Close styling bag">×</button>\` (28px, 44×44, no background).
  - \`<p class="bag-note">A local outfit shortlist. No payment or order is collected here. Open a piece on the original demo to continue.</p>\` at 12px, #666, line-height 1.5.
  - \`#bag-items\`:
    - Empty: \`<p class="bag-note">Your styling bag is empty. Choose a size beside a piece to save it.</p>\`.
    - Otherwise one \`.bag-row\` per entry: grid \`60px 1fr auto\`, gap 18px, centred, padding \`18px 0\`, \`border-bottom: 1px solid #ddd\`.
    - Row image: 60×80, \`object-fit: contain\`, using the catalog image URL (absolute) with alt = product name.
    - Row details: \`<h3>\` with the name (14px, weight 400, margin \`0 0 8px\`), then \`<p>Size 42 · Quantity 1 · $149.00</p>\` (12px; the money format is en-US USD), then the link \`View original piece ↗\` (12px, underline, offset 3px, new tab).
    - The link URL must have hostname \`nike-makknzjs.myshopify.com\`, or the render throws.
    - Remove button: \`×\` (20px, padding 12px, aria-label "Remove Name"). It deletes the entry, saves and re-renders.
  - \`<p id="bag-total">\`: right-aligned 15px, padding \`12px 0\`, reading "Reference subtotal $X" (sum of price × qty), or empty.
  - \`<button id="export-bag">Download outfit shortlist</button>\`: background #151413, white, no border, padding \`16px 20px\`, full width. It is disabled (opacity .4) when the bag is empty.
    - It downloads \`runway-outfit-shortlist.txt\` (text/plain; utf-8; the object URL is revoked after 1 s).
    - The text joins these parts with a blank line between each: \`RUNWAY — STYLING SHORTLIST\`, \`Reference prices; no order or payment has been placed.\`, an empty part, then one \`Name · Size X · Quantity N\` line plus the product URL per entry.
  - Clicking the backdrop (outside the dialog rect) closes it.

### 10.4 Bundle footer and "Add full look to bag"

- \`.rw__bundle.has-rule\`: padding \`20px 32px 30px\`, flex column, gap 16px, white, \`border-top: 1px solid #c8c8c8\`. It contains:
  - \`<p class="rw__msg" data-rw-msg role="status" aria-live="polite">\`: 11px, line-height 1.45, accent colour. It is hidden when empty and plays \`rw-rise .6s\` when filled.
  - \`.rw__bundle-row\`: flex, space-between, flex-end, gap 12px.
    - \`.rw__bundle-copy\` (column, gap 3px): \`<span class="rw__bundle-title">Complete the look</span>\` (13px, weight 500) and \`<span class="rw__bundle-note">Bundle all 3 and save 10%</span>\` (11px, muted).
    - \`.rw__bundle-price\` (flex, baseline, gap 10px, nowrap): \`<s>$547.00</s>\` (11px, muted) and \`<strong>$492.30</strong>\` (heading family, weight 400, 16px).
  - CTA \`<button class="rw__cta" data-rw-all>\` containing:
    - \`<span class="rw__cta-add">Add full look to bag</span>\`
    - \`<span class="rw__cta-m">Add full look — $492.30</span>\` (phone only)
    - \`<span class="rw__cta-done">Full look in your bag</span>\` (hidden until complete)
    - an arrow SVG: 22×12, viewBox 0 0 26 14, stroke 1.4, path \`M1 7h24M19 1l6 6-6 6\`
    - a spinner SVG: 16×16, stroke 1.8
- **CTA style**: relative, overflow hidden, min-height 56px, full width, no border, radius 0, background #151413, white, 13px, weight 500, letter-spacing .02em, flex centred, gap 12px.
  - Transitions: transform \`.6s var(--rw-ease)\`, background and colour \`.45s\`, box-shadow \`.6s var(--rw-ease)\`.
  - Hover: \`translateY(−2px)\`, shadow \`0 18px 34px -22px color-mix(#151413 80%, transparent)\`, the same shine sweep as confirm, and the arrow moves \`translateX(4px)\` (\`.5s cubic-bezier(.2,1.6,.4,1)\`).
  - Active: \`scale(.985)\`.
  - \`.is-loading\`: the arrow is replaced by the spinning spinner. Disabled: opacity .5.
- **Entrance** with each look's \`is-in\`: the bundle row runs \`rw-rise 1s var(--rw-ease) backwards\` with delay .38s, and the CTA the same with delay .46s.
- **Add full look logic**:
  - Ignored if the panel is complete or the CTA is loading.
  - The cards considered are the panel's cards that are not yet added (and not sold out).
  - Ready cards are those with a direct variant id, or with \`touched\` set and a selected variant. Sizes are never guessed, so the pre-checked default size does not count unless the shopper changed or confirmed it.
  - Ready items go to the bag in one call. During the call the CTA and those rows are \`is-loading\`; afterwards each ready row is marked added, and the CTA's loading state is removed.
  - Pending cards: their pickers open (all of them on desktop, only the first on phones), the panel scrolls the first into view, and the message line reads \`Pick a size for: Air Jordan 12 Retro, Tshirt, Sweatshirt\` (the \`data-msg-choose\` template with \`[items]\` replaced by the pending titles joined with ", ").
  - The message clears at the start of each attempt.
- **Completion**: once every card in the panel (at least 2) is added, the panel gets \`is-complete\`. The CTA turns accent (#0e0e0e) with white text and plays \`rw-glow 1.8s var(--rw-ease)\`, a box-shadow ring growing from 0 to 16px while fading from 55% accent to 0. The label switches to "Full look in your bag", entering with \`rw-rise .7s\`. The message clears. Further clicks do nothing.

### 10.5 Row entrance on each look change (\`.is-in\`)

- Each \`.rw__item\` runs \`rw-item-in 1.1s var(--rw-ease) backwards\` (opacity 0, translateY(26px), blur(8px) → normal) with delay \`i·85ms + 140ms\`, where i = 1, 2, 3.
- Its \`.rw__media\` curtains open with \`rw-curtain 1.2s\` (clip-path \`inset(0 0 100% 0)\` → \`inset(0)\`) with delay \`i·85ms + 200ms\`.
- The thumbnail runs \`rw-media-in 1.8s\` (from \`scale(1.22)\` with \`saturate(.4) brightness(1.08)\` → normal) with the same delay.

---

## 11. Popups

### 11.1 "View look" popup (lightbox)

- **Markup** (last child of \`.rw__left\`): \`<div class="rw__lb" data-rw-lb data-word="Look" role="region" aria-label="View look" aria-hidden="true">\` containing:
  - \`<div class="rw__lb-stage" data-rw-lb-stage>\`.
  - \`.rw__lb-top\` with \`<p class="rw__lb-cap"><span class="rw__lb-kicker" data-rw-lb-kicker></span><span class="rw__lb-name" data-rw-lb-name></span></p>\` and a close button \`<button class="rw__lb-close" data-rw-zoom-close aria-label="Close">\`. Its × SVG is 16×16, stroke 1.5, path \`M5 5l14 14M19 5L5 19\`.
  - \`<p class="rw__lb-hint">Tap a dot to shop the piece</p>\`.
- **Opened by** clicking the front hero (\`.rw__zoom\`, where the cursor reads "View") or the front body's hit area. Opening:
  - engages (stops autoplay) and clears hot states.
  - clones the front hero's shadow and figure into a new \`.rw__lb-model\` wrapper. The clone loses the zoom button; its pins get \`tabIndex 0\`, its images are eager and decoded, and it copies \`--rw-foot\`.
  - sets the kicker to \`Look 0N\` (data-word plus a zero-padded number) and the name to the look name.
  - adds \`rw--zoom\` to the section, sets aria-hidden false and focuses the close button.
- **Layout**:
  - \`.rw__lb\` is absolute, inset 0, z-index 40. When closed it has \`visibility: hidden\` (with a \`.95s\` delay) and no pointer events.
  - Its \`::before\` fills the column with the stage colour (white), fading in at \`.45s\` when opening and out at \`.6s var(--rw-ease)\` with a .15s delay when closing.
  - With \`rw--zoom\`, the runway actors, heroes, head and walk line fade to opacity 0 (\`.35s\`) and lose pointer events. They come back with \`.7s var(--rw-ease)\` after a .2s delay.
  - \`.rw__lb-stage\` is absolute, inset \`88px 48px 48px\`, flex, bottom-aligned, centred, \`cursor: zoom-out\`. The model is centred at its bottom.
  - Model height h = max(160, min(stageHeight, stageWidth / 0.5625)), written as \`--rw-model-h\` on the wrapper. Image \`sizes\` = round(h·0.5625)px.
  - \`.rw__lb-model\` is relative, \`flex: 0 0 auto\`, \`cursor: default\`, with \`transition: transform .95s var(--rw-ease)\`.
- **FLIP grow**:
  - a = runway figure rect, b = popup figure rect.
  - The wrapper's \`transform-origin\` is \`0 100%\`. It is set with no transition to \`translate3d(a.left − b.left, a.bottom − b.bottom, 0) scale(a.height / b.height)\`. After a forced reflow the transform is cleared, so the model grows from her runway spot into the popup over .95s.
  - **Closing** sets the same "at" transform again, so she shrinks back. It removes \`rw--zoom\`, sets aria-hidden true, empties the popup after 950ms, and returns focus to the stage if focus was inside.
  - Under reduced motion there is no FLIP.
- **Top bar** \`.rw__lb-top\`: absolute at the top, flex, space-between, gap 16px, padding \`32px 32px 0 56px\`. When hidden: opacity 0, translateY(−10px). It comes in with opacity \`.8s\` and transform \`1s var(--rw-ease)\` after a .35s delay.
  - Kicker: 10px, .2em, uppercase, muted, tabular numbers.
  - Name: heading family, 400, 17px (\`--rw-chip\`), line-height 1.1, ellipsis.
  - Close: 48×48, circular, \`1px solid color-mix(#151413 22%, transparent)\`, background \`color-mix(#fff 55%, transparent)\` with blur(8px). Transition \`.6s var(--rw-ease)\`. Hover: \`rotate(90deg)\` and border #151413. Focus-visible: accent outline, offset 3px.
- **Hint**: absolute, bottom 16px, centred, 10px, .2em, uppercase, muted, no pointer events. It fades in over 1s \`var(--rw-ease)\` after a 1.1s delay.
- **Pins in the popup**: forced visible. Each dot springs in with \`rw-pin-in .9s var(--rw-ease-spring) backwards\` (scale 0 at opacity 0 → scale 1 at opacity 1), delayed \`pi·110ms + .6s\`, giving .71s, .82s and .93s. Then the halos ripple. Hover, focus or click shows the glass tooltip. A click highlights and reveals the matching panel row.
- **Closed by**: the close button, a click on the popup background or stage beside the model, Escape, or any look change.

### 11.2 Size sheet (phones) — see section 12.

---

## 12. Mobile

### 12.1 Header (≤749px)

- Height 68px, padding \`0 20px\`, gap 18px.
- Logo 48×17.
- Nav gap 14px, font 11px, link padding \`15px 0\`. "Nike Orbit" and "Hand Rail Pro" (2nd and 3rd links) are hidden, leaving "Home" and "Runway".
- The bag button gets \`margin-left: 8px\`.

### 12.2 Section (≤749px)

- Token switch: title 24px, label 9px, chip 18px, panel heading 16px, product title 12px, thumb 62px, \`--rw-panel-pad\` 20px. The other sizes keep their values.
- Mode \`classic\` (section 7.5), frame height = 1.09 × viewport height.
- \`.rw__grid\` becomes a flex column (relative, overflow hidden).
- \`.rw__left\`: \`flex: 1 1 auto\`, z-index 1, \`padding-bottom: 20px\` (bar radius).
- **Head**: flex column stretched, gap 18px, padding \`30px 20px 0\`. Intro gap 10px. Title \`font-size: min(24px, 11.5vw)\`. The sub stays visible at 12px.
- **Controls row** hidden (\`display:none\`). Instead \`.rw__walk\` shows:
  - absolute, left 50%, bottom 8px, z-index 1600, width \`min(140px, 38%)\`, centred with \`translateX(−50%)\`.
  - \`.rw__walk-line\` is a 2px track at 14% text colour with an accent fill \`scaleX(var(--rw-progress))\`. Progress is 1/6, 2/6 … 6/6, transitioning \`1.1s var(--rw-ease)\`.
- **Docked panel**:
  - relative, z-index 2, \`flex: 0 0 auto\`, no max-height, overflow visible, \`margin-top: −20px\` (overlapping the stage), radius \`20px 20px 0 0\`, no left border.
  - \`.rw__panel-inner\` is static. The panel head ("In this look") is hidden.
  - \`.rw__mhead\` shows: flex, baseline, space-between, gap 12px, padding \`12px 20px 6px\`. Title: heading family, 400, 16px, line-height 1.15, ellipsis. Count: "3 pieces" label. It replays \`rw-fade .8s\` on each look.
- **Product rows** become a horizontal snap carousel:
  - \`.rw__items\`: row direction, \`flex: 0 0 auto\`, gap 0, padding \`10px 20px 6px\`, \`overflow-x: auto\`, \`overflow-y: hidden\`, \`scroll-snap-type: x mandatory\`, \`scroll-padding-inline: 20px\`, \`overscroll-behavior-x: contain\`, no scrollbar, touch scrolling.
  - Each \`.rw__item\`: \`flex: 0 0 calc(100% − 64px)\`, snap start, margin-right 16px (0 on the last), padding \`6px 16px 6px 0\`, column-gap 14px, no top or bottom borders. Every item except the last has \`border-right: 1px solid #c8c8c8\`.
  - The plus is vertically centred. A pressed thumbnail scales to 1.04.
  - "New" tag at left 6px, top −1px.
  - Entrance: \`rw-card-in .9s var(--rw-ease) backwards\` (opacity 0, translateY(10px) → normal), delayed \`i·80ms + 100ms\`. No curtain or media animation.
- **Bundle**:
  - padding \`10px 20px calc(16px + env(safe-area-inset-bottom))\`, gap 10px, no top rule.
  - The price row is hidden. The CTA shows \`Add full look — $492.30\`, with no arrow, at min-height 54px. When complete it shows "Full look in your bag".
  - CTA entrance: \`rw-rise 1s\` with a .3s delay.
- **Popup**:
  - \`.rw__lb\` stops at \`bottom: 20px\`, clear of the docked panel's rounded top.
  - Stage inset \`72px 16px 40px\`, top padding \`16px 12px 0 20px\`, close button 44×44, hint at bottom 12px, tooltips max 150px.

### 12.3 Size sheet (phones)

- On open, the picker moves out of the card into a host \`<div class="rw-sheet-host">\` appended to \`<body>\`, so theme transforms cannot trap the fixed position.
- The host contains a scrim \`<button class="rw__pick-scrim" data-rw-pick-close tabindex="-1" aria-hidden="true">\`.
- The host copies the section's computed values of \`--rw-panel\`, \`--rw-text\`, \`--rw-muted\`, \`--rw-line\`, \`--rw-accent\`, \`--rw-on-accent\`, \`--rw-btn-bg\`, \`--rw-btn-fg\`, \`--rw-btn-radius\`, \`--rw-pill-radius\`, \`--rw-bar-r\`, \`--rw-thumb-radius\`, \`--rw-pt-size\`, \`--rw-price\`, \`--rw-opt\`, \`--rw-ease\`, \`--rw-ease-sheet\` and \`--rw-ease-spring\`, plus its font-family and colour.
- The host handles its own clicks (same click router), option changes (which also engage) and Escape.
- **Scrim**: fixed, inset 0, z-index 2147483000, \`rgb(12 10 8/.38)\`. It goes from opacity 0 to 1 over \`.5s var(--rw-ease)\` while the host is \`.is-open\`. Tapping it closes the sheet.
- **Sheet** \`.rw__picker\`:
  - fixed to the bottom, full width, z-index 2147483001, max-height \`min(82vh, 640px)\`, scrolls with contained overscroll.
  - gap 18px, padding \`14px 20px calc(20px + safe-area)\`, white background, radius \`20px 20px 0 0\`, shadow \`0 -24px 60px -24px rgb(0 0 0/.4)\`.
  - It slides up with \`rw-sheet-up .65s var(--rw-ease-sheet)\` (translateY(100%) → 0).
  - \`::before\` is a grabber: 34×4, radius 2px, 16% text colour, centred.
- **Sheet head** (shown only here): grid \`52px 1fr 44px\`, gap 14px, padding-bottom 16px, \`border-bottom: 1px solid #c8c8c8\`.
  - Thumbnail: the 160px product image, cover.
  - Title: 12px, weight 500.
  - Price: 12px, muted.
  - Close: 44×44; on active it rotates 90° and scales to .9.
- Confirm min-height is 54px.
- Only one sheet is open at a time. The section gets \`rw--picking\` while one is open. Closing, adding, Escape or a look change docks the picker back into its card.
- If the viewport grows past 749px while a sheet is open, every picker re-docks inline.

### 12.4 Other breakpoints

- **750–1099px**: panel column \`min(380px, 380px)\`. Head padding \`36px 32px 0\`, stacked as a column aligned left. Controls padding \`6px 22px 26px\`. Current tick 130px wide.
- **≤374px**: head padding \`22px 16px 0\`. mhead, items and bundle side padding 16px (\`scroll-padding-inline\` 16px). Item width \`calc(100% − 44px)\`, column-gap 12px.
- **Landscape phones** (max-height 520px): head padding-top 14px, sub hidden, title \`min(var(--rw-h), 36px)\`, panel head padding 18px top and 10px bottom, controls padding-bottom 8px.
- **\`(hover: none)\`**: no thumbnail zoom on row hover.

---

## 13. Reduced motion (\`prefers-reduced-motion: reduce\`)

- **Script**:
  - The entrance offset is 0 and \`is-revealed\` is added at once.
  - Autoplay does not start.
  - The ring and line jump straight to their targets (no springs; classic bodies snap to their goals).
  - No sweep, no FLIP on the popup, no haptics.
  - The cursor follows the pointer exactly (lerp factor 1).
  - Scrolls into view are instant (\`behavior: auto\`).
- **CSS**:
  - The intro states are shown with no transition.
  - These animations are removed: the pin halos (\`::after\` and \`::before\`), pin pop-ins, tag swing, row, media, curtain and media-in entrances, picker drop and rise, bundle-row and CTA rise, CTA glow, tick-name in, label swap, burst, check draw, shimmer, message rise, the phone card and mhead entrances, the sheet slide-up and the popup pin springs.
  - These transitions are removed: tick, icon, icon SVG, CTA, cursor ring, name underline, row underline, popup model, popup backdrop, top bar, hint, actors, heroes, head, walk line and scrim.
  - \`scroll-behavior: auto\`. The toast has no transition.

---

## 14. Accessibility and miscellany

- The stage is a focusable carousel region with arrow keys. The polite live region announces each look.
- Ticks have \`aria-current\` and full "Look N: Name" labels.
- The autoplay button uses \`aria-pressed\`.
- Plus buttons use \`aria-expanded\` and \`aria-controls\` pointing at their picker id.
- Visually hidden text gives confirm buttons the product name.
- Thumbnail links are \`aria-hidden\` with \`tabindex="-1"\`; the product name link is the focusable one.
- Every bag message, error and "Pick a size" line is in a \`role="status"\` region.
- Shopify editor hooks (\`Shopify.designMode\` → \`rw--design\`, \`shopify:block:select\`) are harmless in the standalone and may be kept or omitted.
- **Feet detection**: each look's 640 image (\`data-probe\`) is drawn into a 48px-wide canvas. The script scans from the bottom for the last row with any pixel whose alpha is above 40, then sets \`--rw-foot = clamp((h − 1 − lastRow)/h, 0, 0.4)\` on the hero and on every body of that look. \`.rw__art\` shifts down by that fraction so the soles touch the floor line. Use \`crossOrigin="anonymous"\` and wrap it in try/catch so a tainted canvas silently keeps offset 0.
- **Disconnect**: cancel rAFs and timers, disconnect the observers, remove the window and document listeners, and dock and remove the sheet host.`
  },
  {
    folder: 'pancake-cafe',
    title: 'Stacks — Pinned Scroll-Story Pancake Hero',
    description: 'A single pinned scroll-story: a woman floats off a pancake stack, a syrup swatch dyes it with an organic blob, a third pancake drops, and she lands back on top.',
    type: 'Page',
    tint: '#faf2d8',
    prompt: `# STACKS — pinned scroll-story pancake hero: exact recreation brief

Build a single-page, single-section landing hero for a fictional pancake café called STACKS. The whole page is one pinned scroll story: the visitor scrolls through eight beats while a sticky full-screen stage stays in place. A young woman sits cross-legged on a giant two-pancake stack; on scroll she lifts off and floats out of the top of the screen while the camera turns to a front view; the visitor then picks a syrup and the stack "dyes" itself with an organic spreading blob; scrolling on drops a third pancake onto the stack; finally the woman drops back in and sits on the taller stack: "TOLD YOU. HARD TO SAY NO TO." Everything that moves inside the scene (the woman, the camera, the falling pancake) comes from three AI video clips that are scrubbed frame by frame by the scroll position. Code only draws those frames to a canvas, runs the dye mask, and animates the UI text.

Write it as one HTML file with inline CSS and inline JavaScript, no frameworks, no build step.

---

## 1. Media (use these exact URLs)

All images are served through the images.higgs.ai resizer at 1920 px wide, WebP, quality 85. All clips are 1920×1080, 25 fps, H.264 MP4, served with \`Access-Control-Allow-Origin: *\` (CORS is required because frames are copied into canvases). Load every image and video with \`crossOrigin = "anonymous"\`.

| Key | What it shows | URL |
|---|---|---|
| hero | Hero plate: the woman (long wavy brown hair worn open, butter-yellow cardigan over a white collared blouse, long blue denim skirt, white socks, red Mary-Jane shoes) sitting cross-legged on top of two thick golden pancakes with honey drips and a pat of butter, on a cream plate, 3/4 high studio angle, flat cream background. This is also the first frame of clip 1. | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261201_064826_180e5be9-7b69-4397-b0bd-d42953e9bc8b.png&w=1920&q=85 |
| honey | Straight front view of the empty two-pancake stack with honey (end frame of clip 1, start of clip 2; also the honey dye state). | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261201_064900_a814f648-5361-4144-8702-5565b0a058fe.png&w=1920&q=85 |
| vanilla | Same front view, pixel-aligned with "honey": pale ivory pancakes with a thick vanilla cream glaze. | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261201_064938_9e351d09-258e-4b7c-bfef-c8ab63ce88c9.png&w=1920&q=85 |
| straw | Same front view, aligned: soft pink strawberry pancakes with pink strawberry syrup. | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261201_064942_0eb4000d-6ed7-41c4-87c4-7c9a757fc0c6.png&w=1920&q=85 |
| cocoa | Same front view, aligned: cocoa-brown pancakes with dark maple-chocolate syrup. | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261201_064946_f0d3ce72-1fae-423a-8000-889dd3cceae5.png&w=1920&q=85 |
| three | Front view of the three-pancake stack with honey (fallback for the "one more" beat). | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261201_064950_55427a9a-006f-4ddd-a99f-02659141874a.png&w=1920&q=85 |
| seated | The woman sitting front-facing on the three-pancake stack, legs hanging over the front, ankles crossed, hands planted on either side (fallback for the final beat). | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261201_065031_edb169b4-37d5-4e4e-bb5f-94a23adad1b4.png&w=1920&q=85 |
| clip 1 (float up) | 4.24 s, 106 frames. She lifts straight off the stack still cross-legged, her legs uncross and straighten as she rises, and she floats out through the top edge while the camera orbits from the 3/4 view to the straight front view. Use frames 0–105. | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261201_071946_40ed96f8-fbe7-46a9-96bd-b30b1275eb54.mp4 |
| clip 2 (grow) | 4.24 s. A third pancake drops from above onto the two-stack, squashes and settles (settled by frame 72; the rest is static). Use frames 0–72. | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261201_065031_63806a5c-4d8e-455c-b359-1b564cb85bdd.mp4 |
| clip 3 (return) | 4.24 s. The woman drops in from the top and lands sitting on the three-stack, bounces once and settles (settled by frame 70). Use frames 0–70. | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261201_065112_8bec2082-ad59-4ac7-9821-9ae353a54f5c.mp4 |

Every frame and still shares the same 1920×1080 frame space; all scene coordinates below are in that space.

## 2. Fonts

Two Google fonts, latin subset, \`font-display: swap\`:

- **Anton** 400 (ultra-condensed heavy grotesk) for the wordmark, all giant uppercase headlines, prices and the cart title. WOFF2: https://fonts.gstatic.com/s/anton/v27/1Ptgg87LROyAm3Kz-C8.woff2
- **DM Sans** variable, weights 100–1000 (one file), for everything else. WOFF2: https://fonts.gstatic.com/s/dmsans/v17/rP2Yp2ywxg089UriI5-g4vlH9VoD8Cmcqbu0-K4.woff2

(Equivalent: \`https://fonts.googleapis.com/css2?family=Anton&family=DM+Sans:wght@400;500;600;700&display=swap\`.)

## 3. Colour tokens and head

Title: "STACKS · Buttermilk pancakes". Viewport meta \`width=device-width,initial-scale=1\`.

| Token | Value | Use |
|---|---|---|
| --bg | #FAF2D8 | Page and stage colour; it is sampled from the clips' own flat background so the canvas edges disappear |
| --head | #B8501A | Toasted orange: wordmark, headlines, prices, buttons, badge, hotspots, cart count |
| --ink | #3F2E12 | Body text, nav text, swatch ring |
| --muted | #8A7A5C | Eyebrows, price sub-lines, cart variant lines |
| --paper | #FFFBEF | Cart drawer and hotspot pill background |
| --ease | cubic-bezier(.25,.75,.2,1) | Soft glide for all UI moves |
| canvas BG | #FAF2D8 / rgba(250,242,216,·) | Canvas fill, feathering and dimming |

Reset: \`* { box-sizing: border-box; margin: 0; padding: 0 }\`. Body: background --bg, colour --ink, DM Sans, antialiased, \`overflow-x: hidden\`. Buttons: inherit font and colour, no background or border, pointer cursor.

## 4. Scaling system

One design unit \`--u = min(100vw / 1440, 100vh / 900)\` (the layout is drawn on a 1440×900 frame). Below 820 px wide, or whenever the viewport is portrait (\`max-aspect-ratio: 1/1\`), \`--u = 100vw / 430\` and the small-screen overrides in section 8 apply.

## 5. Structure (DOM order)

- \`section#story\`: \`position: relative; height: (TOTAL + 1) × 100vh\`, where TOTAL = 11.35 screens (set from JS as the CSS variable \`--screens = 12.35\`).
  - \`div#stage\`: \`position: sticky; top: 0; height: 100vh; width: 100%; overflow: hidden\`.
    - \`canvas#scene\`: absolute, fills the stage, \`display: block\`, aria-hidden. Drawn at devicePixelRatio (capped at 2).
    - \`header.nav\`: absolute top, z-index 20, flex space-between, padding 22u top/bottom × 40u left/right.
      - Wordmark link "STACKS": Anton 34u, letter-spacing .01em, colour --head, line-height 1, href "./".
      - Cart button "CART" + count badge: DM Sans 600, 17u, letter-spacing .08em, gap 10u. The badge is a 28u-tall pill (min-width 28u, radius 99px) in --head with white 14u/600 text, starting at 0. On every add it scales to 1.25 for 300 ms (transition .45s --ease).
      - The navbar has only these two items (no centre links).
    - Four beat layers (\`.beat\`, absolute, inset 0, z-index 10, \`pointer-events: none\` unless \`.on\`). Each animated child has class \`.fx\`: hidden state is opacity 0 + translateY(14u); \`.on\` state is opacity 1 + no transform; transitions are opacity .3s ease-out and transform .5s --ease, with stagger classes d1/d2/d3 adding 0.05/0.10/0.15 s delay when turning on. See section 6.
  - After the story: \`div.veil\` (cart overlay) and \`aside.drawer\` (cart).

### Shared text styles

- \`.eyebrow\`: DM Sans 600, 15u, letter-spacing .14em, uppercase, --muted.
- \`.copy\`: DM Sans 400, 17.5u, line-height 1.32, --ink.
- \`.big\`: Anton 400, uppercase, --head, line-height .93, letter-spacing .005em.

### Beat 0 — hero (\`data-beat="hero"\`, on at load)

- \`.hero-top\`: absolute, centred horizontally (left 50%, translateX(-50%)), top 50u, width 560u, centred text.
  - Eyebrow: "STACKS · BUTTERMILK PANCAKES".
  - Copy (margin-top 12u, d1): "Two thick buttermilk rounds, slow-cooked on cast iron. Pour on the honey, sit back, stay a while."
- \`h1.big.hero-head\` (aria-label "Hard to say no to."): absolute, left/right 0, bottom 22u, centred, font-size 112u. Two masked lines, "HARD TO" and "SAY NO TO.". Each line is a block with \`overflow: hidden\`, line-height 1.08, padding-top .02em, margin-bottom −.12em; its inner span starts at translateY(105%) and rises to 0 over 1 s with --ease when the html element gets class \`loaded\` (line 2 delayed 0.08 s). When the hero beat turns off, the spans drop back to 105% in 0.45 s with no delay (and rise again on scroll-back).
- Scroll badge (button, aria-label "Scroll down", d2): absolute left 40u, bottom 36u, 128u square, grid-centred. An SVG (viewBox 0 0 120 120) with text on a circle path of radius 47 centred at 60,60: "ONE MORE BITE · SCROLL · ONE MORE BITE · SCROLL ·" in DM Sans 700, 10.6px, letter-spacing .16em, fill --ink, rotating 360° every 14 s linear, infinite. In the middle a 56u circle in --head holding a white down-arrow (stroke 2.2, round caps: a vertical line from 12,5 to 12,19 and a chevron 6,13 → 12,19 → 18,13 in a 24 viewBox, drawn at 44% size). On hover the circle scales to 1.08 (.5s --ease). Clicking smooth-scrolls to the start of the "turn" beat.

### Beat 2 — "YOUR TURN." (\`data-beat="turn"\`)

- \`h2.big.title\`: "YOUR TURN.". The \`.title\` style is absolute, left/right 0, bottom 26u, centred, font-size 112u.

### Beat 3 — the double (\`data-beat="two"\`)

- \`.beat-top\` (absolute, centred, top 72u, width 520u): eyebrow "STACKS · THE DOUBLE"; copy (d1) "Two buttermilk rounds, butter on top. Pick a syrup and watch it soak right through."
- \`.price\` (d1): absolute right 40u, top 84u, right-aligned. Number "€12.90" in Anton 46u --head, line-height 1; sub-line "PER STACK · SERVES ONE" in DM Sans 13u --muted, margin-top 6u, letter-spacing .04em.
- \`.swatches\` (d2, role group, label "Syrup"): absolute left 40u, vertically centred, column, gap 14u. Four 30u round buttons with these fills and labels: #F2C13F Honey (pressed at start), #E9D9C6 Vanilla cream, #F4ACBB Strawberry, #8D5433 Cocoa maple. Hover scales to 1.12 (.45s --ease). The pressed swatch shows a 1.5px --ink ring set 6u outside the circle; the ring fades in from scale .8 (opacity .3s, transform .45s --ease). \`aria-pressed\` tracks the current syrup.
- ADD button (d3): absolute right 40u, bottom 40u, 72u circle in --head, white DM Sans 700 13u, letter-spacing .1em, "ADD"; hover scale 1.07.
- Title: "STACKS TWO.".

### Beat 5 — one more (\`data-beat="more"\`)

- \`.beat-top\`: eyebrow "STACKS · THE TRIPLE"; copy "A third round, dropped on warm. Same honey, more of it. No regrets, no leftovers."
- \`.price\`: "€16.40" / "PER STACK · SERVES ONE, BARELY".
- Three hotspot buttons (d2), 30u hit areas centred on their point, each showing a 12u --head dot with a 5u ring of rgba(184,80,26,.22); hover or active scales the dot to 1.25 (.4s --ease). Labels: Top pancake, Middle pancake, Bottom pancake.
- \`#pill\`: absolute, \`translate(-50%, -100%)\`, background --paper, 1px border rgba(63,46,18,.25), radius 99px, padding 6u × 14u, DM Sans 600 13u, letter-spacing .06em, uppercase, nowrap, z-index 12. Hidden state: opacity 0 and 6u lower; shown: opacity 1 (.25s) gliding up (.45s --ease).
- ADD (d3) and title "ONE MORE.".

### Beat 7 — told you (\`data-beat="told"\`)

- \`.price\` (d1) "€16.40" / "PER STACK · SERVES ONE, BARELY"; ADD (d2).
- Title with class \`sm\` (font-size 92u): "TOLD YOU. HARD TO SAY NO TO." On small screens it breaks after "TOLD YOU." (a \`<br>\` that is only displayed on small screens).

### Cart

- \`.veil\`: fixed full screen, rgba(184,80,26,.18), opacity 0 → 1 (.45s ease) when \`body.cart-open\`; clicking it closes the cart.
- \`.drawer\` (aria-label "Cart"): fixed right, full height, width min(420px, 92vw), background --paper, z-index 41, padding 28px 28px 24px, flex column. Closed at translateX(102%); opens to 0 over .65s cubic-bezier(.3,0,.15,1).
  - "CART" in Anton 34px --head; a close button "✕" (36px, 22px glyph) at top 24px / right 20px.
  - Items list (flex 1, margin-top 22px, scrolls): when empty, "Nothing on the plate yet." (15px --muted, padding 18px 0). Each row is a grid of 64px thumb / text / price, gap 14px, padding 14px 0, bottom border 1px rgba(63,46,18,.14). Thumb: 64px square, radius 10px, --bg background, the matching still as \`background-size: 330% auto; background-position: 50% 64%\` (a crop of the stack). Name DM Sans 700 14px letter-spacing .04em; variant 13px --muted; price 700 14px.
  - Total row: "TOTAL" and the sum, 700 16px, padding 16px 0.
  - Checkout: full width, 52px tall pill in --head, white 700 14px, letter-spacing .1em, "CHECKOUT".
  - Escape closes it; the nav CART button opens it.
- Adding from "two" pushes { STACKS TWO, "<syrup name> · 2 rounds", €12.90, thumbnail = the current syrup still }. Adding from "more" or "told" pushes { STACKS ONE MORE, "Honey · 3 rounds", €16.40, thumbnail = "three" }. Every add re-renders the list, updates the total (two decimals, € prefix), bumps the count badge and opens the drawer.

## 6. The scroll story (the core logic)

### Segments

The story is a list of segments measured in screens of scroll; the scroll progress \`target\` runs from 0 to TOTAL as the page scrolls from the top of \`#story\` to its end (\`target = clamp(-storyTop / (storyHeight − innerHeight), 0, 1) × TOTAL\`).

| # | Key | Length (screens) | Range | What the stage shows |
|---|---|---|---|---|
| 0 | hero | 0.35 | 0 – 0.35 | hero still (or clip 1 frame 0) |
| 1 | c1 | 2.6 | 0.35 – 2.95 | clip 1 frames 0→105, scrubbed |
| 2 | turn | 1.0 | 2.95 – 3.95 | honey still (= clip 1 end) |
| 3 | two | 1.8 | 3.95 – 5.75 | honey still + dye compositing |
| 4 | c2 | 1.5 | 5.75 – 7.25 | clip 2 frames 0→72, scrubbed |
| 5 | more | 1.8 | 7.25 – 9.05 | clip 2 frame 72 held (fallback: "three" still) |
| 6 | c3 | 1.4 | 9.05 – 10.45 | clip 3 frames 0→70, scrubbed |
| 7 | told | 0.9 | 10.45 – 11.35 | clip 3 frame 70 held (fallback: "seated" still) |

Inside a clip segment the frame is \`round(p × lastFrame)\` with \`p = (shown − segStart) / segLength\`.

### Smoothing

A displayed value \`shown\` follows \`target\` every animation frame with an exponential lerp: \`shown += (target − shown) × (1 − e^(−dt / 150 ms))\` (dt capped at 64 ms); it snaps when the gap is below 0.0005. Frames are chosen from \`shown\`, so scrubbing glides softly; beat visibility is chosen from \`target\` so the text reacts at once. With reduced motion the factor is 1 (no lag).

### Which UI beat is on (state toggles, fully reversible)

Exactly one beat layer has \`.on\` at a time (or none between beats), computed from \`target\`:

- hero while target < c1 start + 10% of c1 (the text leaves as soon as she starts lifting off);
- turn from c1 end − 6% of c1 until turn end − 25% of turn;
- two from turn end until c2 start + 8% of c2;
- more from c2 end − 4% of c2 until c3 start + 8% of c3;
- told from c3 end − 8% of c3 onward;
- otherwise none (clean stage during the clips).

Turning a beat off hides the hotspot pill. Scrolling back up replays everything in reverse because it is all state, not one-shot timelines.

### Frame cache (smooth two-way scrubbing)

AI clips seek badly, so each clip is decoded once at load and every frame is kept as a JPEG blob:

- Cache width CW = clamp(round(max(innerWidth, innerHeight × 16/9) × min(2, devicePixelRatio)), 854, 1280) (cap 960 below 700 px wide); CH = CW × 9/16.
- For each clip in order (clip 1, then 2, then 3): create a muted, playsinline, \`crossOrigin="anonymous"\` video, play it at 1×, and in \`requestVideoFrameCallback\` draw the current frame into a CW×CH canvas and \`toBlob('image/jpeg', 0.88)\` into slot \`round(mediaTime × 25)\`. Each blob becomes an \`Image\` (object URL) that is pre-decoded with \`img.decode()\` before it is used, so drawing never waits on a decode. Stop when mediaTime × 25 ≥ lastFrame + 0.5 or the video ends; then re-seek any empty slot (\`currentTime = (n + 0.5) / 25\`, await \`seeked\`, grab) and release the video. Without requestVideoFrameCallback, seek every frame. A 20 s safety timer forces the fill pass.
- Sub-frame blending (the key to a butter-smooth scrub): the frame position is fractional, f = p × lastFrame. Draw frame floor(f) (or the nearest decoded frame within ±11), then draw frame floor(f)+1 on top with globalAlpha = f − floor(f). Because \`shown\` glides continuously, the picture dissolves smoothly between the clip's 25 fps frames instead of stepping. If nothing is decoded yet, draw the clip's start still (p < .5) or end still.
- Stills load in parallel at start ("hero" first; when it loads, add class \`loaded\` to the html element on the next frame, with an 1800 ms failsafe).

### Placing the 1920×1080 frame on screen

The canvas is filled with #FAF2D8, then every frame is drawn into a rectangle R:

- Landscape (width/height ≥ 1.15 and width > 820): scale s = 0.92 × innerHeight / 1080; R is centred horizontally and its top is \`(H − h)/2 − 0.035 × H\` (lifted 3.5% to leave room for the bottom headline).
- Otherwise (portrait/phones/tablets): s = min(W × k / 1920, H × 1.05 / 1080) with k = 2.45 below 600 px wide and 1.95 above; R is centred in both directions.
- Edge feathering so the frame melts into the page: when the frame's left/right edges are on screen, draw a horizontal gradient from #FAF2D8 to transparent over 20% of R's width at each side; when its top/bottom edges are on screen, a vertical gradient over 8% of R's height.

### The dye (beat 3)

While the stage is between the start of "turn" and the start of c2 and a non-honey syrup is chosen or a dye is animating, draw the syrup stills instead of the video frame:

- Clicking a swatch starts a 760 ms transition from the current syrup (or, mid-transition, whichever side is past halfway) to the new one with a random seed.
- Base: draw the "from" still. Mask: on an offscreen canvas one third of R's size, draw a filled white blob centred at (50%, 60%) of the frame (the stack's centre) through a blur filter of max(2, 1.2% of the mask width) px. The blob is a closed 72-point polar shape: radius r = 0.185 × maskWidth × e, where e = t × (1.15 − 0.15 t) (almost linear), and per angle a the radius is multiplied by 1 + 0.16 sin(5a + seed + 5t) + 0.09 sin(9a − 1.7 seed − 3.4t) + 0.05 sin(14a + 0.6 seed); x is stretched ×1.25 and y ×0.9. Draw the "to" still into a second offscreen canvas the size of R, keep it only where the mask is (\`destination-in\`), and draw that over the base. Measured against the reference this gives a small central blob at ~0.27 s, most of the stack at ~0.46 s and full coverage at ~0.67 s.
- When the stage scrolls 0.02 screens into c2, the syrup resets to honey (the honey clip continues the story), and the swatches reset.

### Hover dimming (beat 5)

Pancake bands on clip 2's settled frame (frame-space y): top 360–578, middle 578–688, bottom 688–800, across x 680–1245. Hotspot dots sit at (1112, 470), (770, 640) and (1150, 752), mapped to screen through R and repositioned every render. Hovering a band on the canvas (or hovering/tapping a hotspot) makes it active: the pill shows above the band at its centre x and top y + 6 with "FRESH OFF THE GRIDDLE", "BUTTERMILK ROUND" or "HONEY SOAKED", and a dimming value eases towards 1 by 18% per frame. Dimming paints rgba(250,242,216, 0.55 × dim) over the stack region (frame x 540–1385, y 330–860) except the active band (an even-odd clip), so the other two pancakes wash out. Leaving the canvas or the hotspot eases it back to 0.

### Render loop

One requestAnimationFrame loop updates \`shown\`, sets the beat, applies the honey reset, and redraws only when something changed (scroll, a decoded frame arriving, a dye or dim animation still running).

## 7. Load and entrance

- The hero beat is on from the start, so its eyebrow, copy and badge are visible (they only animate when the beat toggles).
- The headline lines rise from their masks over 1 s (--ease, second line +0.08 s) once the hero plate has loaded.
- Clips cache in the background (clip 1 first). The page is usable at once; until frames arrive the stage shows the matching stills.

## 8. Small screens (≤ 820 px wide or portrait)

- --u = 100vw/430. Nav padding 16px 20px; wordmark 30px; cart text 14px; count badge 24px (12px text).
- Eyebrow 12px; copy 15px; \`.hero-top\` and \`.beat-top\` sit at top 72px with width calc(100vw − 40px).
- Hero headline and beat titles: font-size min(19vw, 104px), bottom max(28px, 4vh). The small title ("TOLD YOU." / "HARD TO SAY NO TO.") uses min(11vw, 64px) on two lines.
- Scroll badge 92px, at the right (right 18px) just above the headline: top = 100vh − max(28px, 4vh) − 2 × min(19vw, 104px) − 110px; inner circle 40px.
- Price block: bottom-right above the title (bottom = max(28px, 4vh) + min(19vw, 104px) + 22px, right 20px); number 30px, sub-line 11px.
- Swatches become a row at the right above the price (bottom = the same base + 92px), 28px circles, gap 12px.
- ADD: 60px, bottom-left at the price's height (left 20px), 11px label.
- Pill: 11px, padding 5px 11px.
- The stage uses the portrait placement from section 6, so the stack fills about 70–85% of the width, centred.

## 9. Reduced motion

\`prefers-reduced-motion: reduce\` turns off every CSS transition and animation (the badge stops spinning, the headline is shown without its rise), the scroll smoothing becomes instant, and no clips are cached: each beat shows its still (hero, honey, honey, three, seated), and the dye swap is a cut.

## 10. Acceptance checklist

- The stage stays pinned for the whole story and nothing scrolls sideways at 1440×900, 768×1024 or 390×844.
- Scrolling down from the hero: the text leaves, she lifts off still cross-legged, her legs straighten, she floats out of the top while the camera turns to the front view; "YOUR TURN." appears; then "STACKS TWO." with price, swatches and ADD.
- Each swatch soaks its flavour across the stack from the middle in about 0.7 s with a soft, wobbly edge; ADD opens the drawer with the chosen syrup's thumbnail, and the cart count bumps.
- Scrolling on: the syrup is honey again, a third pancake drops and settles, "ONE MORE." appears with €16.40; hovering a pancake dims the other two and shows its label.
- Scrolling on: she drops back in and sits on the three-stack; "TOLD YOU. HARD TO SAY NO TO." appears with the price and ADD.
- Scrolling back up replays every step in reverse with no jumps or stuck text.
- No console errors; all fonts and media load from the URLs above.`
  },
  {
    folder: 'infinity-zoom',
    title: 'Aeris Sky Homes — Infinite Dive',
    description: 'A single WebGL2 canvas that zooms forever through a ring of 33 photographs, each holding the next at half size in its exact middle, with no seams or cuts.',
    type: 'Page',
    tint: '#0d1420',
    prompt: `# AERIS Sky Homes: an endless dive through one ring of photographs

Build a single full-viewport page for an invented luxury residence brand, **AERIS Sky Homes**. The whole screen is one photograph that never stops moving inward. It starts above a rooftop infinity pool, goes through the penthouse room by room, out of its balcony across a valley to a hilltop villa, through the villa, down its garden to a glass pavilion on the water, through the pavilion's sea window, across open sea back to the city, up the tower, and arrives at the same rooftop pool again. There is no end and no cut: every picture holds the next one in its middle. A quiet interface sits over the picture. No real brands, no people.

## 1. The pictures

There are **33 square photographs**, all photoreal, all in warm golden-hour light. They are listed in the order of the dive. Picture *k* contains picture *k+1* at exactly half size in its exact middle (the middle half of every picture **is** the next picture, pixel for pixel), and the last picture contains the first. Use these exact files; do not generate or substitute others.

Each picture is one hosted master. Ask the image proxy for the size you need by changing only \`w\` (512, 1024, 2048 or 4096) and \`q\` in the URL. The 4096 px URL of every picture:

| # | Picture | What it shows | URL (4096 px) |
|---|---|---|---|
| 1 | Open Water | open sea at golden hour, a city tiny on a dead-level horizon | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103446_39e5a1bc-2fa3-48d5-aca2-a97e1a815f3c.c4e94cc146d2bd7587499732b90e3a48c6e6bf4eda81f4b94c1fbc11d1091133.png&w=4096&q=74 |
| 2 | The Bay | the bay: the skyline as a band across the middle, the tall tower in its centre | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103440_b28d0ac0-0910-4f65-b668-d4bead225635.ae3366e27f4bd0f5691e803b2db940b2de607c9ef66debcc00a132d3439c68eb.png&w=4096&q=74 |
| 3 | The Waterfront | the waterfront, the slender AERIS tower standing above everything else | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103431_99a9afa1-01cb-4840-aad7-826a42cbdca4.8d2575e36404ef67ab4c740df8fab43a4ab592e17fa60c5f0c61754a92151584.png&w=4096&q=74 |
| 4 | AERIS Tower | the upper half of the tower, its rooftop terrace at the top | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103423_26f27d31-ec6d-43d8-9693-74718fc3dc21.c0e8028a5e1a7932c7d5716afd6e325b214bf37e613ee9d7f902fdcbb1804e27.png&w=4096&q=74 |
| 5 | The Crown | drone view of the whole rooftop terrace: pool, glass pavilion, the tower's top floors below | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103415_609887b7-dde0-4583-a14b-ba58b7be63c7.449711641320bf42bdb79b0f42f47568b22911a3dcf154028de8af86e34eb3ae.png&w=4096&q=74 |
| 6 | Infinity Pool | the rooftop infinity pool running to a glass penthouse pavilion, decks, loungers, the city far below | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103409_1673393f-ca7b-43a8-9cc5-d94b67b36524.f72ce73207e157336b216f5620f437129ee5502d0bc4f8f82c28ac20f49ba471.png&w=4096&q=74 |
| 7 | Pool Pavilion | the pavilion's open glass doorway, the sky lounge inside | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_102504_9eb4d1f7-b5ce-4c86-b953-9b9d9f4c1b26.0bdd8a1a3b8a34791211c38c9187ba9813ba6709dd31009cb92053db315871e8.png&w=4096&q=74 |
| 8 | Sky Lounge | the penthouse sky lounge: two cream sofas, stone table, city through the side windows | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103401_c60a4fd1-b56c-4e70-b4ec-8f8d10eb5e78.6ba8af55c6b59d1142294bddb1b26efc7ab3b08b08db4339f8a65038553bf88e.png&w=4096&q=74 |
| 9 | Travertine Portal | a travertine portal in the lounge's end wall, the dining room through it | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103353_3d928954-7c51-4e5b-b69c-53a088732844.9291bd559803c3f14e9454d749180306ef620f1a8ecdb260d2c3c201a1647d3f.png&w=4096&q=74 |
| 10 | Dining Room | the dining room: long stone table, glass pendants, sunset city through the glass wall | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103346_2f9425fe-8f9f-4fcc-92c8-ff52e32a0fc5.b2d601c7813d50e33abe2983722ed2d3db7855a5495cd29c62c7b30975826580.png&w=4096&q=74 |
| 11 | Bronze Doors | bronze-framed glass double doors, the gallery corridor through them | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103341_d3c9bbae-afb7-4858-9d45-0d2966f5a494.77e889da7fa02ef020ce490799f7c168d77b41a7539742dfbf83355dbeee3329.png&w=4096&q=74 |
| 12 | The Gallery | the gallery corridor: wood panelling, textured stone, sculptures in lit niches | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103334_00750ec4-99ed-4b5e-a538-550060a67502.041b258acf4a373dfbe53c5ac44a654dcd80383d29c7939abf345519b40901ad.png&w=4096&q=74 |
| 13 | Library Door | a stone-framed doorway at the end of the gallery, the library through it | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103328_5a5f7ff9-f244-4e6d-9875-728ec5388c05.0cb20612a8c336cb197200088b1c3589f7fb6b522fa6355201a35a5516983d1f.png&w=4096&q=74 |
| 14 | The Library | the library: walnut shelves floor to ceiling, rolling ladder, two sofas | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103321_c14b5a5c-82b6-48a0-89d6-7f84708e7e04.aa8d0acc27b9dae373c13c542bed30a5aaaa5b69332244d10208d0fc60c47c49.png&w=4096&q=74 |
| 15 | Suite Door | a walnut doorway between bookshelves, the bedroom suite through it | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103315_e3640c3e-4a2e-4e6f-8254-16efdc1ff463.8716d8af271b7f31ae7de1345b2a7df5c90defc08410746e44b3bab85ce1bab1.png&w=4096&q=74 |
| 16 | Primary Suite | the primary suite: walnut panelling, low bed, lounge chair, open balcony doorway | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103307_a41621af-980c-4180-9232-e2fd9e3119e0.ed3c1bda28948abd99586c0602520bb8ad8cb91ae00aa2bba1f0ee631ba086dd.png&w=4096&q=74 |
| 17 | The Balcony | the balcony doorway with sheer linen curtains, the valley beyond | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103302_3256e3b1-c800-4a6c-95ad-eacaedc5b44b.6156a6d7066f14ce859f11559ab80dda1ee8d3b7ddbda19f96d7a60076e9e765.png&w=4096&q=74 |
| 18 | The Valley | a wide valley at golden hour: hills, vineyards, a river bend, a town's rooftops | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103255_4a21f703-5572-4505-aaba-5ab6333c00d9.27ef53e9b4199e349b17d9325b049ee646599e1fd6fa536185a6e09107a7c32a.png&w=4096&q=74 |
| 19 | The Hills | rolling hills, the villa on its hilltop, a cypress-lined drive, vineyards | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103249_5386266d-8f7e-4c97-94fc-b062cefcfa59.8faffc69f496e4debdd710671edc619532e9d0ffcf0af30af5cb6d4527b1ad4f.png&w=4096&q=74 |
| 20 | Hilltop Estate | the whole villa on its hill: wings, terracotta roofs, olive and cypress trees, garden steps | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103243_ad090375-a654-4851-83b4-b26b90eb27a9.c20bc1fa80f64f1ad336ecccdf5310128a82e4bb437c0e94f17d511bcc4e274f.png&w=4096&q=74 |
| 21 | Villa Aeris | the villa's entrance front: open oak doors, arched windows, old olive trees | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103236_99475e3a-d4ab-47ca-9945-f4b21aafe62e.065f0039bffc1ab74730bf462418842af5a34e2fbae61f527a125293107a4569.png&w=4096&q=74 |
| 22 | Front Door | the front door wide open, lanterns, potted olive and lemon trees, the hall inside | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103223_6002d5b4-d51c-450c-87c1-44d5090bc5d4.9bc66429a612d621eb0c41221100b8027d8db0231bfbf6056d632f6ca8e9207c.png&w=4096&q=74 |
| 23 | Entrance Hall | the entrance hall: limestone floor, stone stair with iron balustrade, hanging lanterns | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103216_3b404b5b-581b-417d-a05a-26545aa2f8bb.563cae22dc1bdb146848414e5136f84b815a9878b2091c7c6bc916b8740cb5e0.png&w=4096&q=74 |
| 24 | Courtyard Door | a tall stone doorway with heavy wooden leaves, the courtyard through it | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103209_4170fd84-8e5c-47c9-b789-1f2d154d103a.f2e0f08b4230f4dbc7b8fc250295c9d88495baaddfd53a725369554cf5bc02b4.png&w=4096&q=74 |
| 25 | The Courtyard | the courtyard: reflecting pool with stepping stones, olive trees, stone arches | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103203_50a076f1-d8f7-40e4-ab36-0eb82f5fdbc9.116cbbde90a17ede5704100456896343237b0cda7696310feb04d9e04f9975c5.png&w=4096&q=74 |
| 26 | The Loggia | a limestone loggia opening with jasmine and iron lanterns, the garden salon inside | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103155_bc51a92b-9f5f-4af0-9fc6-84abfc30e1ca.24a7e1cea248c88bd56419b7619ce1db324349720799128b47a9a1898e0b1fa9.png&w=4096&q=74 |
| 27 | Garden Salon | the garden salon: vaulted plaster ceiling, cream sofas, travertine table, open steel doors | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103149_9c415bc5-709e-42e1-9ad3-5266a1a14cc6.cec9755c9e7b73f9212092dbbc0716c591380b7ea6d1a1d7aed4cff9d0ad6225.png&w=4096&q=74 |
| 28 | Garden Doors | steel-framed glass doors folded open onto the garden | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103140_fce451c0-31d1-43c6-899f-b186b84224e3.b6b486a4dd3f5e09b0985d77506799e516b8871ada3a991c752678b0677158b7.png&w=4096&q=74 |
| 29 | Terraced Garden | the terraced garden: stone steps down to the water, bougainvillea, lavender, cypress | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103134_58cdac9d-4ee1-404d-9d77-da1eec44a0b5.cfa4454e6b5afeddc7d0ca0f7b2fd783ac703d8846c7531c5803181ab0788e46.png&w=4096&q=74 |
| 30 | The Jetty | a lantern-lit timber jetty over calm water to a glass pavilion | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103127_bb602cee-b9e9-4d89-9923-d93125f25a0b.75fd6e7123b61ba4f43dd4548837cf87a5461c4262b8e910d0c0fc5a32b55060.png&w=4096&q=74 |
| 31 | Water Pavilion | the pavilion's open sliding doors, its lounge inside | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103116_5b7a60c4-e3a1-4f13-82fc-37c5a6da17fd.afd28714cdcf654ce94fcc08e1f121975f0492bdcc64ee5e22f49a1d8c8ed594.png&w=4096&q=74 |
| 32 | Pavilion Lounge | the over-water pavilion lounge: timber ceiling, linen sofas, a square sea window | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103107_57e9046f-b610-4bb7-9c04-b3913e47664c.b7fd69581b6795aa6e08d328111a4aa018e06a529704855abd447603fa5b6a41.png&w=4096&q=74 |
| 33 | Sea Window | the timber-lined sea window close up; through it, open sea and the city on the horizon (picture 1 again) | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_103100_88dafdaa-1c9d-4ecd-a103-c126598e53c1.64513799efced4d90c8377d5a497ba892f84b488a6851ee64127e6a07b6501ae.png&w=4096&q=74 |

Sizes and quality used by the page: 512 px at quality 72, 1024 px at 80, 2048 px at 78, 4096 px at 74; always \`output=webp\` and \`default=1\`. Total: 33 pictures, 132 URLs. The small card thumbnail uses the 512 px URL of the picture it names.

## 2. How the zoom is drawn

- One canvas fills the viewport (fixed, behind everything), drawn with WebGL 2 in a single pass: every screen pixel is taken from the one picture that shows there, and only inside a soft edge are two blended, so the cost does not grow with the number of pictures stacked. Background colour behind it while loading: \`#0d1420\`.
- Position is one real number **T**, counted in pictures. Write T = k + f, where k is a whole number and f is between 0 and 1. Picture k is drawn centred on the screen, enlarged by 2^f; picture k+1 is drawn over its middle at half that size; picture k+2 over that at a quarter. Three pictures always take part. Picture indices wrap around the ring, so T can grow or shrink forever.
- The pictures are square and cover the screen: at f = 0 the side of picture k equals the larger of the viewport's width and height. Everything zooms about the exact centre of the screen.
- The two pictures laid on top fade out at their edges over 3% of their side (smooth ease), so their borders never show. For the first one on top, that soft edge closes to nothing as f goes from 0.72 to 1 (smooth ease): at f = 1 it covers its square completely, which is exactly what the screen shows when k ticks over. Nothing changes on screen at the handover.
- Because every picture's middle is the next picture, there are no seams, no cross-fades and no cuts anywhere, in either direction.
- Sharpness: every picture is loaded at 512 px before the page opens (the loader's progress bar follows this). Around the current position the page then keeps better versions: 1024 px for pictures up to nine ahead and five behind (loaded one at a time, nearest first, dropped beyond thirteen away), and a sharp version for the picture on screen, the next three in the direction of travel and one behind. The sharp version is 4096 px when the canvas is wider than 1100 device pixels on a non-phone, 2048 px above 560, otherwise 1024. At most three sharp downloads run at once; sharp versions more than three pictures away are released (six for 2048). A better version fades in over the one shown in 0.45 s. Textures use mipmaps with trilinear filtering; the mip level is computed from the size the picture has on screen, with a bias of -0.5.
- Nothing may ever hold up a frame (the page must stay at a steady 120 frames per second on a 120 Hz screen). Large pictures (2048 and 4096 px) are therefore handed to the graphics card a strip at a time: 128 rows per frame for 4096 px, 256 rows for 2048 px (two strips per frame on 60 Hz screens). Their half-size mip level is then built in four bands on the following frames and the remaining levels in one more frame; a picture is only shown once it is complete. 4096 px textures are never thrown away but handed on to the next picture, and five of them are created while the loader is still up. While the dive moves faster than 1.4 pictures per second no sharp downloads are started; the 1024 px versions carry the view until it slows down. Sharp pictures that are still on their way but already more than four pictures behind are let go.
- A picture drawn larger than its file is firmed up: each texel is pushed away from the average of its four neighbours, never past the lightest or darkest of them (strength rises from 0 when one texel covers 0.7 screen pixels to a maximum of 1.4).
- Device pixel ratio is capped at 2, and lowered in quarter steps while the canvas would exceed 9.5 million pixels.
- Still water breathes: in the pictures named below, the water inside that picture's own ring is displaced by a fraction of a pixel in fine horizontal ripples that drift slowly, with a faint glint; it dies away toward both edges of the ring so the joins stay exact, and it is switched off for visitors who prefer reduced motion. Pictures and the water region of each (top edge as a fraction of the picture's height; half-width at that edge and how much it widens toward the bottom, as fractions of the width): Open Water (top 0.59, half-width 1.0, widening 0.0); The Bay (top 0.675, half-width 1.0, widening 0.0); The Waterfront (top 0.835, half-width 1.0, widening 0.0); Infinity Pool (top 0.735, half-width 0.24, widening 1.05).

## 3. Movement and input

- The dive opens at T = 4.1 and never stands still: left alone it drifts inward at 0.085 pictures per second.
- Wheel or trackpad: each wheel event adds a push to the speed of clamp(deltaY, -240, 240) x 0.0022 pictures per second (line and page wheel modes are converted to pixels first). Scrolling down dives in, scrolling up backs out.
- Drag on the picture (mouse or touch): every pixel dragged upward adds 0.008 to the speed, downward subtracts it. The cursor is a grab hand, a grabbing hand while dragging.
- Keys: Arrow Down / Page Down push +0.9, Arrow Up / Page Up push -0.9, Space pauses and resumes the drift.
- Speed is limited to 3.2 pictures per second either way. After a push the speed eases back to the drift exponentially (rate 1.6 per second while it is faster than the drift, 0.8 while slower). The drift keeps the direction of the last real push, so after scrolling back the dive keeps drifting backward.
- Clicking the first card gives a push of +1.5, which carries the dive about one picture further.
- Visitors who prefer reduced motion get no drift: the picture only moves when they scroll, drag or use the keys.

## 4. Interface (over the picture)

Fonts: **Marcellus** (400) for the wordmark only, **Poppins** (400, 500, 600, 700) for everything else. All text white unless noted. Two soft shades lie over the picture for legibility: from the top, \`rgba(8,14,26,.42)\` fading to nothing at 24% of the height; from the bottom, \`rgba(6,10,20,.6)\` fading to nothing at 44%.
- **Navigation**, top, padding 30 px above and 6.5vw at the sides: two links left ("Find Your Sky", "Get in Touch"), two right ("Global Residences", "View Projects"), Poppins 13 px / 500, gap between links clamp(18px, 3vw, 52px). On hover a 1 px white underline grows from the left in 0.5 s and leaves to the right.
- **Wordmark**, top centre: "AERIS" in Marcellus, clamp(30px, 3.1vw, 46px), letter-spacing 0.2em; under it "SKY HOMES" in Poppins 10 px / 600, letter-spacing 0.42em.
- **Chapter label and headline**, bottom left (left inset 4.2vw, bottom inset clamp(26px, 5.4vh, 56px)): a 28 px hairline and the chapter label in Poppins 12 px / 600, uppercase, letter-spacing 0.28em; 14 px below it the headline in Poppins 700, clamp(44px, 6.1vw, 104px), line-height 0.98, letter-spacing -0.035em, two lines, with a soft shadow \`0 2px 30px rgba(0,0,0,.22)\`.
- **Headline changes only when the chapter changes** (four times in the whole ring, see section 5), never per picture. On a change each line slides up out of its own clipped row (0.8 s, cubic-bezier(.77,0,.18,1), second line 60 ms later) while the label fades out; 0.82 s later the new lines slide up into place from below and the label fades back in.
- **Two white cards**, bottom right (right inset 4.2vw, same bottom inset, 16 px apart), radius 20 px, text \`#121418\`, shadow \`0 20px 50px -18px rgba(0,0,0,.45)\`, lifting 4 px on hover. Card one (min width 270 px) names the picture the dive reaches next: a 96 x 74 px thumbnail with 13 px radius, the word "NEXT" (10 px / 600, letter-spacing 0.22em, \`#9aa1ad\`), a title (15 px / 600) and one line (11 px, \`#6b7280\`), and a 24 px black round arrow button top right that nudges 3 px on hover; title and line swap with a quick fade when the next picture changes. Card two shows the camera's height: a number in 34 px / 600 with tabular figures followed by a small "m", and under it "above sea level" (12 px, \`#8b93a1\`); the number glides smoothly as the dive moves.
- **Height ruler**, right edge (2.1vw in, from 18vh to 30vh above the bottom): a 1 px white vertical line at 55% opacity with a tick every 10 m from 0 to 240 m (long ticks and labels "0 m", "60 m", "120 m", "180 m", "240 m" at every 60), and an 11 px white dot with a soft warm glow that rides the line at the current height.
- **Scroll hint**, bottom centre: a small outlined mouse with a dot that drops and fades every 1.6 s, and "SCROLL TO DIVE IN" (11 px / 600, letter-spacing 0.3em). It fades away at the first scroll, drag or key press.
- **Loader**: full-screen \`#0d1420\` with "AERIS" in Marcellus 40 px and a 160 px hairline that fills as the pictures arrive; it fades out over 1 s, then the navigation, headline, cards and ruler rise 16 px into place and fade in, staggered by 0.15 to 0.6 s (cubic-bezier(.16,1,.3,1)).

## 5. Chapters, card texts and heights

The headline and chapter label depend only on the chapter; the first card and the height readout follow the pictures.

| Chapter label | Headline (two lines) | Pictures |
|---|---|---|
| 01 · The Tower | Fall Into / the Sky | 1 to 17 |
| 02 · The Hills | Follow / the Light | 18 to 21 |
| 03 · The Villa | Every Door / Stands Open | 22 to 28 |
| 04 · The Shore | Arrive at / the Water | 29 to 33 |

| # | Card title | Card line | Height (m) |
|---|---|---|---|
| 1 | Open Water | The city on the horizon | 3 |
| 2 | The Bay | Skyline at golden hour | 14 |
| 3 | The Waterfront | Riverside promenade | 46 |
| 4 | AERIS Tower | 52 floors of sky homes | 150 |
| 5 | The Crown | Rooftop terrace, level 52 | 234 |
| 6 | Infinity Pool | Heated, 25 m, level 52 | 212 |
| 7 | Pool Pavilion | Sliding glass front | 212 |
| 8 | Sky Lounge | Double-aspect living | 212 |
| 9 | Travertine Portal | Lounge to dining | 212 |
| 10 | Dining Room | A table for twelve | 212 |
| 11 | Bronze Doors | Dining to gallery | 212 |
| 12 | The Gallery | Art corridor | 212 |
| 13 | Library Door | Bronze-edged stone | 212 |
| 14 | The Library | Walnut shelving | 212 |
| 15 | Suite Door | Library to suite | 212 |
| 16 | Primary Suite | West-facing bedroom | 212 |
| 17 | The Balcony | Open to the valley | 212 |
| 18 | The Valley | Hills beyond the river | 204 |
| 19 | The Hills | Vineyards and cypress | 168 |
| 20 | Hilltop Estate | Cypress-lined drive | 96 |
| 21 | Villa Aeris | Stone, oak and olive | 44 |
| 22 | Front Door | Oak, three metres tall | 42 |
| 23 | Entrance Hall | Limestone and iron | 42 |
| 24 | Courtyard Door | Hall to courtyard | 42 |
| 25 | The Courtyard | Reflecting pool | 42 |
| 26 | The Loggia | Jasmine and lantern light | 42 |
| 27 | Garden Salon | Vaulted plaster ceiling | 42 |
| 28 | Garden Doors | Steel and glass | 42 |
| 29 | Terraced Garden | Steps down to the water | 30 |
| 30 | The Jetty | Lantern-lit timber | 4 |
| 31 | Water Pavilion | Glass on the water | 3 |
| 32 | Pavilion Lounge | Timber and linen | 3 |
| 33 | Sea Window | Open to the horizon | 3 |

Between two pictures the height eases smoothly from one value to the next. The first card always shows the picture after the one that currently fills most of the screen.

## 6. Small screens

Below 980 px the scroll hint is hidden. Below 760 px the side links and the ruler are hidden, the wordmark stays centred, the headline becomes 12vw and sits 150 px above the bottom, and the two cards span the width at the bottom (20 px insets, 10 px apart; thumbnail 64 x 52 px, no arrow button, long card text ends in an ellipsis). The picture always covers the screen, portrait or landscape.`
  },
  {
    folder: 'smoothie-slider',
    title: 'Blendy — Smoothie Flavour Slider',
    description: 'Full-viewport pastel flavour slider: four smoothie flavours, a measured 970ms panel-wipe transition, parallax fruit and a cap-centred flavour word.',
    type: 'Page',
    tint: '#c2b0dc',
    prompt: `# Blendy — smoothie flavour slider hero: exact recreation prompt

Build a single-screen landing hero for a fictional smoothie brand called Blendy. It is a full-viewport product slider with four flavours: Berry, Kiwi, Banana and Strawberry. Each flavour floods the whole screen with one flat pastel colour. A huge white flavour word sits behind one centred smoothie bottle, and real fruit pieces float around the bottle at different depths, with two large blurred pieces in the bottom-left and top-right corners. A tiny white nav sits on top, a tracked "SHOP NOW" label at the bottom centre and thin arrows in the bottom corners. Changing flavour plays a measured panel wipe: the current slide is covered from its right edge towards the left while its content drifts left, and the next flavour's word, bottle and fruit slide in from the right with parallax. Everything must match the measurements below exactly. Use one HTML file with inline CSS and vanilla JavaScript, no frameworks and no build step.

## 1. Assets

All product imagery comes from four transparent PNG "cut-out sheets", one per flavour. Each sheet is 2048 × 2048 px with transparency, laid out as an invisible 2 × 2 grid: the top-left cell holds the bottle (with its two green leaves attached), and the other three cells hold three different fruit pieces. Load each sheet through the images.higgs.ai proxy as WebP. The exact URL form is \`https://images.higgs.ai/?default=1&output=webp&w=2048&q=85&url=\` followed by the URL-encoded original link.

| Flavour | Original sheet URL (transparent PNG, 2048 × 2048) |
|---|---|
| Berry | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_053958_8803e421-29b1-4c24-8efd-54cae3f479b4.png |
| Kiwi | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_053958_b5695e60-72da-4b5b-bfb7-a091d528af75.png |
| Banana | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_053958_6cf14029-4bce-4c9a-b9fc-1c5b185082e3.png |
| Strawberry | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_055135_cbfb5a8d-c52b-4358-a6ee-d941c6c42285.png |

So, for example, the Berry sheet is loaded from https://images.higgs.ai/?default=1&output=webp&w=2048&q=85&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261117_053958_8803e421-29b1-4c24-8efd-54cae3f479b4.png, and the other three follow the same pattern with their own file names.

Never slice the sheets into separate files. Every bottle and fruit piece is a CSS background crop of its sheet. These are the exact item boxes inside each sheet, as [x, y, width, height] in sheet pixels:

| Sheet | Item 0: bottle with leaves | Item 1 | Item 2 | Item 3 |
|---|---|---|---|---|
| Berry | 233, 60, 598, 917 | raspberry: 1209, 272, 569, 573 | blueberry: 265, 1230, 579, 572 | blackberry: 1192, 1192, 626, 641 |
| Kiwi | 217, 90, 610, 874 | kiwi round half: 1204, 257, 619, 601 | kiwi wedge: 250, 1197, 619, 522 | kiwi round slice: 1200, 1186, 633, 650 |
| Banana | 194, 76, 579, 873 | banana coin, angled: 1205, 228, 596, 597 | peeled banana chunk: 230, 1181, 624, 648 | banana coin, face-on: 1193, 1182, 646, 659 |
| Strawberry | 226, 88, 594, 887 | whole strawberry: 1190, 216, 561, 653 | strawberry half: 257, 1168, 604, 662 | whole strawberry, tilted: 1240, 1169, 632, 686 |

How to crop: to show item [bx, by, bw, bh] at a target width W (design px), use the scale s = W / bw. The element is W wide and bh × s tall. Its background-size is (2048 × s) by (2048 × s), and its background-position is (−bx × s, −by × s), with background-repeat no-repeat.

## 2. Fonts

Use Google Fonts, self-hosted as latin WOFF2 files with font-display swap.

| Family | Weight | Used for | Google Fonts source |
|---|---|---|---|
| Poppins | 500 | nav tabs, Cart, Register | https://fonts.gstatic.com/s/poppins/v24/pxiByp8kv8JHgFVrLGT9Z1xlFQ.woff2 |
| Poppins | 600 | SHOP NOW | https://fonts.gstatic.com/s/poppins/v24/pxiByp8kv8JHgFVrLEj6Z1xlFQ.woff2 |
| Poppins | 700 | the giant flavour word | from https://fonts.googleapis.com/css2?family=Poppins:wght@700 (latin subset) |
| Baloo 2 | 800 | the "Blendy" logo | https://fonts.gstatic.com/s/baloo2/v23/wXK0E3kTposypRydzVT08TS3JnAmtdiayppo_lc.woff2 |

The body font stack is Poppins, then system-ui, then sans-serif. All text is pure white #FFFFFF and antialiased.

## 3. Head and colour tokens

The page title is "Blendy — Real fruit smoothies". Use a standard viewport meta (width=device-width, initial-scale=1). html and body are 100% tall with overflow hidden (the page never scrolls), and body background is #C2B0DC. body has touch-action pan-y so horizontal swipes reach the script.

| Flavour | Backdrop colour | Word |
|---|---|---|
| Berry | #C2B0DC (soft lilac) | Berry |
| Kiwi | #B4D58A (soft mint green) | Kiwi |
| Banana | #F3DA8A (butter yellow) | Banana |
| Strawberry | #F2AFC0 (pastel strawberry pink) | Strawberry |

Every small UI text element carries the text-shadow 0 1px 6px rgba(90,70,40,0.18), so the white stays legible on the yellow and pink backdrops.

## 4. Scaling system

Everything inside a slide is drawn on one 1440 × 900 design frame. One unit, --u, is set on the root element by script: u = min(viewportWidth / 1440, viewportHeight / 900). The frame is 1440u wide and 900u tall and centred in the viewport (left = 50% − 720u, top = 50% − 450u + fy, where fy is 0 on desktop). The backdrop colour fills the whole viewport outside the frame, so fitting rather than covering never shows an edge.

The nav and bottom controls do not use --u. They use their own unit, --n = clamp(0.5px, min(100vw / 1440, 100vh / 900), 1.3px), and are pinned to the viewport edges.

## 5. DOM and desktop measurements

A fixed full-viewport stage (overflow hidden, user-select none) holds four stacked slide sections, one per flavour. Each section is absolutely positioned at inset 0 with overflow hidden and its flavour backdrop colour. Each slide holds one frame, and the frame holds five full-size layers in this stacking order (bottom to top): word, shadow, bottle, fruit, corner. Each layer moves as a unit during transitions.

### 5.1 The flavour word (word layer)

The word is centred horizontally across the 1440-wide frame, set in Poppins 700 with line-height 1, white-space nowrap and pure white. Its size is computed by script:

- Default size is 445 design px with letter-spacing 0.005em. At that size the cap height is 0.698 × 445 ≈ 311 px.
- If the word's ink width at 445 px would exceed 1330 design px, letter-spacing changes to −0.035em and the size becomes the largest that makes the ink width 1400 design px (capped at 445). Ink width is measured with a canvas measureText of the word in 700-weight Poppins at 100 px, using actualBoundingBoxLeft + actualBoundingBoxRight.
- Vertical placement keeps every word centred on the same cap line: baseline = 403.5 + 0.698 × F / 2, and the element's top = baseline − 0.85 × F (0.85em is Poppins' baseline offset at line-height 1).
- At 1440 × 900 this gives Berry and Kiwi at 445 px (box top 181), Banana at about 372 px (box top 217) and Strawberry at about 257 px (box top 275).

### 5.2 Floor shadows (shadow layer)

There are four soft ellipses, the same on every slide. Each is a radial-gradient (closest-side) from rgba(60,40,80,0.22) to transparent, with border-radius 50% and a blur of 4u. The values are centre x, centre y, width, height in design px:

| Shadow | cx | cy | w | h |
|---|---|---|---|---|
| under left fruit | 345 | 650 | 170 | 24 |
| under bottle | 720 | 708 | 320 | 30 |
| under right fruit | 1318 | 638 | 160 | 22 |
| under bottom-right fruit | 1045 | 760 | 150 | 22 |

### 5.3 Bottle (bottle layer)

Each bottle is item 0 of its sheet, placed at left x, top y and width w in design px, with height following the sheet ratio. The bottle never bobs.

| Flavour | x | y | w |
|---|---|---|---|
| Berry | 518 | 138 | 372 |
| Kiwi | 504 | 135 | 403 |
| Banana | 512 | 135 | 383 |
| Strawberry | 512 | 135 | 386 |

### 5.4 Fruit pieces (fruit and corner layers)

Each slide has seven pieces: five sharp mid-size ones in the fruit layer and two large blurred ones in the corner layer (filter blur 9u). The columns are the sheet item, left x, top y, width in design px, base rotation in degrees, and whether the outer element is mirrored with scaleX(−1).

Berry:

| Piece | Item | x | y | w | Rotation | Mirror | Layer |
|---|---|---|---|---|---|---|---|
| blueberry, top-left | 2 | 383 | 178 | 104 | 0 | no | fruit |
| blackberry, upper right of the bottle | 3 | 960 | 232 | 118 | 0 | no | fruit |
| raspberry, mid-left | 1 | 295 | 478 | 129 | −8 | no | fruit |
| raspberry, far right | 1 | 1247 | 455 | 123 | 15 | no | fruit |
| blueberry, lower right | 2 | 968 | 590 | 110 | 30 | no | fruit |
| raspberry, blurred, bottom-left corner | 1 | −15 | 590 | 255 | 0 | no | corner |
| blackberry, blurred, top-right corner | 3 | 1282 | 40 | 200 | 0 | no | corner |

Kiwi:

| Piece | Item | x | y | w | Rotation | Mirror | Layer |
|---|---|---|---|---|---|---|---|
| wedge, top-left | 2 | 376 | 170 | 144 | −150 | yes | fruit |
| round slice, upper right | 3 | 960 | 228 | 152 | 0 | no | fruit |
| round half, mid-left | 1 | 303 | 460 | 168 | 0 | no | fruit |
| wedge, far right | 2 | 1187 | 462 | 148 | −25 | no | fruit |
| wedge, lower right | 2 | 946 | 606 | 150 | 10 | yes | fruit |
| round half, blurred, bottom-left corner | 1 | −10 | 575 | 260 | 0 | no | corner |
| round slice, blurred, top-right corner | 3 | 1285 | 30 | 200 | 0 | no | corner |

Banana:

| Piece | Item | x | y | w | Rotation | Mirror | Layer |
|---|---|---|---|---|---|---|---|
| angled coin, top-left | 1 | 387 | 147 | 123 | 0 | no | fruit |
| chunk, upper right | 2 | 970 | 223 | 136 | −10 | yes | fruit |
| face-on coin, mid-left | 3 | 298 | 483 | 132 | 15 | no | fruit |
| chunk, far right | 2 | 1245 | 462 | 150 | 20 | no | fruit |
| face-on coin, lower right | 3 | 950 | 582 | 130 | −12 | no | fruit |
| face-on coin, blurred, bottom-left corner | 3 | 0 | 585 | 235 | 0 | no | corner |
| angled coin, blurred, top-right corner | 1 | 1280 | 30 | 190 | 0 | no | corner |

Strawberry:

| Piece | Item | x | y | w | Rotation | Mirror | Layer |
|---|---|---|---|---|---|---|---|
| whole, top-left | 1 | 372 | 142 | 128 | 0 | no | fruit |
| half, upper right | 2 | 955 | 225 | 117 | 20 | no | fruit |
| tilted whole, mid-left | 3 | 290 | 455 | 140 | −10 | no | fruit |
| tilted whole, far right | 3 | 1250 | 432 | 135 | 15 | no | fruit |
| half, lower right | 2 | 962 | 558 | 146 | −15 | no | fruit |
| whole, blurred, bottom-left corner | 1 | −10 | 555 | 245 | 0 | no | corner |
| whole, blurred, top-right corner | 1 | 1285 | 35 | 200 | 20 | no | corner |

Each piece is an outer element (position, size, optional mirror) that holds an inner element, which carries the background crop and the idle bob animation. The base rotation is applied inside the bob, so the mirror and the rotation never fight.

### 5.5 Nav (fixed UI, --n units)

The UI layer is fixed at inset 0 with z-index 10 and pointer-events none. Only links and buttons take pointer events, and they have no background, no border, white text and an inherited font.

- **Header row:** from 50n to the left and right edges, 26n from the top, 50n tall, flex with items centred vertically.
- **Logo:** "Blendy" in Baloo 2 800 at 51n, letter-spacing −0.02em, line-height 1, linking to #. At 1440 wide it measures about 156 × 51 px at x 50, y 26.
- **Flavour tabs:** absolutely centred in the header (left 50%, translateX −50%), flex with gap 88n, in Poppins 500 at 21n. The buttons read Berry, Kiwi, Banana, Strawberry, each with 6n vertical padding. At 1440 wide their left edges sit at 440, 583, 713 and 884 px.
- **Underline:** one 2 px white bar with 2 px radius, absolutely positioned 2n below the tab row. It always takes the active tab's width and its offsetLeft as translateX, and moves over 0.6 s with cubic-bezier(0.65, 0, 0.35, 1) on both transform and width. The active tab gets aria-current true.
- **Account links:** pushed to the right with margin-left auto, flex with gap 22n, in Poppins 500 at 21n: "Cart", a "|" separator at 0.9 opacity, then "Register".

### 5.6 Bottom controls (fixed UI)

- **SHOP NOW:** a link centred horizontally (left 50%, translateX −50%), 36n from the bottom, in Poppins 600 at 21n with letter-spacing 0.2em, and 10n × 16n padding. At 1440 × 900 its box is about 181 × 51 px at y 813.
- **Arrows:** a previous button 36n from the left and a next button 36n from the right, both 30n from the bottom. Each is 52n square with its icon centred. The icons are 28n square SVGs in a 28 × 28 viewBox, white stroke 2 with round caps and joins. The previous arrow is the path M24 14H4 M12 6l−8 8 8 8, and the next arrow is M4 14h20 M16 6l8 8−8 8. Their aria-labels are "Previous flavour" and "Next flavour".

## 6. Idle motion

Every fruit piece (not the bottle) bobs forever: an alternate infinite ease-in-out keyframe from translateY(−7u) with rotate(base − 3°) to translateY(+7u) with rotate(base + 3°). Each piece gets a random duration between 3.2 s and 5.0 s and a random negative delay between 0 and −4 s, so no two pieces move in step.

## 7. Flavour change (measured from the reference)

Only one slide is visible at rest; it has z-index 2 and the others are hidden. When changing from slide A to slide B in direction dir (+1 for next, −1 for previous):

1. Slide B becomes visible under A at z-index 1, and A stays on top at z-index 2.
2. A runs for 970 ms. At time fraction t (0 to 1), its coverage c = cover(t) comes from this measured table, with smoothstep (3k² − 2k³) between neighbouring points. The values are t → c:

| t | 0 | 0.031 | 0.134 | 0.206 | 0.278 | 0.34 | 0.412 | 0.485 | 0.546 | 0.583 | 0.62 | 0.69 | 0.79 | 0.85 | 0.93 | 1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| c | 0 | 0.006 | 0.012 | 0.023 | 0.047 | 0.07 | 0.105 | 0.158 | 0.246 | 0.55 | 0.825 | 0.9 | 0.94 | 0.956 | 0.975 | 1 |

   This gives a slow start (about half the time to cover the first quarter), a rush through the middle and a long soft settle.
3. **Covering A:** going forward, A is clipped with clip-path inset(0 c×100% 0 0), so its right edge sweeps from the right of the screen to the left. Going back, it is clipped with inset(0 0 0 c×100%) instead.
4. **A drifts away:** all five of A's layers translate on x by −dir × c × 0.14 × the frame width.
5. **B arrives with parallax:** B's layers start pushed towards the incoming side and settle to 0. The offset is dir × (1 − k) × factor × the frame width, where k = easeOutQuad of (t − 0.5) / 0.42, clamped to 0–1, and t keeps counting past 1 until k reaches 1. So B's content starts moving halfway through the sweep and lands about 0.9 s after the click. The factors make the fruit travel farther than the word: word 0.40, shadow 0.30, bottle 0.15, fruit 0.55, corner 0.75.
6. **Finish:** B becomes the current slide, every clip and transform is cleared, and the other slides are hidden. Clicks during a transition are ignored.
7. **Ordering:** next from Strawberry wraps to Berry and still plays the forward (right-to-left) direction; previous from Berry goes to Strawberry. Clicking a tab goes forward when the target is to the right of the current tab and backward when it is to the left. The underline starts moving the moment a change begins.

## 8. Opening sequence

Once document.fonts.ready resolves, the word and the slide layers are laid out again. Then:

| Element | Animation | Delay | Duration | Easing |
|---|---|---|---|---|
| Berry word layer | translateX from +0.40 × frame width to 0 | 0 | 900 ms | cubic-bezier(0.22, 0.8, 0.3, 1) |
| Berry shadow layer | from +0.30 × frame width to 0 | 0 | 900 ms | same |
| Berry bottle layer | from +0.15 × frame width to 0 | 0 | 900 ms | same |
| Berry fruit layer | from +0.55 × frame width to 0 | 0 | 900 ms | same |
| Berry corner layer | from +0.75 × frame width to 0 | 0 | 900 ms | same |
| Logo | opacity 0 → 1 and translate 0 14px → 0 | 250 ms | 1000 ms | same |
| Tabs | the same rise | 330 ms | 1000 ms | same |
| Cart / Register | the same rise | 410 ms | 1000 ms | same |
| Previous arrow | the same rise | 490 ms | 1000 ms | same |
| SHOP NOW | the same rise | 570 ms | 1000 ms | same |
| Next arrow | the same rise | 650 ms | 1000 ms | same |

Use the separate \`translate\` property for the UI rise, not transform, so the centring transforms on the tabs and SHOP NOW are untouched. Add a 3 s failsafe that finishes any reveal still pending and removes the hidden state.

## 9. Controls

- **Autoplay:** every 2600 ms, if the page is visible and no one has interacted in the last 6 s, go to the next flavour (forward).
- **Tabs:** go to that flavour.
- **Arrows:** previous and next.
- **Keyboard:** ArrowLeft and ArrowRight do the same as the arrows.
- **Swipe and drag:** on pointerdown over the stage, record x and y. On pointerup anywhere, if the horizontal distance is over 45 px and larger than the vertical distance, a swipe left goes forward and a swipe right goes back.
- Every user action pauses autoplay for 6 s.

## 10. Tablet and mobile

The mobile layout applies when the viewport is 820 px wide or less, or taller than it is wide.

- **Scene scale:** u = min(width / 640, (height − 200) / 620), and the frame is nudged 8 px down. This shows the central part of the design frame: the bottle, the inner fruit and the word. The two blurred corner pieces fall outside the view.
- **Word on mobile:** the word fits 92% of the visible frame width (visible width = min(1440, viewportWidth / u) × 0.92), with the same long-word letter-spacing rule. It stays centred on the same cap line, behind the bottle.
- **UI on mobile:** --n becomes 1px.
  - The header sits 20 px from each side and 16 px from the top, 40 px tall.
  - The logo is 34 px.
  - Cart and Register are 15 px with a 10 px gap.
  - The tabs move to a second row, top 52 px, centred, with a 22 px gap at 15 px.
  - SHOP NOW is 15 px, 22 px from the bottom.
  - The arrows are 48 px buttons with 24 px icons, 12 px from the bottom and 8 px from the sides.
- Short landscape phones (for example 844 × 390) keep the desktop layout. The fit-to-height scale keeps the whole composition visible, and --n bottoms out at 0.5px.
- Nothing scrolls sideways at any size, and every control stays visible and tappable.

## 11. Reduced motion

With prefers-reduced-motion: reduce, the fruit pieces stop bobbing and hold their base rotation. Flavour changes swap instantly with no wipe or parallax, the underline jumps, there is no opening sequence (everything is visible at once), and autoplay still advances the flavours.

## 12. Acceptance checklist

- At 1440 × 900 the Berry slide shows the lilac backdrop; the "Berry" word at 445 px with its cap line centred at y 403.5; the bottle at 518, 138 and 372 wide; and the seven berry pieces exactly as tabled, with the two corner pieces blurred.
- Words never overflow the screen; "Banana" and "Strawberry" get smaller with tighter tracking.
- The flavour change takes 970 ms with the slow, fast, soft rhythm of the coverage table. The old slide drifts left and stays as a shrinking strip at the left edge. The new content slides in from the right with the fruit travelling farther than the word.
- The underline glides to the active tab.
- Autoplay cycles Berry → Kiwi → Banana → Strawberry → Berry every 2.6 s and pauses for 6 s after any click, key or swipe.
- Swiping works on touch screens, and the arrows and tabs work everywhere.
- The phone layout at 390 × 844 and 360 × 640 shows the nav on two rows, the bottle and word centred, and SHOP NOW with both arrows at the bottom, with no sideways scroll.
- All images load from images.higgs.ai, and the fonts load from local WOFF2 files (or embedded base64 in the standalone version).`
  },
  {
    folder: 'butterly',
    title: 'Butterly — Cookie Tin',
    description: 'A spinning 3D embossed cobalt butter-cookie tin glides through a four-section scroll story, turning like a turntable the whole way.',
    type: 'Page',
    tint: '#1f5fe0',
    prompt: `# Butterly — spinning 3D cookie-tin scroll page: exact recreation prompt

Build a single-file landing page (one index.html with inline CSS and JS, plus an assets folder) for a fictional butter-cookie brand called Butterly. It is a four-section scroll story on a saturated cobalt-blue stage. One real 3D object, an embossed cobalt butter-cookie tin with its lid floating open and a pile of golden cookies inside, is rendered with three.js in a fixed full-screen transparent canvas. It turns continuously like a turntable and glides between four poses as the page scrolls, so the same tin is the hero of every section. Everything below must be matched exactly.

## 1. Assets

| Asset | URL / file | Use |
|---|---|---|
| 3D tin model | assets/butterly-tin.glb (2.6 MB, meshopt-compressed glTF binary, one mesh, one PBR material with base colour, ORM and normal maps as 2048 px WebP, about 238k triangles). The standalone file embeds the same GLB as base64. Origin: Tripo H3.1 image-to-3D result https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261128_094623_3e4d44e9-080f-4a86-985b-fe6f2a70d62b.glb (raw 65 MB, before texture fixes and compression) | The pinned, spinning product |
| Cookie sprite sheet (transparent PNG, 2×2 grid) | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261128_114611_150bd0f9-bc3b-4bf7-bdca-21128457943a.png&w=1024&q=85 | Four floating hero cookies (CSS background-position crops) and the second thumbnail |

Sprite cells: top-left is a round piped Danish swirl cookie, top-right a sugared pretzel-shaped butter cookie, bottom-left a round flat cookie with radial ridges and a centre dot, bottom-right a second pretzel cookie with a few crumbs. Each crop uses background-size 200% 200% and background-position 0 0, 100% 0, 0 100% and 100% 100% respectively, with no repeat.

How the GLB was prepared (only needed if you regenerate it): a GPT Image 2.5 turnaround sheet of the tin; its front view fed to Tripo H3.1 image-to-3D (detailed geometry, detailed texture, PBR). Then the textures were edited per pixel. The cream lid band became non-metal (ORM blue channel about 10/255, roughness about 120/255) with a slightly warm cream tint. The gold trim got warmer and shinier (R ×1.08, B ×0.55, metal 250, roughness 70). The cobalt paint was capped at 0.55 metalness with roughness between 60 and 110. Saturated, non-metal cookie pixels were warmed (R ×1.04, G ×0.93, B ×0.62). Finally: weld, simplify to 12% (error 0.0004), recompute area-weighted smooth normals by position (keep the original normal where the dot product is below 0.5), textures resized to 2048 WebP at quality 0.9, meshopt.

## 2. Fonts (self-hosted latin woff2 from Google Fonts)

| Role | Family | Weight | File |
|---|---|---|---|
| Display: headlines, pills, buttons, price, ribbon text | Sour Gummy | 900 | assets/fonts/SourGummy-900.woff2, font-display block |
| Wordmark (logo, and the label painted on the 3D tin) | Kaushan Script | 400 | assets/fonts/KaushanScript-400.woff2, font-display block |
| Body, UI labels | DM Sans (variable) | 400–700 | assets/fonts/DMSans-var.woff2, font-display swap |

The display class (.disp) uses Sour Gummy 900 with letter-spacing −0.01em. Preload the Sour Gummy font and the GLB.

## 3. Colour tokens

| Token | Hex | Used for |
|---|---|---|
| --stage | #1F5FE0 | Main cobalt stage and body background |
| --glow | #4C86F5 | Soft centre glow (applied as rgba(86,145,250,.95) → rgba(76,134,245,.55) → transparent) |
| --deep | #0B2E8A | html background, deep edge tone |
| side vignette | #123FA6 | Left and right edge darkening, 0–24% and 76–100% of width |
| --cream | #F4EFE4 | Ribbon and wave bands |
| --ink | #071A4D | Dark pills and buttons, stepper discs |
| --mark | #1A4FD6 | Ribbon marquee text |
| label blue | #1A3FA8 | Wordmark painted on the 3D tin label |
| text | #FFFFFF | All headlines and copy (paragraphs at 94% opacity) |

## 4. Scaling system

- Desktop unit: --u = min(100vw/1440, 100vh/900), so one design pixel on a 1440×900 frame.
- Small-screen unit (below 820 px wide or aspect ratio below 4/5): --u = min(100vw/390, 100vh/844).
- Every size below is written in u (multiply by --u). Positions given in % or vh are relative to the section.
- Each section is 100vh tall: min-height 620 px on desktop, 560 px on small screens. Overflow is hidden for the hero and section 4, and visible for sections 2 and 3, so the ribbon and wave can cross section edges.
- Sections must not set a z-index, so their children share the root stacking order:
  - section backgrounds (auto)
  - ring (5)
  - ribbon and wave (4) above the section backgrounds
  - the 3D canvas (fixed, 6)
  - text and UI (7)
  - nav (8)
  - drag handle (9)

## 5. Section backgrounds (vertically seamless)

Each section stacks three layers:

1. A radial glow, sized and positioned per section (table below), going rgba(86,145,250,.95) at 0%, rgba(76,134,245,.55) at 30%, and transparent at 70%.
2. A horizontal side vignette: #123FA6 at 0%, transparent from 24% to 76%, #123FA6 at 100%.
3. A flat #1F5FE0 base.

Because the top and bottom edges are always the flat base, sections join with no seam.

| Section | Glow size (w h) | Glow centre |
|---|---|---|
| Hero | 48% 60% | 50% 46% |
| Section 2 | 44% 62% | 70% 58% |
| Section 3 | 44% 60% | 28% 48% |
| Section 4 | 44% 62% | 70% 55% |

## 6. DOM and desktop layout (1440×900)

### Fixed canvas
A canvas id gl fills the viewport (position fixed, inset 0, z-index 6, pointer-events none, transparent).

### Hero (section id hero, starts with class stagefade: opacity 0, blur 24 px)

**Nav** (absolute; top 40u, height 50u, side padding 56u; flex space-between; z 8):
- Left: the logo "Butterly" in Kaushan Script 50u, white, padding-bottom 6u. Under it, an SVG swash spanning 96% of the logo width from 4% left, 14u tall, 6u below the text. The swash path is M2 11 C60 3 120 2 198 6 C140 5 70 7 6 13 Z, white, in a 200×14 viewBox with preserveAspectRatio none.
- Centre (absolutely centred): two pill links 50u tall, 24u side padding, 10u gap, Sour Gummy 19u. "Products" is white with ink text; "Collection" is ink with white text.
- Right (10u gap): a "SHOP" pill (white, ink text, DM Sans 700 16u, letter-spacing .04em, 50u tall, 24u padding) and a 50u ink circle holding a white outline shopping-bag icon (46% size, stroke 2). The bag has a badge "3": a 24u circle at top −8u and right −8u, #0A0F2C fill, 2 px #1F5FE0 border, white DM Sans 700 12u.

**Vertical headline** (h1, Sour Gummy 76u, line-height .9, white, nowrap):
- Two lines, "Not just" and "butter cookies.", positioned left 40u, bottom 28vh.
- Transform origin left bottom; transform rotate(−90deg) then translateY(100%). It reads bottom to top, "Not just" being the leftmost column, and its bottom starts 28vh above the hero's bottom.

**Floating cookies** (z 7, each with drop-shadow 0 16u 18u rgba(4,20,80,.35)):

| Cookie | Sprite cell | Left | Top | Size | Transform |
|---|---|---|---|---|---|
| c1 | swirl | 22.5% | 15.5% | 165u square | rotate(−8deg) |
| c2 | pretzel | 69.2% | 23% | 170u | rotate(14deg) |
| c3 | ridged | 73.6% | 43.5% | 150u | rotate(−6deg) scaleY(.92) |
| c4 | pretzel with crumbs | 22% | 61.5% | 165u | rotate(−24deg) |

**Orbit ring:**
- An SVG ellipse (viewBox 900×130, rx 447, ry 62), no fill, stroke rgba(255,255,255,.55) at 1.6 px with non-scaling stroke.
- Box 900u × 130u, centred at left 50%, top 70.5%, z 5.

**Drag handle:** a 34u ink circle centred at left 50%, top 76%, z 9, cursor grab. It holds two small white triangles pointing left and right (path M7.5 5.5 3 10l4.5 4.5zM12.5 5.5 17 10l-4.5 4.5z in a 20×20 viewBox, 56% size).

**Thumbnails** (left 48u, top 78%, gap 12u):
- Two 80u squares with radius 16u, background #E9E2D2, 3u border. The active one has a white border.
- Thumbnail 1 is a PNG rendered once from the 3D model at load: a 160 px off-screen renderer, background #EDE6D6, camera at (0, 1.1, 4.2) looking at the origin, the tin rotated (0.1, −1.5, 0) and scaled to 1.55 units high.
- Thumbnail 2 shows the swirl-cookie sprite at background-size 420% and position 3% 4% over #F0C98A.

**Review:** left 48u, top 88%, width 390u, DM Sans 16u, line-height 1.35. Text: “The perfect balance of buttery crisp and melt-in-your-mouth. These are next level!”

**Price:** "$18.99" in Sour Gummy 92u, line-height 1, centred at left 49.5%, top 85.5%.

**Quantity stepper:** centred at left 49.8%, top 94.2%. Three 46u ink circles with a 6u gap: "−", "2" and "+" in white DM Sans 700 20u.

**Arrows:** right 100u, top 75.5%, gap 12u. Two 66u circles:
- Left: 2u border rgba(255,255,255,.85), white left arrow.
- Right: filled white with an ink right arrow (stroke 2.2, round caps, 40% size).

**Size chips:** right 52u, top 84%, gap 8u. Three pills 44u tall, 18u padding, DM Sans 700 16u, 1.5u border rgba(255,255,255,.85), white text, with background, colour and border-colour transitions of .35s:
- "150g": white background, ink text.
- "300g": active, ink background, white text.
- "500g": outline only.

**CTA:** "Taste It" in Sour Gummy 26u. Ink pill 64u tall, 34u padding, right 80u, top 93% (translateY −50%), white text, no underline.

### Section 2 (id s2)

**Ribbon** (absolute, top −30u, full width, height 260u, z 4):
- SVG viewBox 1440×260 with preserveAspectRatio none.
- The band is the path M−260 70 C 120 30, 380 210, 760 190 S 1300 40, 1700 70, stroked #F4EFE4 at width 150 with no fill.
- On that path, a text element with dy 29 holds a textPath with the phrase "share anywhere with Butterly — " repeated five times, in Sour Gummy 900 82 px, fill #1A4FD6.

**Copy block** (absolute, left 56u, top 54%, translateY −50%, width 520u, z 7):
- h2 "Discover the / crunch in / every bite." in Sour Gummy 78u, line-height .95, margin-bottom 26u.
- Paragraph in DM Sans 19u, line-height 1.42, max-width 430u, margin-bottom 34u, white at 94%: "Golden, buttery and slow baked in small batches. Butterly cookies bring a little more joy to your day. Share them, gift them, or keep them all to yourself."
- Button "Discover": ink pill 58u tall, 32u padding, Sour Gummy 22u, white, scale 1.04 on hover over .5s cubic-bezier(.22,1,.36,1).

### Section 3 (id s3)

**Copy block:** left 56.5%, top 47%, width 600u.
- h2 "A crumb that / feels different".
- Paragraph: "Real butter, a pinch of sea salt and nothing artificial. Every ring, swirl and pretzel is piped by hand, then baked until the edges turn golden."
- Button "Find a Store".

**Wave** (absolute, bottom −150u, full width, height 300u, z 4, so it straddles the section 3 / section 4 boundary):
- SVG viewBox 1440×300 with preserveAspectRatio none.
- Path M−80 150 C 140 60, 330 40, 560 110 S 980 250, 1180 170 S 1420 40, 1540 80, stroked #F4EFE4 at width 130 with round caps and no fill.

### Section 4 (id s4)

**Copy block:** left 56u, top 55%, width 520u.
- h2 "Designed to / be seen. Not / just eaten.".
- Paragraph: "An embossed cobalt tin with gold trim that keeps every cookie crisp, then stays on the shelf long after the last crumb is gone."
- Button "Explore tin" (links back to the hero).

All in-page links scroll smoothly with Lenis scrollTo over 1.6 s.

## 7. The 3D tin (three.js 0.160.0, from jsDelivr through an import map)

**Renderer:**
- WebGLRenderer with antialias, alpha and powerPreference high-performance; pixel ratio min(devicePixelRatio, 2).
- SRGB output colour space, ACES Filmic tone mapping, exposure 1.15.

**Lighting:**
- Environment from PMREMGenerator.fromScene(new RoomEnvironment(), 0.04).
- Key DirectionalLight #ffffff at intensity 1.2 from (2, 3, 4).
- Rim DirectionalLight #9EC0FF at 0.9 from (−3, 1.5, −2).

**Camera:** PerspectiveCamera with fov 28 at (0, 0, 10), aspect equal to the viewport.

**Loading:** GLTFLoader with MeshoptDecoder.
- Centre the model on its bounding-box centre and record its height as modelH.
- Material: envMapIntensity 1.25, metalness factor 1, roughness factor 1 (the ORM map carries the real values).

**Hierarchy:**
- A "place" group handles screen position, scale, roll (rotation z) and pitch (rotation x).
- Inside it, a "spin" group is the turntable (rotation y).
- Inside that, the model.
- On load, spin.rotation.y = −1.5 so the label faces the viewer as it arrives.

**Clean wordmark label (decal over the model's garbled one):**
- Wait for the Kaushan Script font.
- Placement, all in the mesh's local space and found by ray-casting the model:

| Value | Vector |
|---|---|
| Label centre | (0.8797, 0.6389, 0.1653) |
| Outward normal | (0.975, 0.12, 0.16), normalised |
| Band up | (−0.19, 0.98, 0), normalised |

- Build an orthonormal basis: z is the normal; x = up × z; y = z × x.
- Create a DecalGeometry on the mesh at the world-space centre, oriented by that basis, sized (1.0, 0.42, 0.24) × the mesh's world scale.
- Keep only triangles whose summed vertex normals dot the projector z by more than 0.9.
- Replace every decal normal with normalize(z + x × lateral × 1.6), where lateral is the vertex's offset from the centre along x. This flattens the old relief lettering under the label.
- Texture: a 1024×400 canvas.
  - Fill with a vertical gradient from #F3EDE0 to #E9E1D0.
  - Write "Butterly" in Kaushan Script 170 px, #1A3FA8, centred at (512, 186), rotated −0.06 rad.
  - Draw a swash under it: a filled bezier from (250,300) via (420,262) and (640,256) to (800,262), back via (640,266) and (430,276) to (262,316).
  - Feather the alpha linearly over 50 px at the left and right edges and 34 px at the top and bottom.
- Material: MeshStandardMaterial, transparent, roughness .42, metalness 0, envMapIntensity 1.1, polygonOffset factor −4, depthWrite off. Add it as a child of the spin group.

**Screen-space poses.** x and y are the tin's centre as a fraction of the viewport, h is the tin's height as a fraction of viewport height, and roll and pitch are in degrees. They were measured from the reference reel.

| Anchor | Desktop x | y | h | roll | pitch | Small-screen x | y | h |
|---|---|---|---|---|---|---|---|---|
| Hero | .50 | .47 | .50 | 7 | 16 | .60 | .33 | .27 |
| Section 2 | .73 | .60 | .74 | 12 | 10 | .55 | .74 | .34 |
| Section 3 | .27 | .50 | .56 | −5 | −4 | .45 | .72 | .31 |
| Section 4 | .70 | .55 | .66 | 20 | −14 | .55 | .75 | .34 |

Small screens use the same roll and pitch. Positive pitch tips the top toward the camera (you see the cookies). Negative pitch shows the underside, as in the reference's last section.

**Scroll mapping, every frame:**
1. Read y from Lenis (or scrollY), and the offsetTop of each section.
2. Find segment i, where y lies between top[i] and top[i+1] (capped at the last segment).
3. Compute u = (y − top[i]) / (top[i+1] − top[i]), clamped to 0..1.
4. Compute k = easeInOutCubic(clamp((u − .04) / .68)). The tin finishes its move in the first ~70% of each scroll step, before the next section's text settles.
5. Interpolate every pose value between anchor i and i+1 by k.
6. Past section 4's top, subtract (y − top[3]) / innerHeight from y so the tin scrolls away with the page.
7. Damp the displayed pose toward the target with factor 1 − exp(−dt × 7.5).
8. Convert to world space:
   - visible height vh = 2 × tan(fov/2) × 10, and vw = vh × aspect
   - place.position = ((x − .5) × vw, −(y − .5) × vh, 0)
   - place.scale = h × vh / modelH
   - place.rotation = (pitch, 0, roll), converted to radians

Everything is scrubbed, so scrolling up plays it all in reverse.

**Turntable:**
- Target angular speed is 2π / 4 rad/s (one turn every 4 s). The reference reel turns once about every 2.5 s, but the reel is sped up.
- The speed eases toward the target with factor 1 − exp(−dt × 2.2).
- Arrow buttons add a ±π/2 nudge, applied with factor 1 − exp(−dt × 6).
- Dragging the handle: pointer capture; rotation.y += dx × 0.012, and the speed is set to dx × 0.012 × 60 so it coasts and then settles back to the auto-spin.
- dt is capped at 0.05 s.

## 8. Opening animation (once on load, after the GLB is ready; failsafe start after 6 s)

| Time (s) | Element | Motion |
|---|---|---|
| 0 → 0.48 | Hero section | opacity 0 → 1 and blur 24 px → 0, ease-out (Web Animations API, then the class is removed) |
| 0.30 → 1.05 | 3D tin | rises from 0.95 viewport heights below its hero pose to the pose, easeOutCubic, already spinning |
| 0.35 → 0.80 | Nav, vertical headline, thumbnails, review, arrows, size chips, CTA, ring, handle | opacity 0 → 1, .45 s ease-out |
| 0.70 → 1.25 | Four cookies | opacity 0 → 1 (.4 s) and scale .6 → 1 (.55 s cubic-bezier(.34,1.56,.64,1), a soft overshoot pop) |
| 1.15 → 1.65 | Price | slides up 40u and fades in, .5 s cubic-bezier(.22,1,.36,1) |
| 1.25 → 1.75 | Stepper | the same as the price, 0.1 s later |

## 9. Other motion and interactions

- **Ribbon marquee:** after fonts load, the length of one phrase = the text's computed length ÷ 5. Every frame, startOffset −= 70 px/s × dt, wrapped by that length, so the text flows along the curve endlessly.
- **Section text reveals:** the h2, paragraph and button of each section start at opacity 0, translateY 26u and blur 8 px. When 45% of the copy block is visible (IntersectionObserver, once), they transition to normal over 1 s cubic-bezier(.22,1,.36,1), with delays of 0, .12 and .24 s.
- **Smooth scroll:** Lenis 1.1.13 (jsDelivr UMD), duration 1.15, easing min(1, 1.001 − 2^(−10t)), smoothWheel on. Call lenis.raf(now) inside the page's own requestAnimationFrame loop (this Lenis version ignores autoRaf).
- **UI states:** stepper −/+ clamps the quantity between 1 and 9; size chips are single-select (the active one turns ink); thumbnails are single-select (the active one gets a white border); CTA and buttons scale 1.04 on hover.

## 10. Small-screen layout (below 820 px wide, or portrait aspect below 4/5; units in u of the 390×844 frame)

**Nav:** top 18u, height 36u, side padding 16u. Logo 24u. Pills 30u tall, 10u padding, 11.5u text, 5u gap. SHOP 30u tall, 10u padding, 10.5u text. Cart 30u; badge 17u, 9u text, offset −5u.

**Headline:** left 14u, bottom 38vh, 50u.

**Cookies:**

| Cookie | Left | Top | Size |
|---|---|---|---|
| c1 | 38% | 12.5% | 80u |
| c2 | 79% | 15% | 76u |
| c3 | 80% | 41% | 66u |
| c4 | 31% | 44% | 76u |

**Ring and handle:** ring at left 62%, top 50.5%, 250u × 56u; handle at left 62%, top 54%, 28u.

**Price and stepper:** price at left 60%, top 60.5%, 50u; stepper at left 60%, top 67%, discs 34u with 15u text.

**Bottom-left:** thumbnails at left 16u, top 74%, 50u squares with 11u radius and 8u gap; review at left 16u, top 82.5%, 175u wide, 12u text.

**Bottom-right:** arrows at right 16u, top 74%, 44u; chips at right 16u, top 82%, 30u tall, 10u padding, 11.5u text; CTA at right 16u, top 91.5%, 46u tall, 24u padding, 18u text.

**Ribbon and wave:** ribbon top −8u, height 80u, text 96 px in viewBox units; wave bottom −50u, height 100u.

**Section copy:** full width between 22u insets, no vertical centring. Top 110u (section 2), 120u (section 3), 140u (section 4). h2 44u, paragraph 14.5u, button 46u tall with 17u text. The tin sits in the lower half using the small-screen poses.

## 11. Reduced motion (prefers-reduced-motion: reduce)

- No Lenis.
- No intro: all UI and text visible immediately, with no transforms, filters or transitions.
- The tin does not spin and does not rise.
- The marquee is still.
- The tin still moves to each section's pose as you scroll.

## 12. Acceptance checklist

- The tin renders crisp at desktop, 768×1024 and 390×844, with the clean "Butterly" label and no streaky reflections.
- Load order: stage blur-in, tin rising while spinning, UI, cookie pop, price last.
- Scrolling glides the tin hero → large right → left → tilted right, and fully reverses on scroll up. The tin never covers section text (text sits above the canvas).
- The ribbon text flows continuously along its curve. The wave sits across the section 3 / section 4 boundary.
- Dragging the handle spins the tin; the arrows give quarter turns.
- No visible seams between sections; nothing overlaps or leaves the viewport on the three sizes.
- 60 fps on a normal laptop with the tab in front.`
  },
  {
    folder: 'embers-foundry',
    title: 'Embers Foundry — Gate & Courtyard',
    description: 'Two-state cinematic landing: a hero gate with a giant word behind rock mounds, then a wheel-tick camera arc (scrubbed from a frame cache) into a three-quarter view with title and cards.',
    type: 'Page',
    tint: '#121110',
    prompt: `# Embers Foundry: recreation prompt

Give me the superdetailed exact prompt to recreate this page exactly as it is, including the correct asset URL, all elements, animations, and fonts.

Build a single-file, two-state landing page called "Embers Foundry". It is a dark, cinematic, full-viewport page with no document scroll. The first state is a hero: a straight-on view of an iron gate in a stone courtyard, with a giant word "Embers" behind two charcoal rock mounds. The second state ("section 2") shows the same courtyard from a three-quarter angle, with a title, a paragraph and three image cards. One wheel tick, swipe or key press switches between the states. Between them, a pre-rendered camera-move video is scrubbed from a frame cache while the text animates with masks. Every timing below was measured frame by frame from the reference reel. Copy the numbers exactly.

## 1. Assets (use these exact URLs; do not re-host)

Every image goes through the Higgsfield image proxy. The pattern is https://images.higgs.ai/?default=1&output=webp&url=ENCODED_RESULT_URL&w=WIDTH&q=85.

| Role | Exact URL used in the page | Notes |
|---|---|---|
| Hero background plate (straight-on view, no UI, no word, no mounds) | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261123_061107_c3030a30-c49e-4b74-be3f-c8a0750c193b.png&w=1344&q=85 | 1344×752 source. Dark stone courtyard, black iron torii-style gate with a glowing molten copper disc behind its bars, two braziers with flames, warm skylight slit at the top, wet reflective floor, dark red tree at the right edge. |
| Section 2 background plate (three-quarter view of the same courtyard) | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261123_061140_af2262a5-c52c-472a-be3c-ccfbdf621c3a.png&w=1344&q=85 | 1344×752. Gate on the right two-thirds, skylight running diagonally, dark rock in the bottom-left foreground. |
| Rock mounds cut-out (transparent PNG) | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261123_071757_11ac0e5d-35f5-4e49-bdab-2cee6a7a2ae3.png&w=1344&q=85 | 1344×752 with alpha. Two charcoal rock mounds with an orange rim light. The left mound is highest at the left edge, the right mound is highest at the right edge, and their slopes meet in a V exactly at the bottom centre. The same image is used twice: once clipped to its left half, once to its right half. Load it with crossorigin="anonymous". |
| Card art sheet (2×2 grid) | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261123_061140_b66e0e91-d128-4f2f-9076-3a6fee12924e.png&w=1024&q=85 | 1024×1024. Top-left: a stone forge hall with columns and a light shaft. Top-right: a lantern-lit workshop with long tables. Bottom-left: an anvil with a glowing bar and sparks. Bottom-right: the iron gate with braziers. Show each quadrant with background-size 200% 200%. |
| Camera-move video (Kling 3.0, 5 s, 24 fps, 121 frames, 1280×716, H.264, no audio) | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261123_061238_19527355-b1cd-46dc-b72e-6eb7e0efd788.mp4 | Its first frame is the hero plate and its last frame is the section 2 plate. One continuous camera arc to the right. Served with Access-Control-Allow-Origin: *, so fetch it with mode "cors". |

## 2. Fonts

| Family name in CSS | Source file | Axes and use |
|---|---|---|
| "Archivo Wide" (Archivo variable, latin subset) | https://fonts.gstatic.com/s/archivo/v25/k3kQo8UDI-1M0wlSfdnoLg.woff2 | Declare it with font-weight 300 600, font-stretch 62% 125% and font-display swap. It is the display face for the hero title, the big word, the caption numbers and the section 2 title. |
| "Onest" (latin) | https://fonts.gstatic.com/s/onest/v11/gNMKW3F-SZuj7xmf-HY.woff2 | Weight 400 to 500, font-display swap. Body text, nav links, card labels. The body falls back to system-ui and sans-serif. |

In the standalone file both fonts are embedded as base64 WOFF2 data URIs. Body text uses -webkit-font-smoothing: antialiased.

## 3. Document, tokens and scaling

The tab title is "Embers Foundry". Set the viewport meta to width=device-width, initial-scale=1 and the html lang to "en".

Colour tokens:

| Token | Hex | Use |
|---|---|---|
| --deep | #121110 | Page and stage background |
| --dark | #1F1815 | Card and video-card fill behind images |
| --accent | #5D3827 | Palette member (copper shadow) |
| --soft | #C5794B | Palette member (copper glow) |
| --light | #EDE3DA | All text, icons, the big word, menu lines |

Text tints used: rgba(237,227,218,.86) for paragraphs, .82 for caption text, .8 for glyph icons, .4 for the caption divider lines, .18 for the video-card border and .12 for the card borders.

Units:
- **--u** (UI unit) = min(100vw / 1440, 100vh / 810). The desktop UI is designed on a 1440×810 frame, and every desktop measurement below is in u. At exactly 1440×810, 1u = 1px.
- **--s** (scene unit) = 100vw / 1440. Used only for the big word and the mounds so they always line up with each other.
- **--ease-out** = cubic-bezier(.16,1,.3,1), used only for the card image hover zoom.

The universal reset is margin 0, padding 0 and box-sizing border-box. html and body are 100% tall with overflow hidden, background --deep and color --light. The body has overscroll-behavior none. Links inherit colour and have no underline.

## 4. Structure (DOM order, desktop measurements in u at 1440×810)

Everything lives in one main element, class "stage", fixed with inset 0, overflow hidden and background --deep. On page load it also carries the class "pre". Layers from back to front:

1. **Hero plate** (img, class "plate plate-h1"): absolute inset 0, 100% × 100%, object-fit cover, centred, transform-origin centre. Use fetchpriority high and decoding async.
2. **Section 2 plate** (img, class "plate plate-s2"): same box, opacity 0 until section 2 is reached.
3. **Camera canvas** (canvas, class "cam", internal size 1280×720): same box with object-fit cover, opacity 0. It becomes opacity 1 when the stage has the class "cam-on".
4. **Shade** (div): absolute inset 0, pointer-events none. Vertical gradient from top to bottom: rgba(18,17,16,.72) at 0%, .18 at 22%, 0 at 40%, 0 at 75%, .35 at 100%.
5. **Foreground box** (div, class "fg"): absolute, left 0, right 0, bottom 0, height 810 × --s, overflow hidden, pointer-events none. It holds, in this order:
   - **The big word** (div, class "word"): absolute, left −44s, top 452s. Archivo Wide at stretch 125%, weight 600, size 340.6s, line-height 1, letter-spacing −.035em, colour --light, nowrap. Inside it is one span with display inline-block, transform scaleX(1.05) and transform-origin top-left. The span holds six italic elements, one per letter of "Embers" (E, m, b, e, r, s), each inline-block with font-style normal. The word runs off both screen edges slightly: the E's stem is cut at the left and the s at the right.
   - **Left mound** (img, classes "mounds mound-l") and **right mound** (img, classes "mounds mound-r"), both using the mounds cut-out URL. Each is absolute, left 0, bottom 0, width 100%, height = 810 × --s × 0.64 + --mb, with object-fit fill so the art is gently squashed to sit low on the bottom edge. --mb is 0 on desktop. The left one has clip-path inset(0 50% 0 0) and the right one inset(0 0 0 50%), so each shows only its own mound. The word sits behind both.
6. **Nav** (header, z-index 5): absolute along the top, height 86u, flex with space-between and centred items, padding 0 30u 0 26u.
   - **Logo**: a 56×56 viewBox SVG drawn at a width of 52u (minimum 40px) with stroke --light 1.6. It has an outer circle r26, an inner dashed circle r21 (stroke .8, dasharray 1.5 3), a filled flame path in the middle, and two short horizontal anvil lines under it (from 17 to 39 at y41, and from 20 to 36 at y45, round caps). The aria-label of its link is "Embers Foundry home".
   - **Links**: an unordered list, absolute, left 436u, vertically centred, flex with a gap of 80u. Each li has overflow hidden (it is the mask for the entrance). The items are Forges, Halls, Relics, Braziers, Ashes. Each link is inline-block with padding 6px 0, line-height 14px, size max(11px, 12.5u), weight 500, letter-spacing .02em, uppercase and opacity .92. On hover its opacity goes to .6 over .3s.
   - **Menu button**: max(28px, 32u) wide by max(28px, 24u) tall. A column flex with a gap of max(6px, 9u) holding two 1.5px lines in --light. No background or border. Its aria-label is "Menu".
7. **Glyph column** (div, z-index 4): absolute at left 32u, top 211u. A column flex with a gap of 13.8u holding seven 16×16 icons drawn at a width of 17u (minimum 11px), colour rgba(237,227,218,.8). From top to bottom: a dagger cross (vertical line with a short bar at y5), a diamond outline, a plus, four dots around a centre dot, an eight-spoke asterisk, a filled four-point star, and a triangle with a bar inside.
8. **Hero section** (section, class "h1", absolute inset 0, pointer-events none; its UI children re-enable pointer events):
   - **Title** (h1): absolute, left 38u, top 93u, overflow hidden, padding-bottom .08em. Archivo Wide at stretch 100%, weight 400, size 48.4u, line-height 1.2, letter-spacing −.012em, word-spacing .12em, uppercase, nowrap. Its text is in an inner span (display block) so it can slide inside the h1's mask. Text: "Forging ancient fire into lasting wisdom." It spans from x 41 to x 1180 on one line.
   - **Body** (p): absolute, left 1210u, top 99u, width 194u, overflow hidden. Onest at size max(11px, 12.6u), line-height 1.36, colour rgba(237,227,218,.86). Text, in an inner block span: "A timeless craft, where heat and patience shape something greater than metal." It wraps to three lines.
   - **Video card** (a, aria-label "Play film"): absolute, left 92u, top 206u, 164u × 114u, with a 1px border in rgba(237,227,218,.18), fill #1f1815 and overflow hidden. Its background image is the card art sheet at background-size 200% 200% and background-position 100% 100% (the gate quadrant). An overlay pseudo-element tints it with rgba(18,17,16,.18). It has a centred play triangle: a 24×24 SVG at a width of 26u (minimum 16px), path from 7,4 to 19,12 to 7,20, closed, stroke #EDE3DA 1.4, no fill, id "play".
   - **Captions**: a container, absolute, left 0, right 0, bottom 14u, height 40u. Each caption is absolutely positioned on the bottom with overflow hidden (its mask): number 01 at left 37u, 02 at 411u, 03 at 786u, 04 at 1173u. Inside each is a flex row (class "mi") with centred items and a gap of 14u:
     - The number: Archivo Wide at stretch 104%, weight 300, size 33.3u, line-height 1.
     - A two-line span with a 1px left border in rgba(237,227,218,.4), padding-left 12u, size max(11px, 11.6u), line-height 1.3, colour rgba(237,227,218,.82).
     - The texts are "Ancient techniques, / modern purpose.", "Crafted by fire, / refined by time.", "More than metal, / enduring legacy." and "The forge lives / in what we build."
9. **Section 2** (section, class "s2", absolute inset 0). All its UI starts at opacity 0.
   - **Title** (h2): absolute, left 74u, top 124u. Archivo Wide at stretch 90%, weight 400, size 37.7u, line-height 43u, uppercase. Three lines: "Unveiling / deep halls / of the forge."
   - **Paragraph**: absolute, left 74u, top 289u, width 246u. Size max(11px, 14.2u), line-height 1.5, colour .86. Text: "Step into the heart of the foundry, where stone and fire work together. Here, ancient craftsmanship meets enduring purpose, and every corner holds a story of resilience, skill and the timeless pursuit of something lasting." It wraps to seven lines.
   - **Arrow**: a 26×26 SVG, absolute at left 73u, top 472u, width 26u (minimum 24px). An up-right arrow: a line from 3,23 to 23,3 plus a corner from 8,3 to 23,3 to 23,18, stroke 1.5.
   - **Cards row**: absolute, left 704u, top 480u, flex with a gap of 19u. There are three links, each 216u × 246u with fill #1f1815, a 1px border in rgba(237,227,218,.12) and overflow hidden.
     - Each card has an inner image layer that covers it, using the card art sheet at background-size 200% 200%. Card 1 uses position 0 0 (forge hall), card 2 uses 100% 0 (workshop) and card 3 uses 0 100% (anvil).
     - On hover the image layer scales to 1.05 over .9s with --ease-out.
     - A bottom gradient overlay runs from rgba(18,17,16,0) at 55% to rgba(18,17,16,.55) at 100%.
     - The label "Exploring" sits at left 16u, bottom 14u, size max(11px, 16.5u), weight 500, letter-spacing .02em, uppercase.

## 5. Mounds clean-up (runtime)

When the mounds image loads, draw it to a canvas and clean the green edge left by the background removal. For each pixel with alpha:
- Let m = max(r, b) and d = (g − m) / 255.
- If d > 0, multiply the alpha by (1 − smoothstep(.10, .38, d)) and set g = min(g, m × .96).

Write the result to a blob URL and give that same URL to both mound images. A promise resolves once both images have decoded the new URL. The intro waits for it (see 7), so the mounds never blink. If anything fails, resolve the promise anyway.

## 6. Camera clip frame cache (runtime)

1.2 s after the script starts, fetch the MP4 as an ArrayBuffer.
- Parse its moov box by hand to get the avcC description, the codec string, and the sample table (stsz, stsc, stco/co64, stss).
- Decode every sample in order with WebCodecs VideoDecoder.
- Draw each output frame to a 1280×720 canvas, then encode it with canvas.toBlob as a JPEG at quality .86.
- Keep the blobs sorted by timestamp: 121 frames.

The cache counts as ready when it holds more than 20 frames. If WebCodecs is missing or fails, fall back to playing a hidden muted video once and grabbing each presented frame with requestVideoFrameCallback.

Scrubbing works like this:
- A progress value p from 0 to 1 maps to frame round(p × (frames − 1)).
- Up to six frames ahead in the direction of travel are decoded with createImageBitmap, with no more than 4 decodes in flight.
- The nearest already-decoded frame at or behind the target is drawn to the visible canvas.
- Bitmaps more than 10 frames from the playhead are closed once more than 24 are cached.

**runCamera(forward, delay, duration):**
- After the delay, add the class "cam-on".
- Animate p from 0 to 1 (forward) or 1 to 0 (back) with an ease-out cubic, 1 − (1 − x)³, over the duration.
- At the end, set the section 2 plate's opacity to 1 (forward) or 0 (back). When going back, also remove "cam-on".
- If the cache isn't ready, or the user prefers reduced motion, crossfade the section 2 plate instead with cubic-bezier(.33,1,.68,1) over the same timing.

## 7. Load sequence (ms from the first frame; all Web Animations with fill both)

The intro starts two animation frames after three things are ready: the fonts, the hero plate decode and the cleaned mounds. A 2500 ms failsafe starts it anyway. On start, remove the class "pre". While "pre" is set:
- All UI, the nav links, the menu and the whole foreground box are at opacity 0.
- The hero plate is pre-scaled to 1.3.

Easings: QOUT = cubic-bezier(.25,1,.5,1) (quart out), COUT = cubic-bezier(.33,1,.68,1) (cubic out), CIN = cubic-bezier(.32,0,.67,0) (cubic in).

| Element | From → to | Delay | Duration | Easing |
|---|---|---|---|---|
| Hero plate (scene zoom-out) | scale(1.3) → none | 0 | 1350 | QOUT |
| Right mound (stays on the bottom edge, slides in from the right) | translateX(45%) → none | 0 | 1700 | QOUT |
| Left mound (stays on the bottom edge, slides in from the left) | translateX(−45%) → none | 40 | 1700 | QOUT |
| Nav link 1 to 5, each inside its li mask | translateY(−110%) → none | 100, 200, 300, 400, 500 | 300 each | COUT |
| Menu icon | opacity 0 → 1 | 530 | 200 | linear |
| Hero title inner block, sliding down out of the h1's top mask | translateY(−100%) → none | 390 | 950 | COUT |
| Hero body inner block, sliding up out of the p's bottom mask | translateY(100%) → none | 450 | 900 | COUT |
| Video card | opacity 0 → 1 | 570 | 260 | linear |
| Glyph column | opacity 0, translateX(10px) → opacity 1, none | 600 | 400 | COUT |
| Big word letters E, m, b, e, r, s | opacity 0, translateY(.06em) → opacity 1, none | 630 + [0, 100, 270, 240, 200, 370] | 450 each | COUT |
| Play triangle | opacity 0 → 1 | 970 | 230 | linear |
| Caption 01, 02, 03, 04 inner rows, each sliding up out of its caption's mask | translateY(100%) → none | 730, 870, 970, 1000 | 220 each | COUT |

So the letters appear in the order 1, 2, 5, 4, 3, 6. The mounds start just off-screen: only a sliver of the right mound shows on the first frame. They close until they meet at the bottom centre. Scrolling is locked until 1450 ms.

## 8. Scroll transition: hero to section 2

**Triggers:**
- A wheel event with |deltaY| above 4. All wheel events call preventDefault.
- A touch swipe of more than 30px. The touchmove handler is non-passive and calls preventDefault.
- ArrowDown, PageDown or Space go down. ArrowUp or PageUp go up.

A lock ignores input while a transition runs. Before each transition, every running animation is committed (commitStyles) and cancelled, so the next one starts from the exact current pose. Time 0 is the trigger.

**Hero out:**

| Element | Motion | Delay | Duration | Easing |
|---|---|---|---|---|
| Hero title inner block | none → translateY(−100%) (slides up into its top mask) | 0 | 280 | CIN |
| Hero body inner block | none → translateY(100%) (drops into its bottom mask) | 50 | 250 | CIN |
| Caption rows 1 to 4 | none → translateY(100%) | 0, 20, 40, 60 | 260 | CIN |
| Video card | opacity 1 → 0 | 350 | 130 | linear |
| Letters 1 to 6 | none → translateY(D) | i × 65 | 450 | CIN |
| Left mound | none → translateX(−51%) | 20 | 560 | CIN |
| Right mound | none → translateX(51%) | 150 | 450 | CIN |

D is the distance in px from the word's top to the bottom of the foreground box, plus 8px. So each letter drops right out of the clipped box, one by one from left to right.

**Section 2 in (the reel's smooth-scroll curve):**

Each section 2 element moves from one viewport height below its place up to its place. Use a 55-keyframe linear animation lasting 1800 ms, with keyframe k at offset k/54 and time t = k/54 × 1.8 s. The remaining offset fraction is:
- f(t) = 1 − 1.506 × t while t < 0.47 s (a steady glide).
- After that, f(t) = 0.293 × e^(−(t − 0.47) / 0.232) (an exponential settle with a 0.232 s time constant).
- The last keyframe is exactly 0.

The transform is translateY(f × innerHeight px), with opacity 1 throughout. Base delay is 180 ms, plus each element's lag:

| Element | Lag (ms) |
|---|---|
| Section 2 title | 0 |
| Paragraph | 100 |
| Arrow | 100 |
| Card 1 | 0 |
| Card 2 | 150 |
| Card 3 | 300 |

**Camera:** runCamera(forward) with a 550 ms delay and a 1700 ms duration.

**At 2300 ms:** add the class "is-s2" to the stage. That keeps the section 2 UI at opacity 1, the hero UI at opacity 0 and the section 2 plate visible. Then unlock.

The nav, logo, menu and glyph column never move during transitions.

## 9. Scroll transition: section 2 back to hero

- Remove "is-s2" at once.
- Section 2 elements run the mirrored curve: offset = 1 − f(t), from their place down to one viewport below, over 1800 ms with no base delay. The lags are reversed so lower elements lead and nothing overlaps: title 100, paragraph 0, arrow 0, card 1 300, card 2 150, card 3 0.
- The camera runs backwards with a 200 ms delay over 1700 ms.
- The hero entrance from section 7 replays with an 800 ms base offset. Nav links, menu, glyph column and the scene zoom are left out of the replay. It covers the mounds sliding in from the sides, the title, body, video card, play icon, letters and captions.
- Unlock after 2300 ms.

## 10. Small screens

The phone layout applies when the width is at most 820px or the aspect ratio is portrait (1/1 or taller):
- **Units and nav**: --u becomes 100vw / 390. The nav switches to padding 16px 18px 0 with flex-wrap. The logo is 42px. The links drop to a second full-width row (static, space-between, gap 8px, margin-top 4px, 11px text). The menu is 30×28 with a 7px gap.
- **Shade**: a stronger top shade, from .9 at 0% to .62 at 30%, .25 at 48% and 0 at 60%, then .45 at 100%, so the title reads over the skylight.
- **Hero title**: left and right 18px, top 118px, wrapping, font size min(26px, 6.4vw), line-height 1.2.
- **Body and video card**: both sit at top 118px + 3 × 1.2 × title size + 14px. The body is on the left, min(300px, 60vw) wide at 12.5px. The video card is on the right, min(120px, 26vw) by min(84px, 18vw).
- **Glyphs**: a horizontal row at left 18px, top 94px, with 12px gaps and 13px icons.
- **Captions**: a 2×2 grid, 18px from the sides and 16px from the bottom, with 12px gaps. Each caption becomes static, the row gap is 10px, numbers are 22px and text 11px.
- **Foreground box**: bottom 0, height 100vw × 810 / 1440 + 192px. --mb is 96px, so the mounds reach behind the captions and stay on the very bottom edge.
- **Section 2 text**: the title at left 18px, top 118px, size min(24px, 6vw), line-height 1.28. The paragraph below it is min(330px, 100vw − 36px) wide at 12.5px.
- **Cards**: three equal cards, (100vw − 52px) / 3 wide at a 216:246 ratio, 18px from the sides and 20px from the bottom, with 8px gaps. Labels are 11px. The arrow sits just above the cards.

Tablets in portrait (width 600px or more and portrait):
- --u is 100vw / 760.
- The title is min(40px, 5.4vw) at top 130px. The body is 14px and 300px wide. The video card is 200×140.
- The links return to one centred absolute row with a 36px gap at 12px.
- Captions run in 4 columns.
- The foreground box height is the scene + 152px, with --mb 76px.
- The section 2 title is min(34px, 4.6vw). The cards are (100vw − 92px) / 3 wide with a 14px gap.

Short landscape phones (height at most 520px and landscape):
- --u is 100vh / 470.
- The links are a centred absolute row with a 22px gap.
- The title sits at the top-left, 58vw wide, clamp(15px, 2.6vw, 22px). The body is at the top-right at 11px.
- The video card, glyph column and arrow are hidden.
- The captions are a 4-column row 8px from the bottom.
- The foreground box height is the scene + 36px, with --mb 36px.
- The cards sit bottom-right at min(150px, 15vw) each.

Text is never smaller than 11px. Touch targets are at least 24px: the nav links get 6px vertical padding.

## 11. Reduced motion

With prefers-reduced-motion: reduce:
- There is no intro animation. The page shows its final state at once, and the stage gets the class "rm".
- Scrolling switches the state instantly. "is-s2" hides the foreground box and shows the section 2 plate.
- The card hover zoom has no transition.

## 12. Acceptance checklist

- The first frame is a zoomed-in scene (1.3) with no UI. Only a sliver of the right mound shows at the bottom-right edge.
- The scene settles to 1.0 by 1.35 s. The mounds glide in sideways along the bottom edge and meet in a V at the bottom centre by about 1.7 s.
- The nav links drop in one by one, 0.1 s apart.
- The title block slides down from behind its top edge. The body slides up from behind its bottom edge.
- The big word's letters fade up in the order 1, 2, 5, 4, 3, 6. The captions pop up left to right.
- One wheel tick down:
  - the title exits up into its mask;
  - the letters drop out left to right;
  - the mounds slide out sideways, left first;
  - section 2 text rises from below the screen on a glide-then-settle curve, with the paragraph and cards trailing;
  - the camera arcs to the angled view between 0.55 s and 2.25 s.
- One wheel tick up reverses it with no overlaps.
- The nav and glyphs never move during transitions.
- There is no horizontal scroll, and no UI block overlaps another, from 320×568 up to 2560×1440.`
  },
  {
    folder: 'finance-hand',
    title: 'Ostrel — Finance Hand',
    description: 'A finance hero where a green-screen hand holding a sage device turns in 3D to follow the cursor, over a circuit-wire backdrop with tilting finance cards and an oxblood About section.',
    type: 'Page',
    tint: '#e4e0d1',
    prompt: `# Finance Hand — 3D interactive finance hero (exact recreation prompt)

Build a single-page landing hero for an invented finance-automation product called **ostrel.** (lower-case wordmark with a full stop). The page has two stacked sections: a warm beige hero with a photographic hand holding a small sage-green device that **turns in 3D to face the cursor**, and a dark oxblood "About us" section with a large statement and three stats. Everything is flat, square-cornered and editorial; the only photographic element is the hand. No real brands anywhere.

## Assets (use these exact URLs)

1. Hand rotation clip (green screen, 1244×1664, 24 fps, 5.04 s, 121 frames, no audio): https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261201_070502_bacae70d-69f5-465a-a251-724e51cef5d2.mp4
2. Hand still on green (shown until the clip is cached, and for reduced motion): https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261201_070316_b451f241-844e-4014-9990-8d306472fdfd.png&w=900&q=90
3. Fonts from Google Fonts: Inter Tight 400 and 500; JetBrains Mono 400 and 500. Stylesheet: https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap

Total media: 1 video, 1 image, 2 font families. No other images: the logo, icons, wires, chips, charts and the bronze panel are all drawn in SVG/CSS.

The clip shows a dark-skinned left hand, forearm entering from the bottom right in a dark teal knit cuff, gripping a matte sage-green rounded-square device with a debossed five-petal asterisk and a warm amber light strip along its right and bottom edge. Over the clip the wrist rotates in one direction only: at the start the device is turned to the viewer's left (amber edge and thickness prominent), at about 36% of the clip it is face-on, at the end it is turned to the right (fingers and knuckles nearer the camera). The background is flat chroma green throughout.

## Colour tokens

- Hero background (beige): #e4e0d1
- Ink (text): #1b1613
- Taupe (second word of headline): #8f8279
- Muted text: #8a857a; dimmed half of hero paragraph: #8d887e
- Maroon (primary buttons, badges): #7b3237; hover #8d3b41
- Deep oxblood (about section, page backdrop): #2e1816
- Card background: #351b1b; card text #f3ebe3; card secondary text #a8958d
- Cream (about text, chips on dark): #efe6d8
- Wire stroke: #cfcabb; chip fill #dcd8c8 with 1px #d1ccbc border
- Pulse on wires: #b98a55
- Orange investor tile: #f26a2c

## Sizing system

Use a root font size of min(100vw / 143.2, 100vh / 86), so 1rem is 10px on a 1432px-wide design and the whole hero always fits one screen. Every dimension below is in rem at that scale. Hero height 100vh with a minimum of 86rem, overflow hidden, CSS perspective 140rem. Body font Inter Tight, antialiased.

## Hero — layers from back to front

**1. Wire layer (full bleed SVG, viewBox 1432×860, slice).** Nine thin 1.6px paths in the wire colour with 16px rounded corners, forming a circuit diagram that leaves the centre clear:
- left top: from the left edge at y262 to x140, down to y444, right to x296
- left: from the left edge at y318 to x280, then straight down to the bottom at x296
- a long line from the left edge at y500, stepping up to y452 at x86 and running right to x1136
- a long line from the left edge at y556, stepping up to y510 at x114, running to x1300, stepping down to y564 and out the right edge
- a stub from the left edge at y618 to x120
- a line rising from x140,y606 to y556, running right to x1280, stepping down to y622 and out the right edge
- right top (mirror of the first): from the right edge at y262 to x1290, down to y444, left to x1136
- right: from the right edge at y318 to x1152, then straight down to the bottom at x1136
- a short step at the right: x1340,y452 down to y500 and out the right edge
Four of these paths carry a travelling pulse: a 60px amber dash (2px, round caps, 75% opacity) that runs the length of the path in a loop of 7, 8, 9 and 11 seconds with staggered negative delays.

**2. Chip layer.** Eight small rounded chips (0.6rem radius, chip fill, hairline border, faint shadow) sitting on the wires, each with a row of tiny dots inside: a 2.7rem square at left (50% − 64rem, top 30.5rem); a tall 2.2×4.2rem chip (50% − 61.4rem, 43.2rem); 5.2×2.3rem (50% − 34.2rem, 44.1rem); 4.6×2.3rem (50% + 29rem, 44.1rem); 5.6×2.3rem (50% + 57rem, 44.1rem); 5.2×2.5rem (50% − 62.5rem, 60.6rem); a 2.7rem circle (50% + 60.4rem, 30.5rem); a 3.2rem square (50% + 57.4rem, 60.6rem).

**3. Asterisk node.** A 6rem tile at left 50% + 46.1rem, top 36.3rem, radius 1.3rem, light gradient #f1eee2 → #dedacb at 160°, soft drop shadow (0 1.2rem 2.2rem rgba(70,55,30,.2)) and a white inner top highlight, containing a 3.2rem near-black five-petal asterisk (five teardrop petals rotated 72° apart).

**4. Navigation (top, 1.4rem inset).** Left: a 25×4.7rem bar with a left-to-right gradient #dedacb → #cfcaba, holding a 2.6rem near-black rounded tile with a white asterisk, the wordmark "ostrel." (1.75rem, weight 500, −0.03em), and at the right end a 4rem square #3a1a1a menu button with two 1.9rem cream hairlines. Clicking it turns the lines into an X and wipes down (clip-path, 0.45s) a dropdown the width of the bar in #3a1a1a with four rows: Product 01, Automation 02, Pricing 03, Customers 04 (numbers in JetBrains Mono at 50% opacity; row hover #52262a). Right: two 4.7rem-high square buttons, "Log in" (maroon, cream text) and "Sign up" (white, ink text), 1.3rem weight 500, 1rem gap. Buttons lift 0.2rem on hover; white ones invert to ink.

**5. Headline block (centred, top 9rem).**
- Line "Backed by [F] Fernhollow": 1.65rem, weight 500; the F sits in a 1.6rem orange tile with white text.
- H1, two lines, 6.3rem, weight 400, line-height 0.96, letter-spacing −0.065em: "Smarter Financial" / "Management". "Financial" is taupe, the rest ink. Each word slides up from below its line (translateY 110% → 0, 1s, cubic-bezier(.2,.8,.2,1), 0.08s stagger) on load.
- Sub copy, 38rem wide, 1.75rem, line-height 1.42, muted: "Gain complete and confident control over each of your valuable assets with ease."
- Two 5.4rem-high square buttons with a 1.2rem gap: "Get started" (maroon) and "Request demo" (white), 1.5rem weight 500.

**6. The hand (the 3D centrepiece).** A canvas 42rem wide × 56rem tall (internal 660×880), horizontally centred with its left edge 20.2rem left of centre, bottom −7.5rem so the cuff is cut by the hero's bottom edge and the fingertips start just under the buttons.
- Rendering: draw the current frame through a WebGL fragment shader that keys out the green. For each pixel take d = green − max(red, blue); alpha = 1 − smoothstep(0.10, 0.38, d); suppress spill by pulling green down to 0.96 × max(red, blue), blended in by smoothstep(0.05, 0.16, d) so the sage device keeps its colour; output premultiplied alpha.
- Loading: show the keyed still first. Then play the clip once, muted and off-screen, and store a frame as a texture roughly every 0.068 s of media time (about 65 frames) so any pose can be shown instantly. Once the clip ends the cached frames take over. If autoplay is blocked, start on the first pointer press.
- Interaction: the horizontal cursor position chooses the frame. Cursor at the left edge shows the first frame, cursor in the middle shows the face-on pose (36% into the clip), cursor at the right edge shows the last frame (piecewise linear, slightly over-driven by 1.12 and clamped). The pose eases toward its target with an exponential follow (rate 9 per second), so the hand turns smoothly to "look at" the cursor. No fades or crossfades between frames.
- The canvas wrapper also moves in space: it shifts up to ±0.8rem horizontally and ±0.4rem vertically with the cursor, tilts on X up to ±3.5° with cursor height and rolls up to ±1.1°.
- Idle: before the first pointer move, after 4 s without movement, or when the pointer leaves the page, the virtual cursor drifts on slow sine waves (x: 0.5 ± 0.34 at 0.7 rad/s; y: 0.5 ± 0.2 at 0.45 rad/s), so the hand keeps turning gently by itself.

**7. Info block (bottom left, 2.4rem / 2.6rem inset, 51rem wide).** A JetBrains Mono tag "✻ /Info/" (1rem, #77726a, small asterisk icon), then 3.4rem below a paragraph at 3rem, line-height 1.075, −0.05em: "Ostrel helps finance managers automate manual work, gain real-time visibility into financial performance, and make faster, data-driven decisions with intelligent AI-powered automation." — ink up to "financial", the remainder in the dim grey.

**8. Finance cards (bottom right, 1.3rem / 2rem inset, 0.9rem gap, above the hand).** Two 27.5×19.6rem cards, radius 0.3rem, card background, shadow 0 1.6rem 3rem rgba(40,15,10,.22).
- Card 1 "Total Expenses", date "Feb 01, 2025 - Feb 05, 2025", amount "$ 678.23", badge "10.5%" + "from last month", legend "All categories": Dining & Drinks $603.19, Charity & Donations $44.70, Uncategorized $30.00.
- Card 2 "Total Income", same date, amount "$ 15,000.00", badge "9.5%", legend: Salary & Wages $7,000.00, Freelance Income $7,300.00, Uncategorized $700.00.
- Shared details: title 0.92rem weight 500; date 0.68rem in the secondary colour; top-right a cream icon tile (clock), a maroon icon tile (bars) and a maroon "Total ⌄" pill, each 1.75rem high; amount 1.85rem; the badge is a maroon mono chip with a small trend icon; bottom-left a 6.8rem donut (cream ring, 11-unit stroke, with a grey #8d8784 arc that draws in over 1.6s half a second after load); legend in 0.52–0.65rem type with cream bullet dots.
- 3D: each card tilts toward the cursor in a 90rem perspective — rotateY up to about ±22° × horizontal offset and rotateX ±18° × vertical offset (offsets measured from the card's own centre as a fraction of the viewport) — drifts up to ±0.6rem with the cursor, and carries a soft warm radial glare (rgba(255,225,190,.09), 22rem) that slides across it with the pointer.

**Parallax depths.** With the cursor offset from centre (−0.5…0.5), layers translate opposite to it by depth × 1.6rem (x) and × 1.2rem (y): wires −0.35 (moves with the cursor), headline 0.25, info 0.45, chips 0.7, asterisk node 1.9. The node additionally rotates in 3D: rotateY ±17°, rotateX ±15°, pushed 2rem toward the viewer. All pointer values are smoothed with an exponential follow (rate 7 per second when active, 2.2 when idle).

## About section (directly under the hero)

Deep oxblood background, cream text, centred, padding-top 10rem.
- Pill: cream 2.7rem-high tag with a small asterisk and "ABOUT US" (1.3rem, weight 500), with a faint 0.15rem cream outline.
- Statement, 88rem wide, 5.75rem, line-height 1.04, −0.055em, 6.4rem below the pill: "Ostrel [three tiles] helps finance managers eliminate manual work, gain real-time visibility into financial performance, and make faster, data-driven decisions through intelligent AI automation." After "Ostrel" sits a row of three overlapping rounded tiles (0.66em, colours #3b3432, #8c8683, cream) each with an asterisk; on hover the outer tiles fan out and rotate ±12°. Every word starts dim (#8b7b75) and turns cream in reading order as the section scrolls into view (progress = how far the paragraph's top has risen from 95% of the viewport height over a 75%-viewport distance; 0.35s colour transition per word).
- Stats, 13rem below: three equal columns separated by 1px cream hairlines at 45% opacity. Numbers 5.2rem, −0.05em, tabular: "500+", "80%", "$20B+"; labels 2.15rem in #b9aaa2: "Companies Optimizing", "Faster Financial Reporting", "Financial Data Processed". When the row is 40% visible the numbers count up from zero over 1.4s with a cubic ease-out.
- Bronze panel, 17rem below: a full-width 26rem-tall block with only the top corners rounded (1.6rem), filled with a metallic gradient at 100° (#6a4a37 → #3a211c → #3d241e → #8d7458 → #d8c7a4 → #9c8463 → #b9a583), darkened at top and bottom, with a blurred diagonal light streak whose horizontal position follows the cursor (20%–80%).

## Responsive and accessibility

- Below 760px: root size 100vw / 46; the hero becomes a normal stacked flow (headline, hand, info paragraph, cards one above the other); chips and the asterisk node are hidden; the statement drops to 3.4rem; stats stack with horizontal dividers.
- prefers-reduced-motion: no wire pulses, no headline slide-in, and the hand stays on the keyed still.
- All motion is transform-only; no opacity fades on the hand video.`
  },
  {
    folder: 'record-wall',
    title: 'Record Wall — Vinyl Shelf',
    description: 'A bright living-room wall with a projected music UI: browse album covers, or pull a vinyl spine from the shelf so the sleeve unfolds, the record slides out and a generated groove plays.',
    type: 'Page',
    tint: '#e9e9ec',
    prompt: `# Record Wall — interactive living-room wall with a pull-out vinyl shelf

Build a single full-viewport interactive scene as one HTML file with plain CSS and vanilla JavaScript (no libraries). A photograph of a bright white living room fills the screen; its big blank back wall carries a projected smart-home music interface, and a row of 44 vinyl record spines stands on the low ledge beneath it. The visitor browses a row of album covers on the wall, or pulls a record from the shelf: the sleeve rises out of its spine and unfolds on the wall, the vinyl slides out from behind it, a tonearm appears, and pressing play drops the needle and spins the record with a small generated groove. The wall always stays white — there is no colour change when a record is pulled. Recreate every value, string and asset below exactly.

## 1. Fonts and tokens

- UI font: **Manrope** (400, 500, 600, 800) from Google Fonts; fallbacks "Helvetica Neue", Arial, sans-serif.
- Mono font: **JetBrains Mono** (400, 500); fallbacks ui-monospace, Menlo, monospace.
- Ink \`#17181c\`; soft text = ink at 46 % opacity; page fallback background \`#e9e9ec\`; tooltip background ink with white text.
- Main easing cubic-bezier(.2, .8, .2, 1).
- The page never scrolls (html and body hidden overflow); text is not selectable.

## 2. Scene and coordinate system

- Room photo (2752×1536, 16:9): \`https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_090202_4d0fafbd-23da-4c57-9c79-70ab572912b6.png&w=2400&q=88\`
  A minimalist all-white room shot straight on: a huge blank wall with a faint lilac tint, a long low white ledge along its foot, a grey felt lounge chair on chrome legs at lower left, a round white coffee table with a small black box in the foreground, a white sideboard with a black turntable on the right.
- The photo is laid out on a fixed **1600 × 893 design canvas** which is scaled uniformly to *cover* the viewport and centred (scale = max(viewport width / 1600, viewport height / 893)); everything else is positioned in canvas pixels on top of it, so all elements stay locked to the photograph at any size.
- Wall area on the canvas: x 240–1265, y 62–640. Ledge: the spines stand with their feet at y ≈ 669, from x 420 to x 1226.
- **Responsive rule**: on narrow or tall viewports the photo is cropped at the sides; the interface box is the part of the wall that is actually visible (8 px inset), and the shelf shows only as many spines as fit in the visible ledge width (18.3 px each). Below 700 canvas px of visible wall, hide the weather block and bell, shrink the big title to 27 px, limit the title block to 58 % width, and reduce the player to its three buttons.

## 3. Wall interface (always visible)

- **Header** (28 px inset from the wall's sides, 22 px from its top, space-between):
  - Left: a 34 px round avatar photo \`https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_091142_4df1dac5-3f19-4814-8d95-b9e4deee83cf.png&w=160&q=88\`, the name **"Michael"** (16 px, weight 500) and under it "⇥  Logout" (10 px, soft).
  - Right, 34 px apart: a thin outline cloud-and-sun icon with **"18°C"** over "Little bit cloudy"; a centred live clock — current time as HH:MM (24 h) over the date as "Monday 30 November" (weekday, day, month; refreshed every 15 s); then a small bell icon separated by a 1 px vertical rule.
- **View toggle**, centred at the top of the wall (26 px down): a two-segment outlined control in 9 px uppercase mono — "Wall" and "Shelf" — the active segment filled ink with white text. "Wall" puts the current record back; "Shelf" pulls the cover currently in focus.
- **Hint**, centred low on the wall just above the spines: "Pull a record from the shelf" in 9 px uppercase mono, soft; hidden while a record is out.

## 4. Wall view: cover row

- A horizontal strip 158 px below the wall's top, 250 px tall, clipped to the wall, holding the twelve album covers as 120 × 120 squares with 9 px gaps, 4 px corner radius and a soft violet-tinted drop shadow (0 14px 26px −14px).
- One cover is "in focus": it is scaled 1.3×, gets 22 px extra margin on each side and sits exactly at the horizontal centre of the wall; under it a centred caption — artist (weight 600), album title, year (soft) — in 10 px.
- Changing focus slides the whole row (0.7 s) and re-scales the covers (0.6 s). Starts focused on the sixth cover.
- Interaction: drag left/right (one cover per 129 px, grab / grabbing cursor), mouse wheel or trackpad (one step per gesture), left/right arrow keys, or click any cover to focus it. Clicking the focused cover pulls that record.
- When a record is pulled the row fades out and drops 18 px.

## 5. The shelf

- 44 spines standing side by side on the ledge, each 17.4 px wide with a 0.9 px gap, heights varying deterministically between 101 and 111 px, each leaning by a tiny fixed angle (within ±0.85°) around its foot. A soft blurred contact shadow runs under the row.
- Each spine is a flat colour with a light highlight on its left edge and a dark inner shadow on its right, tiny rounded top corners; text runs bottom-to-top: the album title in 6.6 px Manrope 800 uppercase followed by the artist in 5.2 px mono at 75 % opacity; at the foot a small ring with a centre dot (a record glyph). Text is cream \`#f6f3ec\` on dark spines and ink on light ones (by luminance).
- Hover or keyboard focus lifts a spine 12 px and shows a dark tooltip above it: title (600) and artist (60 %).
- The pulled spine stays raised 34 px and slightly darkened until the record is put back.
- Order: the twelve illustrated albums are spread evenly through the shelf, each followed by three (every third one by two) of the plain albums.

### 5.1 The twelve illustrated albums (covers are 1:1 images)

1. **Cautionary Bloom** — Odessa Vale, 2017 · spine colour \`#f2d312\` · grade VG+ · €30 · first track "Moth Season" · yellow sleeve with a black engraved moth and wildflowers
   \`https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_090400_76b6c330-8f70-4c36-835d-34f2bb31b76c.png&w=800&q=85\`
2. **Salt Arcade** — The Paper Moths, 2011 · spine colour \`#d8ccb0\` · grade NM · €26 · first track "Low Tide Hymn" · cream paper sleeve with a teal diving helmet and crossed oars
   \`https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_091108_3bedfa0b-da92-44d1-88ea-c2f3a8693981.png&w=800&q=85\`
3. **Mesa Hours** — Lumen Kato, 2019 · spine colour \`#2c8c84\` · grade NM · €28 · first track "Dry Lightning" · teal sky over a red desert mesa
   \`https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_090438_64a26b3b-b0ef-47e6-90e6-d972bca28c84.png&w=800&q=85\`
4. **Slow Orbit** — Wren Halloway, 2021 · spine colour \`#e7c2c3\` · grade M · €34 · first track "Apogee" · dusty pink sleeve with a pale moon and a falling dancer
   \`https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_090504_0e399c06-9148-4e0c-bbd5-5535103f5ca0.png&w=800&q=85\`
5. **Third Summer** — Kid Meridian, 2016 · spine colour \`#ee4f4d\` · grade VG+ · €24 · first track "Blue Jacket" · coral clouds and a cyclist in a blue jacket
   \`https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_090544_acb269ad-4031-4c64-8d4b-ab755b86cec1.png&w=800&q=85\`
6. **Profile in Grey** — Imani Rhodes, 2014 · spine colour \`#18181a\` · grade NM · €32 · first track "Upturned" · black-and-white profile portrait
   \`https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_091343_6b4e429d-c76b-47ba-b24a-32e075a56f13.png&w=800&q=85\`
7. **Kaleido** — Sable Arcade, 2009 · spine colour \`#d65f2a\` · grade VG · €19 · first track "Diamond Eyes" · painted patchwork of diamonds and eyes
   \`https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_090724_281119a3-bfb3-43e1-b1d9-115c6464875b.png&w=800&q=85\`
8. **Night Swim** — Nova Tern, 2022 · spine colour \`#222a6c\` · grade M · €36 · first track "Portal" · indigo dunes with a glowing violet doorway
   \`https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_090751_d9ffd9d8-0b0c-4024-b6a5-b6eb642138a0.png&w=800&q=85\`
9. **Soft Machines** — Halcyon Dept, 2018 · spine colour \`#d61f5b\` · grade NM · €27 · first track "Bloomfilter" · blurred bands of pink, crimson and green
   \`https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_090846_980d0c2a-fb8e-4042-b673-c450a322bbbd.png&w=800&q=85\`
10. **Field Recordings** — Marlo Finch, 2013 · spine colour \`#b6995c\` · grade VG+ · €22 · first track "Bare Tree" · film photo of a golden field with a bare tree
   \`https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_091235_e3b77c94-f495-40b5-b2bb-949a99ba064a.png&w=800&q=85\`
11. **Red Room** — Ottoline, 2020 · spine colour \`#c5141d\` · grade NM · €29 · first track "Eyes Closed" · red duotone portrait with braids
   \`https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_091006_ee5809cd-2a07-4a43-b98a-09c8250bb061.png&w=800&q=85\`
12. **Static Bloom** — Glass Canyon, 2015 · spine colour \`#0d0d0f\` · grade VG+ · €25 · first track "Carrier Wave" · black sleeve with a white sine wave
   \`https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_091037_9f5d0ca4-8c4a-4348-85da-85a2153b2c61.png&w=800&q=85\`

### 5.2 Thirty-two plain albums (title — artist (colour))

Harbour Lights — Tessa Quill (#3d6b8e); Paper Planets — Moss & Ivory (#8a9a5b); Good Static — Rue Calder (#e08a2e); Lowlands — The Fennel Club (#5c4a3d); Undertow — Mira Sol (#1f4e5f); Golden Hour Tapes — Bo Lindqvist (#d9a441); After the Parade — June Okafor (#b23a48); Small Engines — Pilot Year (#6c757d); Velvet Static — Anouk Vey (#6a3d9a); Northern Rooms — Hollis Park (#3a5a40); Saltwater Hymns — Dune Choir (#7fb7be); Plain Language — Ada Brandt (#e9e2d0); Long Division — Kestrel Hours (#c1440e); Second Light — Yuki Marrow (#f0a6ca); Night Buses — Tom Ferrant (#14213d); Green Room — Sunday Static (#2a9d8f); Loose Change — Petra Vale (#9c6644); Halfway Houses — The Quiet Sea (#577590); Tangerine Sky — Lola Beck (#f3722c); Open Windows — Arlo Senn (#a7c957); Minor Planets — Odd Numbers (#4a4e69); Paper Tigers — Ines Roux (#e63946); Slow Dissolve — Hana Whit (#cdb4db); Bright Corners — Field Day (#ffb703); Cold Harbour — Elias Rook (#264653); Sugar Glass — Mono Lake (#ff8fab); The Long Way — Cass Arden (#606c38); Quiet Riot Act — Vera Lune (#22223b); Tin Roof — Delta Fold (#bc6c25); Swimmers — Oslo Fern (#48cae4); Homecoming — Nell Travers (#7f5539); Parallels — Atlas Minor (#e5e5e5)

Each plain album gets a drawn square sleeve in its own colour with the artist name in bold caps top-left, the year in mono top-right, the title in bold bottom-left, and one of five simple motifs in a slightly lighter or darker shade, cycling in order: concentric rings; diagonal stripes; a sun disc over a horizon band; a grid of dots of varying size; a row of rounded waveform bars. Years run 1998 onward, grades cycle VG+, NM, VG, M, prices fall between €14 and €36.

## 6. Pulling a record (Shelf view)

Triggered by clicking any spine (or the focused cover, or "Shelf").

1. **Sleeve**: a 260 × 260 cover with a deep soft shadow, positioned 143 px below the wall's top and centred 30 px left of the wall's centre. It starts exactly over the clicked spine — squeezed to the spine's width and height and darkened to 70 % brightness — and over 0.82 s (ease cubic-bezier(.3, .7, .2, 1)) rises and unfolds to full size, passing a midpoint where it is about a quarter wide and already most of its height.
2. **Vinyl**: when the sleeve lands, a 236 px black disc with fine concentric grooves, a subtle rotating sheen and a centre label in a shade of the album colour slides 128 px to the right from behind the sleeve (0.8 s), so a little over half of it shows.
3. **Tonearm**: fades in to the right of the disc — a round pivot, a thin 112 px rod and a small angled headshell, all ink — resting at −8°.
4. **Title block**, bottom-left of the wall above the spines, rising 14 px as it fades in: artist in 9 px uppercase mono; album title in Manrope 800, 44 px, uppercase, line-height 0.92, letter-spacing −0.04em; then "GRADE · LP · €PRICE · YEAR" in 9 px mono, soft.
5. **Player card**, bottom-right, 236 px wide: frosted white (55 % white, 10 px backdrop blur, hairline border, soft shadow, 9 px radius) with a 40 px cover thumbnail, "Title · Artist" over the first track name (10 px, ellipsised), a four-bar equaliser, and previous / play-pause / next icon buttons.
6. The wall itself does **not** change colour.

Pulling another spine while one is out swaps directly: the old spine drops back, the new sleeve rises from its own spine. Previous / next (and the arrow keys) step through the visible shelf in order.

**Putting it back**: clicking the sleeve, pressing Escape or choosing "Wall" retracts the vinyl, fades the text, and after 0.22 s the sleeve folds back down into its spine in 0.52 s; then the cover row returns.

## 7. Playback

- Clicking the vinyl, the play button or pressing Space toggles play.
- Playing: the tonearm swings to +27° onto the record (0.9 s), the disc spins one turn every 1.8 s, the equaliser bars bounce and the play icon becomes pause.
- Sound is synthesised in the browser with the Web Audio API — no audio files: soft vinyl crackle (sparse clicks in filtered noise), a quiet three-note triangle pad and a gentle plucked sine arpeggio on a six-note scale. Root note, note order and tempo are derived from the record's shelf position so every record sounds different. Volume fades in over 1.2 s and out in 0.25 s. Pulling another record or putting it back stops playback.

## 8. Accessibility and motion

Spines are real buttons labelled "Title by Artist"; the disc and sleeve are labelled "Play record" and "Put the record back". With reduced-motion preference all transitions and the unfold animation become instant.`
  },
  {
    folder: 'stride',
    title: 'Stride — Plant Protein Bar',
    description: 'A five-flavour protein bar site with one real-time 3D wrapper that sweeps along a hero arc, flips inside a pinned section, spins through an ingredient storm and lands on its own shop card.',
    type: 'Page',
    tint: '#ab9ac4',
    prompt: `# Stride — plant protein bar site with one travelling 3D bar

Build a single-file, four-section landing page for a fictional plant protein bar brand called **Stride**. The page sells five bar flavours. Its centrepiece is a real-time 3D bar wrapper (Three.js / WebGL). Every bar on the hero arc is 3D. The bar you pick in the hero then travels down the page as one object:
- It flies into a pinned "what's inside" section and flips 180° at every step.
- It spins through a storm of its own ingredients.
- It lands exactly on its own card in the shop grid.

The background of the hero and section 2 always takes the active flavour's colour. When the flavour changes, the new colour grows out as a circle from behind the centre bar.

Recreate the page exactly as described below: every element, value, asset URL, font, animation and interaction.

---

## 1. Assets

Every image and video is a direct Higgsfield result link. Images go through the images.higgs.ai resizer. Do not re-host, crop or slice any asset into separate files. Small items are shown as CSS \`background-position\` crops of one sheet, and as WebGL texture crops of that same sheet.

| Asset | URL | How it is used |
|---|---|---|
| Wrapper + ingredient sheet (transparent PNG, 2688 × 1520 source px) | \`https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261116_132032_30242d8c-5062-4d60-8a3d-238f0a2ff788.png&w=2200&q=85\` (raw result: \`https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261116_132032_30242d8c-5062-4d60-8a3d-238f0a2ff788.png\`) | Set as the CSS custom property \`--sheet\` on \`:root\` (\`url("…")\`). Every \`.spr\` element uses it as \`background-image\`. The same URL is loaded once more as an \`Image\` with \`crossOrigin="anonymous"\` to build the WebGL textures (the server sends \`Access-Control-Allow-Origin: *\`). |
| Intro clip (Kling 3.0, MP4, 1280 px wide) | \`https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261116_131908_b6239896-c077-450c-ad91-575153973fcf.mp4\` | Full-screen intro video. Bar chunks, oats and berries burst toward the camera on a lilac background. |
| Three.js 0.160.0 | \`https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js\` | Loaded through an import map as \`three\`. |
| RoomEnvironment | \`https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/environments/RoomEnvironment.js\` | Import map prefix \`three/addons/\` → \`https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/\`. Used for soft reflections on the foil. |

### Crop boxes on the sheet (source pixels, \`[x, y, w, h]\`)

All five wrappers sit upright in one row. Each one has crimped seals at the top and bottom (about 6% of its height each). The wrapper colour matches its flavour. The art reads STRIDE / flavour name / ingredient photo / "PLANT PROTEIN BAR" / "12G PROTEIN".

| # | Flavour | Wrapper box | Flavour colour | Ingredient bit used |
|---|---|---|---|---|
| 0 | Peanut Cocoa | 98, 145, 403, 849 | \`#b79474\` | bit 1 |
| 1 | Berry Oat | 620, 145, 402, 849 | \`#ab9ac4\` | bit 0 |
| 2 | Salted Caramel | 1137, 145, 402, 849 | \`#d1ad6c\` | bit 2 |
| 3 | Mint Chip | 1661, 145, 402, 849 | \`#94bdb4\` | bit 3 |
| 4 | Strawberry | 2184, 145, 403, 849 | \`#d396a7\` | bit 4 |

The ingredient bits sit in a second row below the wrappers:

| Bit | Box | Content |
|---|---|---|
| 0 | 650, 1090, 340, 305 | blueberries and raspberry |
| 1 | 110, 1125, 280, 255 | chocolate chunks and peanuts |
| 2 | 1175, 1110, 320, 285 | salted caramel cube |
| 3 | 1680, 1085, 380, 305 | mint leaves and dark chocolate |
| 4 | 2280, 1095, 250, 295 | half strawberry |

**CSS sprite crop.** For a box \`(x, y, w, h)\` with optional padding \`pad\`, first enlarge it: x − pad, y − pad, w + 2·pad, h + 2·pad. Then set:
- \`background-size\`: \`SW/w × 100%\` horizontally and \`SH/h × 100%\` vertically, where SW = 2688 and SH = 1520.
- \`background-position\`: \`x/(SW − w) × 100%\` horizontally and \`y/(SH − h) × 100%\` vertically.

Wrappers always use pad = 4. Bits use pad = 0.

## 2. Fonts

Self-host the latin WOFF2 files. In the standalone file they are base64 data URIs.

| Family | Weights | Source | Role |
|---|---|---|---|
| Archivo Black | 400 | Google Fonts | Display caps: hero title, section headlines, outline numbers, card names, builder headline. Class \`.disp\`: uppercase, letter-spacing −0.01em, line-height 0.92. |
| Inter (variable) | 100–900 | Google Fonts | UI text: nav, brand wordmark (800, tracking 0.06em), buttons. |
| DM Mono | 400, 500 | Google Fonts | Captions, the "Autoplay" label, the Skip pill, the shop caption, the builder price and the count markers. |

All four use \`font-display: swap\`. Before the bar backs are drawn on canvas, the code awaits \`document.fonts.load\` for Archivo Black 400, DM Mono 400 and 500, and Inter 700.

The reel's display face is a rounded heavy sans that couldn't be identified. Archivo Black is the closest free match.

## 3. Head, tokens and scaling

- **Head:** title "Stride: Plant Protein Bars"; meta description "Five bold flavours of plant protein bar. Pressed, not baked."; viewport \`width=device-width, initial-scale=1, viewport-fit=cover\`.
- **Colour tokens:**
  - \`--ink\` \`#1c1a1f\` (text)
  - \`--cream\` \`#f0e8e0\` (page and shop background)
  - \`--dark\` \`#191a1e\` (builder background)
  - \`--flav\` (the live flavour colour, default \`#ab9ac4\`)
- **Ease token:** \`--ease: cubic-bezier(.22,.8,.24,1)\`.
- **Scaling:**
  - Hero unit: \`--u = min(100vw/1440, 100vh/900)\`. The hero is laid out on a 1440 × 900 frame centred in the viewport.
  - Scrolling sections use a width unit: \`--w = 100vw/1440\`.
  - Nav unit: \`--n = min(100vw/1440, 1px)\`.
  - Section 2 uses a fixed 1440 × 900 frame (390 × 780 on phones), scaled with \`transform: translate(-50%,-50%) scale(k)\` from the centre of the viewport. Desktop k = min(vw/1440, vh/900); phone k = min(vw/390, vh/780).
  - Below 820 px wide, a separate phone layout applies.
- **Body:** \`overflow-x: hidden\`. While the intro plays, the body has class \`locked\`, which sets \`overflow: hidden\`.

## 4. Layering (important)

There is one \`<canvas id="gl">\`, the first element in \`<body>\`:
- Styles: \`position: fixed; inset 0; width 100vw; height = innerHeight px; z-index: 2; pointer-events: none\`.
- Every 3D bar on the page is drawn into it.
- Section backgrounds are not positioned with a z-index, so they paint underneath the canvas.

What sits above the canvas:
- hero title (z 60), next button (z 60), Autoplay button (z 60)
- nav (z 50)
- intro (z 100)
- section 2's front layer: a separate \`position: fixed\` element at z-index 3, described in §8

What sits under the canvas:
- hero counter (z 1), rings, floating bits
- section 2's big outline number
- everything in the shop and the builder

The hero must not use \`isolation\` or create any other stacking context, or the title would fall under the canvas.

## 5. The 3D bar

### Geometry: one shared shape for every flavour

The wrapper is 1 unit wide and BH = (849 + 8)/(403 + 8) ≈ 2.085 units tall (the aspect of the padded art crop). It is made of two surfaces, a front and a back. Each is a \`PlaneGeometry(1, BH, 30, 64)\`, with every vertex pushed out along z.

For a vertex with plane UV (u, v):
- ex = |2u − 1| (0 at the centre line, 1 at the side edges)
- ev = min(v, 1 − v) (0 at the top and bottom ends)
- crimp band CR = 0.062

How far each vertex is pushed out:
- **Inside the crimp band (ev < CR):** a flat seal with vertical crimp teeth. z = 0.006 + 0.006·|sin(u·π·34)|.
- **Everywhere else:** a puffed pillow.
  - across = (max(0, 1 − ex^2.6))^0.62
  - along = (clamp((ev − CR)/0.11, 0, 1))^0.7
  - z = 0.012 + 0.118·across·along + 0.004·sin(23u + 31v)·across (the last term is a faint crinkle)

The front surface uses +z. The back surface uses −z, with u mirrored in its UVs (u → 1 − u) and every triangle's winding reversed so it faces outward. Recompute the normals for both.

The two surfaces meet at the side edges and the seals, so the wrapper is closed. One geometry pair is shared by every bar.

### Textures, per flavour

**Front:** the wrapper's padded crop from the sheet, drawn into a canvas.
- Canvas width = round((w + 8)·1.5·0.75); height = width·BH.
- Source rect = box ± 4 px, multiplied by \`naturalWidth/2688\`, because the resizer serves a 2200 px wide image.

**Back:** drawn in code inside the same silhouette.
1. Draw the crop mirrored horizontally. This gives the alpha outline and the crimp shading.
2. With \`source-atop\`, fill the body between the seal bands with the flavour colour at 0.9 alpha. Fill both seal bands (each 7.5% of the height) at 0.35 alpha, so the crimp texture still shows.
3. Lay a horizontal sheen gradient over the body:

   | Position | Colour |
   |---|---|
   | 0 | rgba(0,0,0,.10) |
   | 0.28 | rgba(255,255,255,.14) |
   | 0.5 | transparent |
   | 0.8 | rgba(0,0,0,.04) |
   | 1 | rgba(0,0,0,.14) |

4. Draw the text and panels. W and H are the canvas width and height. Ink = the flavour colour mixed 78% toward \`#1c1a1f\`.
   - "STRIDE" in Archivo Black at 0.085W, centred at 15% height.
   - "<FLAVOUR> · 50 G" in DM Mono 500 at 0.042W, at 18.5% height.
   - A nutrition panel: a white rounded rectangle at 92% opacity, from x 15% to 85% and y 21.5% to 57.5% (radius 0.03W).
     - "NUTRITION" in Archivo Black at 0.058W.
     - "Serving size 1 bar (50 g)" in DM Mono 0.032W.
     - A solid rule.
     - Seven rows, label on the left and value on the right, with a hairline under each: Calories 210 / Protein 12 g / Total fat 9 g / Carbohydrate 22 g / Fibre 6 g / Sugars 8 g / Salt 0.2 g. The first two rows are DM Mono 500; the rest are 400. Rows are 3.4% of the height apart.
   - "INGREDIENTS" in DM Mono 500 at 62% height. Below it, the flavour's ingredient list wrapped to 70% width, in DM Mono 0.034W with 2.2% line spacing:
     - Peanut Cocoa: "Peanuts, oats, dates, cocoa, pea protein, sea salt."
     - Berry Oat: "Oats, blueberries, raspberries, dates, pea protein, almonds."
     - Salted Caramel: "Dates, cashews, oats, pea protein, sea salt, vanilla."
     - Mint Chip: "Oats, dark chocolate, almonds, pea protein, peppermint oil."
     - Strawberry: "Oats, strawberries, dates, cashews, pea protein, lemon."
   - A barcode on a white rounded card at 73.5% height: bars of seeded random widths, with a small number line under them.
   - "PRESSED, NOT BAKED" in DM Mono 500 at 88.5% height.

Both textures use \`CanvasTexture\`, \`colorSpace = SRGB\`, \`anisotropy = 8\`.

### Materials, lighting and camera

**Material:** each bar has its own \`MeshPhysicalMaterial\` for the front and for the back, so each bar can fade on its own:
- \`map\` = the flavour texture; changing flavour only swaps the map
- \`transparent: true\`, \`alphaTest: 0.5\`, so the silhouette follows the art
- \`roughness 0.45\`, \`metalness 0\`, \`clearcoat 0.5\`, \`clearcoatRoughness 0.32\`, \`envMapIntensity 0.42\`

**Lighting:**
- Environment: \`PMREMGenerator.fromScene(new RoomEnvironment(), 0.04)\`
- Ambient light: white, 0.55
- Directional key light: white, 1.1, from (−0.6, 0.9, 1.4)
- Renderer: \`antialias\`, \`alpha\`, sRGB output, no tone mapping
- Pixel ratio: min(devicePixelRatio, 2), or 1.75 below 820 px wide

**Shadow:** each bar has a soft contact shadow behind it. It is a separate plane, 1.25 × 1.04·BH units, using a radial-gradient canvas texture (rgba(30,18,40,.55) fading to transparent), with \`depthWrite: false\` and \`renderOrder −1\`:
- Position: 5% of the bar's height lower than the bar, and 0.32·height behind it.
- Same z-rotation as the bar.
- Width scaled by max(0.3, |cos(ry)|), so it narrows when the bar turns edge-on.
- Opacity 0.5·opacity·shadow factor.

**Camera:**
- D = clamp(1500·min(vw/1440, vh/900), 1000, 2200)
- \`PerspectiveCamera\` at (0, 0, D), fov = 2·atan((vh/2)/D) in degrees, near 10, far 4D

At this fov, one world unit equals one CSS pixel at z = 0.

**Placing a bar from a screen-space state** \`{x, y, h, rz, ry, rx, z, op, sx, sy, shadow}\` (x, y = the centre in viewport px; h = the height in px; angles in CSS degrees):
- group position = (x − vw/2, vh/2 − y, z)
- scale = h/BH, multiplied by sx on x and by sy on y
- rotation order \`ZYX\` (so the CSS \`rotateZ(rz) rotateY(ry)\` order holds), with rotation = (rx·π/180, ry·π/180, −rz·π/180)
- the bar is hidden when op ≤ 0.01

## 6. Section 1 — Hero carousel (\`#flavors\`)

- **Size and background:** height 100svh (minimum 300 px), \`overflow: hidden\`, background \`var(--flav)\`.
- **Children, in order:**
  1. \`.reveal\`: absolute, inset 0, background \`var(--rv)\`, \`clip-path: circle(0 at 50% 50%)\`. This is the colour-change layer.
  2. \`.rings\`: centred at 50% / 41%, 2200u square, \`repeating-radial-gradient(circle, rgba(255,255,255,.13) 0, rgba(255,255,255,.02) 40u, rgba(255,255,255,.13) 80u)\`, masked by \`radial-gradient(circle, #000 0 22%, rgba(0,0,0,.55) 34%, transparent 52%)\`.
  3. \`.bits\`: five floating ingredient sprites.
  4. \`.arc\`: a transparent hit area for touch swipes (\`touch-action: pan-y\`).
  5. The next (→) button, the title (h1), the counter and the Autoplay button.

### Arc layout (3D bars drawn on the canvas)

The arc centre is (cx, cy):
- cx = vw/2
- desktop: cy = heroHeight/2 − 78u
- phone (<820 px): cy = 40% of the hero height, with u = min(vw/560, heroHeight/980) and an extra x spread of 1.02

The slots are defined by the offset k from the centre:

| \\|k\\| | dx (u) | dy (u) | height (u) | rz (°) | ry (°) |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 430 | 0 | 0 |
| 1 | 245 | 24 | 330 | 4 | 16 |
| 2 | 452 | 44 | 312 | 8 | 26 |
| 3 | 660 | 80 | 296 | 12 | 34 |
| 4 | 860 | 118 | 280 | 15 | 40 |

- **Between slots:** interpolate linearly for fractional k. dx, rz and ry take the sign of k; |k| is capped at 4.
- **Depth:** z = −|k|·34u.
- **Fade:** opacity is 1 up to |k| = 3.3, then fades to 0 by |k| = 3.9.

**Bar index:** a float \`pos\` (the bar index at the centre) is tweened. An integer \`target\` is the selected bar. The bar at index j has flavour j mod 5 and offset k = j − pos. A pool of 11 bars covers j = floor(pos) − 5 … floor(pos) + 5. The selected bar jT = round(target) is not drawn from the pool; it is the **traveller** (§10).

**Idle float**, per bar: b = sin(now/4600·2π + 1.37j). y −= (0.5b + 0.5)·9u, and rz += 0.4b.

### Hero text and controls

- **Title** (\`#title\`, h1, Archivo Black):
  - Centred, top = 50% + 265u, 96u, ink colour, \`aria-live="polite"\`.
  - On desktop the size is min(96u, 760u·100/w), where w is the name's width in Archivo Black at 100px (measured on a canvas). Long names such as "SALTED CARAMEL" shrink so they never run into the counter. The size is set when the swap starts, on resize, and once the font has loaded.
  - Each word is a no-wrap inline-block of per-letter spans, so a narrow screen breaks between words, never inside one.
- **Counter** (\`#count\`):
  - Archivo Black, 200u, transparent fill with a 1.5px rgba(255,255,255,.9) text stroke.
  - Top 50% + 215u, right edge 28u inside the 1440 frame, z 1 (under the bars).
  - Shows the flavour number "01"–"05". Every wrapper prints 12G protein, so the number shows the flavour, not grams.
- **Next button** (\`#play\`, aria-label "Next flavour"):
  - White circle, 52u, centred at 50% / 50% + 200u, shadow 0 6px 20px rgba(40,28,60,.12).
  - Contains an 18u ink right arrow: a shaft and a chevron head, 1.9 stroke, round caps.
  - Hover: scale 1.08 and the arrow nudges 2px right. Active: scale 0.94. Click advances one bar.
- **Autoplay toggle** (\`#auto\`, advances every 3200 ms of no interaction):
  - Position: right 40u inside the frame, top 50% + 170u.
  - A 26 px ring (1.3px white border) holding a pause glyph (two rounded bars) or a play glyph, followed by "AUTOPLAY" in DM Mono 500, 11px, tracking 0.14em, white.
  - \`aria-pressed\` reflects the state. On by default (off under reduced motion).
  - When on, it advances one bar every 3200 ms of no interaction, only while the hero is at least 60% in view and the tab is visible.
- **Floating bits** (sprites, blurred 1.5px):

  | Position (x / y of the hero) | Base size (u) | Rotation | Bit |
  |---|---|---|---|
  | .12 / .20 | 120 | −18° | 0 |
  | .86 / .18 | 96 | 22° | 2 |
  | .07 / .74 | 84 | 12° | 3 |
  | .655 / .15 | 78 | −10° | 4 |
  | .205 / .885 | 70 | 30° | 1 |

  - Sizes are 1.3× on phones, and bits 1, 3 and 4 are hidden there.
  - After the entrance, each fades from 0 to 0.6 over 900 ms (delay 300 + 90i ms).
  - Then each drifts forever with a composite-add animation: translate (±12–14 px, −(22 + 3i) px) and rotate ±10–12° and back, over 7000 + 900i ms, ease-in-out.

### Changing flavour (measured frame by frame from the reference)

**Drag** (mouse or touch, pointer events on \`.arc\`, which has \`touch-action: pan-y\` so vertical swipes still scroll the page):
- **Start:** \`pointerdown\` (primary button) records the start x and the current \`pos\`. The drag only begins once the pointer has moved more than 6px horizontally. At that point the running tween stops, the pointer is captured, and \`body.dragging\` is set (cursor \`grabbing\`, no text selection).
- **While dragging:** pos = pos0 − dx/slotPx, where slotPx = 245u × the x spread. The bars follow the pointer live along the arc, and every arc rule (scale, tilt, depth, fade) applies at the fractional position.
- **Velocity:** the code keeps a smoothed velocity in slots per ms (each new sample lerped in at 0.4).
- **Release:** the bars snap to round(pos + clamp(v·220, −2, 2)), so a flick carries on by up to two extra bars. The snap goes through \`goTo\` over max(380, 650·min(1, |to − pos| + 0.35)) ms with the glide curve. The flavour change (colour circle, title, counter) fires on release if the centre flavour changed.
- **Cancel:** a \`pointercancel\` (such as the browser taking over a vertical scroll) snaps the same way unless the bars are already within 0.02 of a slot.
- **Autoplay** is paused while a drag is in progress, and every move counts as interaction.

**Tap or click** (a press that moved 6px or less): raycast from the point against the visible 3D bars. Hitting a bar k slots away runs \`goTo(target + k)\`.

**Other controls:** the → next button and the → key run +1; the ← key runs −1. The arrow keys only work while the hero is at least half in view.

**Cursor (mouse only):** a pointer over a bar (raycast on mousemove), \`grab\` elsewhere on the hero, \`grabbing\` while dragging.

**Slide:** \`pos\` tweens to the new target over 650 ms, plus 160 ms per extra slot, with \`cubic-bezier(.25,.75,.2,1)\` solved per frame. This curve is fitted to the reel: half the distance in about 130 ms, then a long, soft glide to rest.

**At 12% of the slide:**
- **Colour reveal (feathered circle):**
  - \`.reveal\` gets \`--rv\` = the new colour.
  - Its \`mask-image\` (with the \`-webkit-\` prefix) is set every frame to \`radial-gradient(circle at cx cy, #000 (r − f), transparent r)\`, where r = R·ease(t), the feather f = max(60px, 0.35r), and R = 1.45 × the distance from the arc centre to the farthest hero corner.
  - It runs over 420 ms with the same glide curve, driven from the frame loop.
  - When it finishes, \`--flav\` = the new colour (so section 2 changes too), \`--rv\` resets to transparent and the mask is cleared. A new click finishes any running reveal at once.
- **Title letter-rise with fade:**
  - Old letters move to −110% and fade to 0 over 300 ms, \`cubic-bezier(.45,0,.75,.3)\`, staggered 11 ms per letter.
  - New letters rise from +110% and fade from 0 over 620 ms, \`cubic-bezier(.22,1,.36,1)\`, with a 120 ms delay plus 22 ms per letter.
  - The direction flips when going backwards.
- **Counter, soft crossfade:**
  - Out: drifts up 10px and fades over 220 ms, \`cubic-bezier(.5,0,.75,0)\`.
  - The text swaps 60 ms later.
  - In: rises from 14px below and fades up over 380 ms, \`cubic-bezier(.22,1,.36,1)\`. Both use the CSS \`translate\` property.

**Smooth scrolling (desktop mouse or trackpad only):**
- Wheel events are intercepted (non-passive, \`preventDefault\`) and added to a target scroll position, clamped to the page height.
- Each frame, the page glides toward the target: current += (target − current)·(1 − e^(−dt/120 ms)), followed by \`scrollTo\`. It stops within 0.5 px.
- It is skipped for ctrl+wheel, sideways wheel, touch devices, reduced motion and while the intro locks the body.
- A key press or pointer press hands control back to native scrolling.

**Also on every flavour change:**
- The shop card of that flavour gets class \`live\`, which hides its flat sprite because the 3D bar sits there.
- If section 2 is on step 04, its headline fades to the new flavour name.

## 7. Intro → hero entrance

- **Intro layer** (\`#intro\`): fixed, inset 0, z 100, background \`#ab9ac4\`. The video covers it (\`object-fit: cover\`), muted, \`playsinline\`, \`preload="auto"\`.
- **Skip pill:** top 28u, right 36u, 38px tall, 18px side padding, radius 99px, white at 85% with an 8px backdrop blur, DM Mono 500 12px, tracking 0.12em, uppercase "Skip intro". Clicking it enters the hero at once.
- **Playback:** start playback at 0.55 s as soon as the video can play. The script runs as a module after three.js loads, so check \`readyState ≥ 3\` first and start immediately if it is already ready. Otherwise wait for \`canplay\`.
- **Logo:** at 4.6 s (or on \`ended\`, on \`error\`, or if playback hasn't started after 3.5 s), pause and switch the intro to a cream background showing the logo stamp: a 120u circle mark plus "STRIDE" in Inter 800, 72u, tracking 0.06em. The stamp pops from scale 0.72 / opacity 0 to 1.04 at 70% to 1, over 380 ms ease-out. Hold for 650 ms, then enter the hero.
- **Failsafe:** if the hero hasn't been entered after 9 s, enter it.

**Hero entrance:**
- The intro hides and the body unlocks.
- The nav slides from −110% to 0 over 900 ms, \`cubic-bezier(.22,.9,.24,1)\`.
- The rings fade and scale from 0.85 to 1 over 1100 ms ease-out.
- The next button, counter and Autoplay fade in over 600 ms at delays of 500, 620 and 740 ms.
- \`pos\` tweens from −2.6 to 1 over 1700 ms with \`cubic-bezier(.16,1,.3,1)\`, so all the bars sweep in from the right and land softly along the arc.
- Autoplay waits 3200 ms after any interaction.
- The bits start drifting.
- The starting flavour is Berry Oat (index 1, counter "02").

## 8. Section 2 — "Inside" (\`#inside\`), pinned, with the bar flipping

**Structure:**
- The section is 500vh tall with background \`var(--flav)\`.
- \`.pin\` is \`position: sticky; top 0; height 100svh; overflow hidden\`. It holds:
  - \`.in-dark\`: an overlay of \`#120d16\` at opacity 0, used for the storm.
  - The back frame (1440 × 900, scaled), which holds the outline step number \`.in-num\` and an empty placeholder box \`#inBar\`. The 3D bar is drawn into that box's screen rectangle.
    - \`.in-num\`: Archivo Black 428px, left 510 / top 240 / width 640, centred, transparent with a 1.6px white stroke.
    - \`#inBar\`: left 665, top 110, 330 × 694.
- **Front layer:** a separate element after the section, \`#inFront\`, \`position: fixed\`, 100vw × 100svh, z 3, \`pointer-events: none\`. A sticky element is its own stacking context, so it cannot rise above the canvas; this fixed layer can.
  - Each frame, its transform is \`translateY(pinY)\`, where pinY = section top if that is > 0; otherwise section bottom − vh if the bottom is above the viewport bottom; otherwise 0. That reproduces sticky.
  - It is only visible while the section intersects the viewport.
  - It holds a second 1440 × 900 scaled frame and the storm layer:
    - **Headline** \`.in-head\`: Archivo Black 88px, cream, line-height 0.93, left 40 / top 300.
    - **Step icons** \`.in-icons\`: left 1292 / top 310, a 4px grid of four 66px circles with a 1.5px white border and 26px line icons (leaf, four grains, heart, bolt). The active one is filled cream with ink icons. The icons take pointer events; clicking one smooth-scrolls to the middle of that step.
    - **Caption** \`.in-cap\`: DM Mono 14px, tracking 0.14em, uppercase, white at 92%, right-aligned at right 42 / top 596.

**Scroll mapping:** p = clamp(−sectionTop/(sectionHeight − vh)).
- Steps: step = floor(min(p, 0.759)/0.19), giving 4 steps.
- Storm: q = clamp((p − 0.76)/0.24).

**Steps:**

| Step | Headline | Caption | Bar angle (ry) |
|---|---|---|---|
| 01 | REAL FOOD, / FIRST | Oats, nuts, fruit. / Nothing you can't say. | 0° (front) |
| 02 | PRESSED, / NOT BAKED | Real ingredients. / Clean energy. | 180° (back, nutrition panel) |
| 03 | WRAPPED / SAME DAY | Cold-pressed at dawn. / Sealed by noon. | 360° (front) |
| 04 | the selected flavour's name, one word per line (shown at 0.72em when a word is longer than 9 letters) | 12g plant protein. / No crash. | 720° (a full extra turn back to the front) |

**The flip** (measured from the reference):
- **Trigger:** each step change starts a time-based tween, not scroll-scrubbed, from the current angle to the step's angle.
- **Duration:** 720 ms per 180° (clamped to 0.4–2 half turns), with a sine ease-in-out: −(cos(πt) − 1)/2. The bar is edge-on at the midpoint.
- **Text change:** at 38% of min(duration, 720 ms), the headline, outline number and caption each do the soft crossfade: drift up 10px and fade over 240 ms, swap 40 ms later, then rise from 14px below and fade in over 460 ms.
- **Pose in section 2:** rz = 14° (the top leans right), plus a bob of sin(now/2600·2π)·6 px on y. The shadow factor is 1.

**Storm** (q from 0 to 1, between section 2 and the shop):
- The front frame fades as 1 − clamp(4q). The outline number fades the same way. \`.in-dark\` opacity = clamp(3.5q)·0.42.
- The bar keeps spinning: ry += 720°·q.
- 20 sprite pieces fly out in a single wave. There's no looping: each piece flies out once.
  - 70% use the selected flavour's ingredient bit; the rest use random bits.
  - Each piece has a seeded random angle a, phase ph = i/20 (+ up to 0.03), spin of ±360°, and size factor 0.7–1.4.
  - s = clamp((q − 0.45·ph)/0.55). A piece is hidden while s is 0 or 1.
  - R = 0.55·hypot(vw, vh); base size = 0.085·min(vw, vh)
  - radius = (0.06 + s^1.5·0.95)·R
  - position = centre + (cos a·radius, sin a·radius·0.8)
  - scale = (0.2 + 1.7s)·size
  - rotation = spin·s
  - opacity = sin(πs)·clamp(5q)·clamp(6(1 − q))
  - Hidden at q ≤ 0, at q ≥ 1, and under reduced motion.

## 9. Section 3 — Grab a bag (\`#shop\`)

**Layout:**
- Background cream. Padding 96w / 39w / 80w.
- **Headline** "GRAB / A BAG": Archivo Black 94w, line-height 0.86. It reveals line by line: each line slides up from 105% inside an overflow mask over 1 s with \`--ease\`, with the second line delayed 80 ms, triggered once at 18% visibility.
- **Caption** "Five bold flavours. Same / real ingredients. Pick your / favourite (or try them all).": DM Mono 15.5w, line-height 1.42, absolute at left 1128w / top 132w. It fades up 24px over 1 s.
- **Cards:** a 5-column grid with 18w gaps, margin-top 24w, perspective 1200px.
  - Each card is 390w tall, radius 22w, background = the flavour colour, \`transform-style: preserve-3d\`.
  - The name is in Archivo Black 30.5w, colour \`#fbf7f2\`, centred at top 26w, split into two lines.
  - The wrapper sprite \`.pk\` is 121w × 255w, centred at top 104w, \`translateZ(30px)\`, with a drop shadow of 12w blur.
  - The add button is a 44w circle (minimum 34px), dark, with a 2px white ring and a "+" icon, at bottom-right 16w / 15w, \`translateZ(40px)\`. Hover: scale 1.1.
  - The cards fade up in a stagger of 80 ms each.

**Interactions:**
- **Tilt** (fine pointers only): translateY(−8px) rotateX(−y·12°) rotateY(x·12°), where x and y are the pointer position inside the card (−0.5 to 0.5). The shadow becomes 0 24px 40px −18px rgba(40,30,20,.35) and the transition is .15s. Leaving the card resets it.
- **Press:** scale 0.97 while the pointer is down.
- **Click a card's bar:** a squash "poke" over 500 ms: (1.06, 0.93) at 30%, (0.97, 1.04) at 60%, then back to normal. On the live card, the squash is applied to the 3D bar's scale.
- **"+":** adds a bag of that flavour to the cart (badge +1) with the fly-to-cart animation from the card's bar (§11). Its aria-label is "Add a bag of <flavour> to the cart".

## 10. The traveller: one bar, hero → section 2 → its card

Every frame, the selected bar jT is placed from three anchor states:
- **A (hero):** its arc state at k = jT − pos, including the idle float.
- **B (section 2):** the centre and height of \`#inBar\`'s current bounding rectangle. rz 14°, ry = the flip angle plus the storm spin, plus the bob.
- **C (card):** the centre and height of that flavour's card \`.pk\` rectangle (this follows the card's hover transform).
  - rz = 0, ry = the nearest whole turn of B's angle + tiltX·14°, rx = −tiltY·14°, z = 30, shadow 0.7.

Blending between them:
- p1 = clamp(1 − sectionTop/vh) for section 2 coming up the viewport.
- p3 = clamp((vh − shopTop)/(0.7vh)) for the shop coming up after the pin releases.
- State = A, then lerp(A, B, easeInOut(p1)) when p1 > 0, then lerp(B, C, easeInOut(p3)) when p3 > 0. Every field (x, y, h, rz, ry, rx, z, op, shadow) is interpolated linearly.

Effects during the journey:
- While p1 rises, the other hero bars fade: opacity × (1 − clamp(1.6·p1)).
- On phones, the first time p3 rises above 0 the cards strip scrolls smoothly to centre the selected card.
- On the live card the flat sprite is hidden (\`.gl .card.live .pk { visibility: hidden }\`), so the 3D bar sits exactly in its place and stays there.

## 11. Section 4 — Build your 3 pack (\`#range\`)

**Layout:**
- Background \`#191a1e\`, cream text, min-height 100svh, overflow hidden.
- Padding: top max(92w, (100vh − 540w)/2), sides 50w, bottom 100w.
- **Headline** "BUILD YOUR / [3] PACK & / SAVE $1.49": Archivo Black 72.5w, line-height 0.93, line-by-line reveal. The "3" sits in a cream rounded box, 74w × 72w, radius 14w, dark text, 0.86em.
- **Glow:** a circle 600w across at left 740w, top = the padding top − 80w.
  - Background \`radial-gradient(circle, var(--g) 0, color-mix(in srgb, var(--g) 50%, transparent) 32%, transparent 68%)\`.
  - \`--g\` = the last-picked flavour colour at 0.72 alpha (default mint \`rgba(148,189,180,.72)\`).
  - It pulses from opacity 0.55 to 1 over 600 ms on every change.
- **Slots:** three slots in the glow at (50.2%, 37%), (34.8%, 59.3%) and (64.8%, 59.3%), each 170w × 240w.
  - An empty slot shows a 48w dark "×" button with a 2px cream ring.
  - A filled slot shows the bar sprite (92w × 194w, drop shadow 14w), rising from −40w / scale 0.8 over 550 ms. The "×" moves up 108w and scales to 0.85; clicking it removes that bar.
- **Thumbnails:** a row of five, 24w gap, margin-top 36w. Each has:
  - a 107w square in the flavour colour with the sprite (36w × 76w), lifting 4px on hover
  - the name in Inter 800 at 11w, uppercase
  - a 24w ring that shows ✓ for one in the pack, or a count for more than one
  - Clicking a thumbnail adds that flavour to the first empty slot.
- **Buy button** (\`#buy\`), below the thumbnails:
  - A cream pill, 54w tall (minimum 44px), Inter 700 16w (minimum 14px), with the price "$7.48" in DM Mono 500 at 70% opacity.
  - Disabled at 0.38 opacity, with the label "Pick N more", until all 3 slots are full.
  - Clicking it:
    1. The three slot bars fly into the basket one after another.
    2. 60 ms later the pack empties, and the button shows "Added to cart" on a sage \`#8fa8a3\` background at full opacity for 1600 ms.
    3. Then it returns to "Pick 3 more", so another pack can be built and added.
  - Each item lands on the badge on the nav basket chip (18px dark pill, DM Mono 10.5px). The badge pops in from scale 0 and bounces from 1.5 to 1 over 350 ms. A 3 pack counts as 1 item, a bag as 1.

**Fly to cart:**
1. For each source bar image, a fixed-position copy is made at the source's exact rectangle. It uses the same sheet with the source's computed \`background-size\` and \`background-position\`, z 70, \`pointer-events: none\`, and a drop shadow of 0 10px 14px rgba(0,0,0,.25).
2. The copy flies over 900 ms (\`cubic-bezier(.5,0,.2,1)\`, staggered 120 ms per bar) along three keyframes, aimed at the basket chip's centre (d = basket centre − source centre):

   | Keyframe | Position | Scale | Rotation | Opacity |
   |---|---|---|---|---|
   | Start | 0 | 1 | 0° | 1 |
   | 45% | 40% of d, lifted by min(160, 0.35·\\|dy\\| + 60) px | 0.45 + k | −10° | 1 |
   | End | d | k = min(0.2, 30px / source height) | −18° | 0.15 |

3. As each copy lands, it is removed and the basket bumps (scale 1 → 1.18 → 1 over 320 ms). After the last one, the cart count updates.
4. Under reduced motion, the count updates with no flight.

**Starts full:** the first time the section is 30% in view, if the visitor hasn't touched the pack yet, it fills with the selected flavour, then the next two, at 250, 410 and 570 ms.

## 12. Nav

- **Bar:** fixed, z 50, 94n tall, padding 0 37n 0 42n. Ink colour, which turns to cream on the builder.
- **Left:** the brand: a 36n circle mark (an ink disc with a cream mountain path) and "STRIDE" in Inter 800, 15.5n, tracking 0.06em.
- **Centre:** a frosted pill with a 1.5px white border, white at 8%, 10px backdrop blur, 5n padding, holding four links: Flavors, Inside, Shop, Range (14.5n, 500; 600 when active).
  - A white highlight slides under the active link: left and width animate over 0.5s with \`--ease\`.
  - The active link is the last section whose top is above 35% of the viewport.
  - Over the shop, the pill uses an ink border at 14% and white at 35% (class \`.light\`). Over the builder, the whole nav goes \`.dark\`: cream text, the mark inverted, and a sage "First dibs".
- **Right:**
  - a "% OFF" chip (37n tall, 1.5px border)
  - a basket chip (44 × 37n) with the cart badge
  - an ink "First dibs" pill (37n, 14.5n, 600)
- **No other nav items.**

## 13. Phone layout (< 820 px) and other sizes

- **Nav:** 64px tall; the pill moves to a fixed bottom bar (bottom 14px + safe area, white at 55%), links 34px tall; the "% OFF" chip is hidden.
- **Hero:**
  - Title at bottom 120px + safe area, clamp(40px, 12.5vw, 64px), wrapping between words.
  - Counter at top 76 / right 14, 56px.
  - Autoplay at top 142 / right 16.
  - Next button 48px, placed above the title.
  - Title size = min(clamp(40px, 12.5vw, 64px), (vw − 36)·100/w), where w is the longest word's width at 100px. Long names such as "STRAWBERRY" always fit the screen.
  - Rings 1500px across with 30/60px bands.
- **Section 2:** a 390 × 780 frame.
  - Headline left 16 / top 84, 40px.
  - Outline number centred at top 250, 210px.
  - Bar box left 115 / top 200, 160 × 336.
  - Icons in a centred row of 52px at bottom 118.
  - Caption centred at bottom 80, 11.5px.
- **Shop:**
  - Headline 62px.
  - The caption flows under it (13.5px).
  - The cards become a horizontal snap strip: each 68vw (maximum 300px), min(108vw, 440px) tall, radius 18; bar 31% × 60% at top 28%; "+" 44px.
- **Builder:**
  - Headline 44px.
  - The glow becomes a centred square, min(100%, 360px).
  - Slots 90 × 130 with 52 × 110 bars.
  - Thumbnails share the full width at 18.4% each.
  - The buy button is full width.
- **≤ 359 px:**
  - The wordmark is hidden.
  - Pill links get 11px padding at 13px.
  - Thumbnail labels are 8px.
  - The builder headline is 40px; the glow is 88% wide.
- **Phone landscape:** the title is at bottom 12px, 36px; the next button sits under the arc; the counter is 40px.
- **Desktop-width but short (≥ 820 px wide, ≤ 560 px tall):** the counter moves to top 72 / right 24 at 52px, and Autoplay to top 136 / right 26.
- **3D on phones:** it works the same way; the canvas pixel ratio is capped at 1.75.

## 14. Reduced motion

\`prefers-reduced-motion: reduce\` turns off all CSS animations and transitions and skips the intro entirely: the hero enters at once on Berry Oat. It also:
- turns Autoplay off
- makes flavour changes instant (no slide or reveal)
- removes the idle float and the bob
- makes the section 2 flips instant
- hides the storm pieces and stops the storm spin
- makes the bits static at 0.55 opacity
- makes smooth scrolling instant

## 15. Acceptance checklist

1. The intro plays from 0.55 s to 4.6 s, then the logo stamp pops, then the hero enters with the bars sweeping in on the arc. Skip works.
2. Seven 3D bars sit on the arc with real perspective, a soft shadow and a gentle float. The centre bar is the largest.
3. Dragging the arc (it follows the pointer, flicks carry on), clicking any bar or pressing the → button slides the arc with a fast start and a soft 650 ms glide to rest, with a feathered colour circle growing from behind the centre bar and the title rising and fading in letter by letter. The counter shows 01–05.
4. Autoplay advances every 3.2 s and can be paused.
5. Scrolling down (gliding on desktop) lifts the centre bar into section 2 while the others fade.
6. Each step flips the bar 180° with a soft sine ease: the back shows the nutrition panel and step 04 shows the flavour name.
7. The storm darkens the page while one wave of 20 ingredient pieces flies outward once and the bar spins.
8. The bar lands on exactly its own flavour's card, follows the card's tilt and squashes when clicked. Every other card shows its flat sprite.
9. The builder starts with three bars (the selected flavour plus the next two). × removes a bar and thumbnails add bars. A card's "+" flies its bar into the basket. Add to cart flies all three bars into the basket, empties the pack for a new pick, and the badge counts items.
10. There is no horizontal scroll at any width, and nothing overlaps or is cut off at 1440 × 900, 390 × 844, 320 px, 844 × 390 or 768 × 1024.
11. The only network hosts are images.higgs.ai, d8j0ntlcm91z4.cloudfront.net and cdn.jsdelivr.net. All four font faces report "loaded".`
  },
  {
    folder: 'vasari-shelf',
    title: 'Leon Vasari — VHS Filmography Shelf',
    description: 'An endless shelf of worn VHS spines where one tape physically turns in 3D to show its cover; opening a film grows a paper sheet from the cover and bleeds the poster in like ink.',
    type: 'Page',
    tint: '#edebe6',
    prompt: `# Prompt: Leon Vasari, VHS filmography shelf hero

Give me the superdetailed exact prompt to recreate this page exactly as it is, including the correct asset URL, all elements, animations, and fonts. This is that prompt.

## What it is

Build a single-screen **filmography hero** for a fictional film director, Leon Vasari. Use plain HTML, CSS and vanilla JavaScript in one file, with no framework, no build step and no libraries.

The page is a warm off-white sheet of paper. Across its middle runs a long, endless shelf of worn VHS tape boxes standing side by side, spine out. One tape, the active film, is pulled out of the shelf and **physically turned in 3D** so its illustrated front cover faces you. It is tilted a few degrees, lifted slightly and pushed towards the viewer.

- **Changing film:** click any spine, the arrows, a decade tab, scroll, drag or use the keyboard. The shelf slides, the open tape turns back into a spine, and the new one turns out to show its cover.
- **Caption:** the film's title, romanised Japanese title, kanji title and year sit under the shelf and slide up through a mask whenever the film changes.
- **Cursor:** a large custom ring cursor follows the mouse. It shrinks over spines and becomes a filled cobalt "OPEN / 開く" disc over the active cover.
- **Opening a film:** click the cover, the play ring or press Enter. A sheet of paper grows out of the cover, rotating from the cover's tilt to straight, until it fills the screen. It becomes a detail page whose poster bleeds in like ink blots spreading on paper, while each line of text rises out of its own mask.

Everything is driven by one \`requestAnimationFrame\` loop plus the Web Animations API, with no CSS keyframes. There is no opacity fade anywhere; every reveal is a mask slide, a clip or a scale.

## Media: every asset URL

All 24 images come from **four Higgsfield GPT Image 2.5 generation sheets** with transparent backgrounds. Each sheet is loaded through the Higgsfield image proxy as WebP, and the alpha is kept. The art is fictional, unbranded VHS art, with no real studios or logos.

Never use separate image files. Each spine and cover is a **rectangle cut out of one of these sheets** with CSS background cropping, using the exact pixel boxes below.

### Sheets

| Sheet id | Size (px) | Contents | URL |
|---|---|---|---|
| covers | 1744 × 2336 | all 12 covers in a 4 × 3 grid | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261029_010644_837e04ca-2418-45c1-b8e0-0233265c4cd5.png&w=1744&q=85 |
| spines | 2688 × 1152 | 12 spines in one row (9 are used: all except river, observer and storm) | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261029_010738_a3e47ead-18f2-4974-9468-06d16a25edc5.png&w=2688&q=85 |
| fix | 1520 × 2688 | re-drawn spines; the first one, RIVER OF SALT, is used | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261029_010831_3ebb874b-93dc-433e-87ed-6299aba720f0.png&w=1520&q=85 |
| fix2 | 1520 × 2688 | re-drawn spines THE OBSERVER and LIGHT IN THE STORM | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261029_092020_f96bc094-db7b-46de-9298-074a24e0a3b8.png&w=1520&q=85 |

### Crop boxes

The boxes are in sheet pixels, as \`x, y, w, h\`.

- **Spines:** a tall, narrow worn cardboard box side, about 1:6. It has a small illustration at the top, the title running vertically in a condensed serif, then "VASARI" and a boxed "VHS" badge at the bottom.
- **Covers:** about 1:1.95. Each is the front of the same box: "A LEON VASARI FILM" at the top, a big condensed serif title, a duotone screen-print illustration in ink black, cobalt, vermilion and cream, and a "VHS" badge bottom right.

| Film id | Spine sheet | Spine box | Cover sheet | Cover box |
|---|---|---|---|---|
| valley | spines | 266, 31, 189, 1089 | covers | 497, 72, 344, 659 |
| bluehour | spines | 492, 31, 189, 1089 | covers | 914, 72, 342, 659 |
| river | fix | 197, 54, 324, 2566 | covers | 1332, 72, 344, 659 |
| summer | spines | 937, 31, 188, 1089 | covers | 74, 813, 344, 676 |
| green | spines | 1157, 31, 185, 1090 | covers | 497, 815, 344, 674 |
| noon | spines | 44, 32, 184, 1088 | covers | 74, 72, 347, 659 |
| observer | fix2 | 371, 15, 349, 2655 | covers | 915, 815, 342, 675 |
| birds | spines | 1573, 31, 183, 1089 | covers | 1331, 815, 345, 675 |
| storm | fix2 | 808, 15, 347, 2656 | covers | 74, 1571, 345, 681 |
| tide | spines | 2012, 31, 188, 1089 | covers | 496, 1577, 343, 678 |
| war | spines | 2236, 31, 189, 1089 | covers | 913, 1579, 343, 676 |
| door | spines | 2462, 31, 188, 1089 | covers | 1331, 1579, 344, 677 |

### How the images are used

Put the two tables into JS as \`SHEET[id] = [url, W, H]\` and \`CROP['spine-<id>' | 'cover-<id>'] = [sheet, x, y, w, h]\`.

- **Spines and covers** are drawn as a cropped background on the box faces. For a box \`x, y, w, h\` on a sheet of size \`W × H\`, set:
  - \`background-image: url(sheet)\`
  - \`background-size: (W/w·100)% (H/h·100)%\`
  - \`background-position: (x/(W−w)·100)% (y/(H−h)·100)%\`

  The crop is stretched to fill the face exactly, so the spine is exactly \`--ws\` wide and the cover exactly \`--d\` wide.
- **The detail poster** is an SVG \`<image>\` of the cover's sheet, inside a \`<g clip-path>\` with a 474 × 900 rect, so the ink mask can still be applied.
  - Set the image's \`href\` to the sheet URL, with \`x = −x·474/w\`, \`y = −y·900/h\`, \`width = W·474/w\` and \`height = H·900/h\` (\`preserveAspectRatio="none"\`).
  - Only the cover's box then shows, stretched to 474 × 900.
- **Preloading:** preload the four sheet URLs as \`Image()\` objects on start, so the first turn never shows an empty face.

## Fonts

Self-host all five. The single-file version embeds them as base64 WOFF2 data URLs.

| Family | Weight / style | Use | Source |
|---|---|---|---|
| Newsreader (variable, optical size 6–72) | 400 regular, plus 400 italic | Caption title, detail title, synopsis, italic credit line | https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400 and \`ital,opsz,wght@1,6..72,400\` (Latin subset) |
| Inter Tight (variable) | 500 and 600 | Every small uppercase label, tab, button, year, meta line | https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600 (Latin subset) |
| Noto Sans JP | 500 | Every Japanese character in labels and titles; second in the sans stack | https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@500&text=… subset to exactly the kana and kanji used on the page (about 14 KB) |
| Noto Serif SC | 700 | The logo characters 莱昂·瓦萨里 only | https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@700&text=莱昂·瓦萨里 (about 2 KB) |

- **Sans stack:** \`"Inter Tight", "Noto Sans JP", system-ui, sans-serif\`.
- **Serif stack:** \`"Newsreader", Georgia, serif\`.
- **Japanese subset:** the subset string must contain every kana and kanji in the film data and UI. That is 戻る, すべて, 閉じる, 開く, 監督作品, 映画を見る, 年, 〜, the twelve kanji titles, and the right single quote. Romanised titles are written without macrons (SHOGO, SENSO), so the Latin subset is enough.

## Palette and tokens

| Token | Value | Used for |
|---|---|---|
| \`--paper\` | \`#EDEBE6\` | Page background |
| \`--sheet\` | \`#F4F2ED\` | Detail sheet background (slightly lighter paper) |
| \`--ink\` | \`#141414\` | All text, borders, cursor ring |
| \`--muted\` | \`#6D6A63\` | Detail meta line and italic credit |
| \`--cobalt\` | \`#1F3FB0\` | Logo, tab indicator, subtitles, play ring, OPEN cursor, Watch button |
| \`--rule\` | \`rgba(20,20,20,.9)\` | 1px borders of every boxed label |
| \`--ease\` | \`cubic-bezier(.2,.8,.2,1)\` | Every CSS transition and text slide |
| \`--H\` | \`min(46vh, 31vw)\` on desktop, \`min(60vw, 40svh)\` on mobile | Height of every tape; all geometry scales from it |

### Paper grain

A fixed, full-screen layer (\`z-index 40\`, \`pointer-events none\`) sits above the shelf and caption, under the detail sheet.
- **Pattern:** a 220 × 220 inline SVG tile, made from \`feTurbulence\` fractalNoise (baseFrequency \`.85\`, 3 octaves, stitchTiles) through an \`feColorMatrix\` that maps it to warm grey \`rgb(.45,.42,.38)\` at alpha \`.22\`.
- **Blend:** \`mix-blend-mode: multiply\` at \`opacity .55\`. The whole page reads as printed paper and the tapes pick up the grain too.

### Global behaviour
- \`body\` hides overflow and uses \`user-select: none\` and antialiased smoothing.
- On fine pointers (\`@media (pointer:fine)\`) the native cursor is hidden on html, body, buttons and links.

## Label system

- **\`.lbl\`:** Inter Tight 600, 10.5px, line height 1, letter-spacing \`.09em\`, uppercase.
- **\`.box\`:** inline-flex, 21px tall, 0 8px padding, 1px \`--rule\` border. It looks like the small boxed tags in printed film catalogues.

## Layout, top to bottom (desktop)

Everything is \`position: fixed\` and positioned from the centre of the viewport using \`--H\`, so the composition is identical at any desktop size.

### 1. Top bar

- **Bar:** 84px tall, 32px side padding, a 3-column grid \`1fr auto 1fr\`, items centred vertically.
- **Left:** a boxed label link "BACK / 戻る", aligned to the start, ink colour, no underline.
- **Centre, the logo:** a two-line stack centred with a 5px gap, all cobalt.
  - Line 1: "莱昂·瓦萨里" in Noto Serif SC 700, 22px, letter-spacing \`.04em\`.
  - Line 2: "LEON VASARI" in Inter Tight 600, 9px, letter-spacing \`.34em\`, with matching left padding so it is optically centred.
- **Right:** "CAREER 1958年〜1989年" as a \`.lbl\`, aligned to the end.

### 2. Decade tabs

- **Position:** centred horizontally, top at \`50% − H/2 − 86px\`, so they float just above the shelf.
- **Buttons:** five boxed \`.lbl\` buttons in a row, each 23px tall with 0 11px padding and a 1px border. \`margin-left: −1px\` makes neighbours share one border. Labels: "ALL / すべて" (written "All / すべて" and uppercased by the label style), "1950s", "1960s", "1970s", "1980s". Labels never wrap.
- **Indicator:** a cobalt block, absolutely positioned behind the buttons. It is the full 23px tall, and its \`width\` and \`transform: translateX()\` are set to the active tab's \`offsetWidth\` and \`offsetLeft\`. Both transition over \`.6s var(--ease)\`, so the cobalt block slides and stretches from decade to decade.
- **Active tab:** its text turns white via a \`.45s\` colour transition.
- **Which tab is active:** always the decade of the active film. For example, Noon in Ashes (1971) highlights "1970s". "ALL" is never highlighted.

### 3. The shelf (3D stage)

- **Section:** full width; top at \`50% − H/2 − 40px\`; height \`H + 80px\`.
- **Perspective:** \`perspective: 2200px\`, \`perspective-origin: 50% 50%\`, \`touch-action: pan-y\`.
- **Stage:** a zero-size \`.stage\` at \`left 50%; top 50%\` with \`transform-style: preserve-3d\`, holding every tape.
- **Tape element:** \`.tape\` is a zero-size box at the stage origin, with \`transform-style: preserve-3d\`, \`will-change: transform\` and two faces.

**Box dimensions**, measured from the real \`--H\` at load and on resize. Measure it by inserting an off-screen probe element with \`height: var(--H)\` and reading its height.

| Name | Value | Meaning |
|---|---|---|
| H | resolved \`--H\` in px | Tape height |
| ws | \`H × 142 / 840\` (≈ 0.169 H) | Spine width (front face) |
| d | \`H × 474 / 900\` (≈ 0.527 H) | Cover width = box depth |
| gap | \`H × 0.03\` | Gap between spines |

\`ws\` and \`d\` are written onto the stage as the CSS variables \`--ws\` and \`--d\`.

**Faces.** Each face is absolutely positioned, \`H\` tall, top at \`−H/2\`, with \`backface-visibility: hidden\` and a 2px radius.
- **Spine face \`.sp\`:** width \`--ws\`, left \`−ws/2\`, \`transform: translateZ(d/2)\`. This is the front of the cuboid.
- **Cover face \`.cv\`:** width \`--d\`, left \`−d/2\`, \`transform: rotateY(90deg) translateZ(ws/2)\`. This is the right-hand side of the cuboid. It also has \`box-shadow: 0 30px 60px −28px rgba(20,16,10,.55)\` so the pulled-out tape casts a soft shadow on the paper.
- **Shading:** each face has an \`::after\` overlay of solid black whose opacity comes from a \`--shade\` variable. As the box turns, the spine darkens to 55 % and the cover brightens from 50 % dark to fully lit. It reads as light falling across a turning object.

**Endless shelf.**
- **Copies:** render the 12 films **three times**, 36 tapes with virtual index \`v = copy × 12 + i\`. Wrapping then always happens far off-screen.
- **Relative position:** each tape's position comes from its relative index \`r\` to the current scroll value \`s\`. Take \`(v − s)\` modulo 36 into the range −18 … +18.
- **Culling:** tapes whose computed x is more than \`W/2 + 1.5 d\` from centre get \`visibility: hidden\` and are skipped.

**Horizontal placement.**
- **Formula:** the centre of a tape at relative index \`r\` sits at \`x = F(r) = r·(ws + gap) + (d − ws + 1.6·gap)·B(r)\`.
- **The smooth step \`B(r)\`:** for \`|r| < 1\` it is \`(r + sin(πr)/π) / 2\`, otherwise \`±0.5\`.
- **Effect:** spines step by spine width plus gap, and the open cover pushes neighbours apart by exactly half its extra width on each side. Because \`B\` is continuous, a fractional \`s\` slides everything smoothly with no jumps.

**Turning a tape.**

| Quantity | Formula |
|---|---|
| Openness \`o\` | \`smoothstep(max(0, 1 − |r|))\`, where smoothstep(x) = x²(3 − 2x). 1 for the active tape, 0 for spines; in between while the shelf moves, so tapes the shelf passes half-open and close |
| rotateY | \`−90°·o + tiltY·o\` (the box turns left until its right side, the cover, faces front) |
| rotateX | \`tiltX·o\` |
| rotateZ | \`−4.5°·o\` (the pulled-out cover leans slightly anticlockwise, like the reference) |
| translateZ | \`o · 0.2 H\` (pulled towards the viewer, so it looks bigger than the spines) |
| translateY | \`−o · 0.025 H − lift · 0.045 H\` (raised slightly; hovered spines rise more) |
| Transform order | \`translate3d(x, y, z) rotateZ() rotateX() rotateY()\` |
| z-index | \`round(100 − |r|·4)\`, so nearer tapes stack on top |
| \`--shade\` | Spine face: \`o × .55\`. Cover face: \`(1 − o) × .5\` |

**Hover lift.**
- **When it lifts:** hovering any tape that is not the active one (\`|r| > .5\`) sets that tape's lift target to 1. It eases towards the target at \`1 − e^(−12·dt)\` per frame, so the spine rises by 4.5 % of H, like a finger pulling it halfway out.
- **Tracking:** hover is tracked with \`pointerenter\` / \`pointerleave\` on each tape.

**Tilt towards the cursor.**
- **When the cursor is "on the cover":** within \`0.55 d\` horizontally of screen centre, within \`0.55 H\` vertically of the shelf centre, not in the detail view, and the shelf almost settled (\`|T − s| < .3\`).
- **On the cover:** \`tiltY\` targets \`(mx − W/2) / (0.55 d) × 9°\` and \`tiltX\` targets \`−(my − cy) / (H/2) × 6°\`.
- **Elsewhere:** \`tiltY\` drifts to \`(mx − W/2)/W × 5°\` and \`tiltX\` to 0.
- **Smoothing:** both ease at \`1 − e^(−7·dt)\`. The open cover leans gently towards the mouse like a card held in the hand.

### 4. Play ring

- **Shape:** a fixed 42px circle with a 1px cobalt border, cobalt colour, \`rgba(237,235,230,.75)\` fill, and a 12px solid play triangle nudged 2px right.
- **Position:** centred on the active cover's lower-left corner, at \`left = W/2 − 0.5 d − 6px\` and \`top = shelf centre + 0.36 H\`.
- **Scale:** \`smoothstep(max(0, 1 − |T − s|·3))\`. It pops in once the shelf settles and shrinks to 0 while the shelf moves or the detail is open.
- **Action:** clicking it opens the detail.

### 5. Caption

- **Position:** a centred stack, top at \`50% + H/2 + 30px\`, 9px gap, \`pointer-events none\`.
- **Masked lines:** each line is an \`overflow: hidden\` mask, \`width: min(92vw, 760px)\`, centred text.
  - **Title:** Newsreader 400, 31px, line height 1.12, letter-spacing −.01em (e.g. "Noon in Ashes").
  - **Subtitle:** a \`.lbl\` in cobalt at weight 500: romaji, " / ", kanji (e.g. "HAI NO SHOGO / 灰の正午").
  - **Year:** Inter Tight 500, 11px, letter-spacing .08em (e.g. "1971").
- **Swap animation, whenever the active film changes:**
  - A new span is appended. Its siblings are absolutely positioned over the first, so the two overlap inside the mask.
  - The new span slides from \`translateY(dir × 105%)\` to 0.
  - Every older span that is not already leaving slides from its current transform to \`translateY(−dir × 105%)\` and is removed when done.
  - Timing: 650ms, \`cubic-bezier(.2,.8,.2,1)\`, \`fill: both\`.
  - \`dir\` is the direction of travel: +1 going right, so text comes up from below; −1 going left, so it comes down from above.
  - When you flip quickly through several films, each intermediate title passes through the mask in turn.
  - Calling setActive also updates the decade indicator.

### 6. Arrows

- **Buttons:** two 44px buttons at the caption title's height (\`top: 50% + H/2 + 40px\`), 20px in from each side.
- **Icons:** 18 × 10 SVG arrows, a 1.2px stroke in currentColor. Left: a chevron \`M5 1 L1 5 L5 9\` plus a shaft to x 17. Right: the mirror image.
- **Action:** each moves the target one film left or right.

### 7. Footer

- **Position:** fixed 32px from the sides and 26px from the bottom, \`justify-content: space-between\`.
- **Left:** "© LEON VASARI. ALL RIGHTS RESERVED."
- **Right:** "FB / TW", where FB and TW are links in ink with no underline.
- Both are \`.lbl\`.

### 8. Custom cursor

- **Element:** 58 × 58px, fixed, centred on the pointer with −29px margins, \`z-index 100\`, shown only on fine pointers.
- **Parts:**
  - A 1.5px ink ring (border radius 50 %).
  - A 6px ink centre dot.
  - A hidden label "OPEN" over "開く" in Inter Tight 600, 10px, line height 1.25, letter-spacing .1em, white, centred.
- **Movement:** it follows the mouse with exponential smoothing, \`1 − e^(−16·dt)\` per frame, positioned with \`translate3d\`.

| State | When | Ring | Dot | Label |
|---|---|---|---|---|
| default | anywhere else | scale 1, ink border, transparent | scale 1 | hidden (scale 0) |
| \`.spine\` | over a non-active tape | scale .72 | 1 | hidden |
| \`.btn\` | over any button or link outside the shelf | scale .55 | scale 0 | hidden |
| \`.open\` | over the open cover (the tilt test above) | scale 1.75, cobalt fill, cobalt border | scale 0 | scale 1 |

- **Transitions:** the ring's transform, background colour and border colour run over \`.5s / .4s / .4s var(--ease)\`. The dot and label scale over \`.4s / .45s\`. Entering the cover, the ring swells into a cobalt disc and "OPEN / 開く" pops out of its centre.

## Data: the twelve films (chronological shelf order)

| # | id | Title | Romaji | Kanji | Year | Genre | Minutes | Synopsis |
|---|---|---|---|---|---|---|---|---|
| 0 | valley | The Silent Valley | SHIZUKANA TANI | 静かな谷 | 1958 | Drama | 104 | A schoolteacher returns to the mountain village that exiled her father, and finds the valley has kept every one of its secrets. |
| 1 | bluehour | The Blue Hour | AO NO TOKI | 青の刻 | 1962 | Romance | 97 | Over one long evening in a harbour town, a widow and a stranger trade small lies until the light runs out. |
| 2 | river | River of Salt | SHIO NO KAWA | 塩の川 | 1964 | Drama | 121 | Two brothers drag a salt barge downriver to a city that no longer wants anything they carry. |
| 3 | summer | The Last Summer | SAIGO NO NATSU | 最後の夏 | 1966 | Drama | 109 | The summer before the dam floods their village, three friends set fire to everything they cannot take with them. |
| 4 | green | The Green Road | MIDORI NO MICHI | 緑の道 | 1969 | Mystery | 101 | A surveyor mapping a forest road keeps finding the same footprints, always one day ahead of him. |
| 5 | noon | Noon in Ashes | HAI NO SHOGO | 灰の正午 | 1971 | Western | 112 | A rider crosses a white desert to settle an old debt, and learns too late who sent him. |
| 6 | observer | The Observer | KANSATSUSHA | 観察者 | 1973 | Thriller | 96 | A night watchman begins to suspect that the building he guards has started watching him back. |
| 7 | birds | The Fallen Birds | OCHITA TORI | 落ちた鳥 | 1975 | Drama | 118 | When the birds stop singing over a frontier town, the mayor's daughter is the only one who goes looking for the reason. |
| 8 | storm | Light in the Storm | ARASHI NO HI | 嵐の灯 | 1978 | Drama | 127 | A lighthouse keeper and his son wait out a three-day storm with a shipwrecked sailor who will not give his name. |
| 9 | tide | The Long Tide | NAGAI SHIO | 長い潮 | 1981 | Drama | 99 | A fisherman's wife counts the tides on the harbour wall while her husband's boat fails to come home. |
| 10 | war | A Quiet War | SHIZUKANA SENSO | 静かな戦争 | 1985 | Comedy | 103 | Two neighbours fight a silent war over a garden wall for thirty years, and neither will say how it began. |
| 11 | door | Red Door | AKAI TOBIRA | 赤い扉 | 1989 | Thriller | 114 | A projectionist follows a reel of unknown film through the corridors of a cinema on its final night. |

The page opens on **Noon in Ashes** (index 5, in the middle copy, so \`s = 5 + 12 = 17\`).

## Motion engine

### State
- \`s\`: the current scroll position in tape units.
- \`T\`: the target.
- \`hover\`: the hovered virtual index, or −1.
- \`active\`: the film index currently in the caption.
- \`mx, my\`: the raw pointer; \`cx, cy\`: the smoothed cursor.
- \`tiltX, tiltY\`, \`onCover\`, \`isOpen\`.

### Each frame
- **Time step:** \`dt\` is clamped to 50ms.
- **Spring:** \`s += (T − s) × (1 − e^(−k·dt))\`, with \`k = 5.2\` normally and \`18\` while dragging. It snaps when within 1e−4. A one-step move settles in about 0.9s, and multi-step jumps glide through every tape in between.
- **Normalising:** if \`s\` drifts beyond ±4 full loops, both \`s\` and \`T\` shift by whole loops.
- **Caption:** the active film is \`round(s) mod 12\`. When it changes, run the caption swap with \`dir = sign(T − s)\`.

### Inputs
- **Click a tape:** if it is the active one (\`|r| < .5\`), open the detail. Otherwise set \`T = round(T + r)\`, so the shelf glides that tape to the centre.
- **Arrows:** \`T = round(T) ± 1\`.
- **Keyboard:** Left and Right do the same. Enter opens the detail when focus is on the body. Escape closes it.
- **Decade tabs:** jump to the first film of that decade by the shortest way round the loop. "ALL" jumps to The Silent Valley.
- **Wheel:** both axes; use whichever delta is larger. \`T += delta / (ws + gap) × 0.5\`. After 160ms of no wheel input, \`T\` snaps to the nearest integer. Wheel input is ignored while the detail is open.
- **Drag:**
  - \`pointerdown\` on the shelf records the start x and \`T\`.
  - Once the pointer moves more than 5px it becomes a drag: \`T = T0 − dx / (ws + gap)\`, with the faster spring.
  - \`pointerup\` snaps \`T\` to the nearest integer.
  - A drag suppresses the click on the tape it ended over.

## Opening a film: paper sheet and ink reveal

The detail is a fixed full-screen \`.detail\` dialog (\`z-index 60\`, \`--sheet\` background, \`visibility hidden\` until opened).
- **Grid:** two equal columns with a \`4vw\` gap and padding \`110px 6vw 56px 7vw\`.

### Contents

- **Close button:** a boxed \`.lbl\` "CLOSE / 閉じる" at the top left (32px, 31px).
- **Logo:** a copy of the cobalt logo, centred in an 84px top band.
- **Left column**, centred vertically, \`max-width 520px\`, 18px gap, top to bottom. Every line is wrapped in its own overflow mask:
  1. The cobalt subtitle \`.lbl\`, "ROMAJI / kanji".
  2. The title, Newsreader 400, \`clamp(44px, 5.4vw, 84px)\`, line height 1, letter-spacing −.025em.
  3. The meta \`.lbl\` in muted grey, "YEAR / GENRE / N MIN" (e.g. "1971 / WESTERN / 112 MIN").
  4. The synopsis, Newsreader 400, 17px, line height 1.5, \`max-width 42ch\`.
  5. An italic credit, Newsreader italic, 15px, muted: "Written and directed by Leon Vasari. 監督作品".
  6. A 44px boxed button, cobalt border and text, 0 20px padding, 10px top margin: "WATCH THE FILM / 映画を見る".
- **Right column: the poster.** Height \`min(100%, 78vh)\` with aspect ratio 474/900, centred.
  - It is an inline SVG with viewBox \`0 0 474 900\` holding one clipped \`<image>\` of the film's cover crop (see Media), masked by an ink mask.
  - **The ink mask:** a \`<mask>\` in user space (−200, −200, 874 × 1300) containing a group of seven white circles.
  - **Ink filter on that group:** \`feTurbulence\` fractalNoise, baseFrequency .011, 3 octaves, seed 7, feeding an \`feDisplacementMap\` with scale 120 on the R and G channels. The circles' edges become ragged, bleeding blots.

| Blob | cx | cy | Delay (ms) |
|---|---|---|---|
| 1 | 150 | 330 | 0 |
| 2 | 340 | 600 | 120 |
| 3 | 250 | 120 | 220 |
| 4 | 90 | 760 | 300 |
| 5 | 400 | 250 | 360 |
| 6 | 260 | 860 | 420 |
| 7 | 230 | 470 | 180 |

### Open sequence (\`openDetail\`)

1. **Prepare.**
   - Snap \`T\` to an integer and fill the detail texts from the active film.
   - Point the poster \`<image>\` at its cover's sheet, positioned so only its crop box shows (see Media).
   - Reset all blob radii to 0.
   - Read the screen rect of the active tape's cover face (\`getBoundingClientRect\`, which gives the projected 3D box).
2. **The sheet grows out of the cover.**
   - Make the dialog visible and set its \`transform-origin\` to the cover's centre.
   - Animate it with the Web Animations API over **1050ms**, \`cubic-bezier(.76,0,.18,1)\`, \`fill both\`.
   - From \`clip-path: inset(top right bottom left round 3px)\`, matching the cover rect, with \`transform: rotate(−4.5deg)\`.
   - To \`clip-path: inset(0 0 0 0 round 0)\` with \`rotate(0)\`.
   - A blank rectangle of paper the exact size and tilt of the cover straightens and expands until it covers the screen.
3. **Text rises.** Every masked line slides from \`translateY(110%)\` to 0 over **900ms**, \`cubic-bezier(.2,.8,.2,1)\`. Delays are \`620ms + index × 75ms\`, so the lines arrive one after another.
4. **The poster bleeds in.**
   - Starting 520ms after open, a rAF loop grows each circle's radius from 0 to 720 over **1250ms** after its own delay, with an ease-out cubic \`1 − (1 − p)³\`.
   - The cover appears as spreading ink blots that merge into the full poster.
   - The loop stops after 2.4s.
5. **Hide the rest.** The play ring scales to 0, and the cursor drops its OPEN and spine states while over the sheet.

### Close (\`closeDetail\`: the Close button or Escape)

- Animate the sheet back from full screen to the current cover rect, with \`rotate(−4.5deg)\`, over **850ms** with the same ease.
- When it finishes, hide the dialog and cancel all its animations so the next open starts fresh.

## Responsive (≤ 767px)

- \`--H: min(60vw, 40svh)\`. Every tape dimension follows from it.
- **Top bar:** 64px tall, 16px padding. The logo becomes 17px over 7.5px. Labels are 9px. **The career label is hidden.**
- **Tabs:** sit at \`50% − H/2 − 70px\`, with 0 7px padding and 9px text.
- **Caption title:** 24px.
- **Arrows:** 6px from the edges.
- **Footer:** 16px sides, 18px bottom, 9px labels.
- **Detail:** a single column that scrolls vertically.
  - Padding \`84px 22px 40px\`, 24px gap.
  - The poster moves first and is \`46svh\` tall.
  - Title 42px, synopsis 16px. The Close button sits at 16px, 21px, and the logo band is 64px.
- **Touch:** the custom cursor is not shown. Dragging the shelf with a finger scrubs it, because the shelf uses \`touch-action: pan-y\`.

## Reduced motion

With \`prefers-reduced-motion: reduce\`:
- The scroll spring and hover lift become instant (k = 1), so tapes snap between states.
- Caption swaps replace the text without sliding.
- The sheet open, close and text rises run with 1ms duration and no delay.
- The ink starts 5s in the past, so the poster is fully visible at once.

## Accessibility

- The tabs are a \`<nav aria-label="Decades">\` and the shelf is a \`<section aria-label="Filmography shelf">\`.
- The caption container is \`aria-live="polite"\`, so film changes are announced.
- Arrow and play buttons have \`aria-label\`s ("Previous film", "Next film", "Open film").
- The detail is \`role="dialog" aria-modal="true"\`. The poster SVG is \`aria-hidden\`.
- All controls are real \`<button>\`s and links.

## Acceptance checklist

- On load, Noon in Ashes is turned out at the centre: tilted −4.5°, lifted and casting a shadow. The other eleven spines repeat endlessly on both sides, about 13 visible at 1440px.
- Clicking a spine two places to the right glides the shelf: the open tape turns back into a spine while the next ones turn out in passing, and the caption rolls through each title.
- The cobalt tab block slides to the new decade.
- The cursor ring shrinks over spines and becomes a cobalt "OPEN / 開く" disc over the cover, which leans towards it.
- Clicking the cover grows a tilted sheet of paper out of it to full screen. The detail text rises line by line, and the poster bleeds in as ragged ink blots.
- There are no opacity fades anywhere.`
  },
  {
    folder: 'jack-3d-portfolio',
    title: 'Jack — 3D Creator Portfolio',
    description: 'A dark 3D-creator portfolio: giant gradient hero with a magnetic portrait, scroll-driven image marquee, character-reveal About text, white services list and sticky-stacking project cards.',
    type: 'Page',
    tint: '#0c0c0c',
    prompt: `Build a 3D Creator portfolio landing page for "Jack" using React, TypeScript, Tailwind CSS, Framer Motion, and Lucide React. The page has a dark theme (#0C0C0C background) with the font Kanit (Google Fonts, weights 300-900). The page title is "Jack -- 3D Creator".

GLOBAL STYLES
Background: #0C0C0C on html, body, #root, and the main wrapper
Font family: 'Kanit', sans-serif
Global reset: box-sizing border-box, margin 0, padding 0
CSS class .hero-heading: gradient text using background: linear-gradient(180deg, #646973 0%, #BBCCD7 100%) with -webkit-background-clip: text and -webkit-text-fill-color: transparent
Main wrapper has overflowX: 'clip'
SECTION ORDER
HeroSection
MarqueeSection
AboutSection
ServicesSection
ProjectsSection
1. HERO SECTION
Full viewport height (h-screen), flex column layout with overflowX: clip.

Navbar: Horizontal nav bar with 4 links -- "About", "Price", "Projects", "Contact" -- evenly spaced with justify-between. Text color #D7E2EA, font-medium, uppercase, tracking-wider. Sizes: text-sm md:text-lg lg:text-[1.4rem]. Padding: px-6 md:px-10 pt-6 md:pt-8. Hover: opacity 70% with 200ms transition.

Hero Heading: Massive h1 with text "Hi, i'm jack" (lowercase "i", curly apostrophe via &apos;). Uses the .hero-heading gradient text class. Font-black, uppercase, tracking-tight, leading-none, whitespace-nowrap, w-full. Font sizes: text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]. Margin top: mt-6 sm:mt-4 md:-mt-5. Wrapped in overflow-hidden container.

Bottom bar: Flexbox justify-between items-end with pb-7 sm:pb-8 md:pb-10:

Left: paragraph text "a 3d creator driven by crafting striking and unforgettable projects", color #D7E2EA, font-light, uppercase, tracking-wide, leading-snug. Font size: clamp(0.75rem, 1.4vw, 1.5rem). Max-width: max-w-[160px] sm:max-w-[220px] md:max-w-[260px].
Right: ContactButton component (see below)
Hero Portrait: Centered absolutely. Uses a Magnet component (mouse-following magnetic effect) wrapping an image. Image URL: https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png. Magnet settings: padding 150, strength 3, activeTransition "transform 0.3s ease-out", inactiveTransition "transform 0.6s ease-in-out". Positioning: absolute left-1/2 -translate-x-1/2 z-10. Width: w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px]. On mobile: top-1/2 -translate-y-1/2. On sm+: sm:top-auto sm:translate-y-0 sm:bottom-0.

FadeIn animations: Navbar fades in with delay 0, y -20. Heading: delay 0.15, y 40. Left text: delay 0.35, y 20. Contact button: delay 0.5, y 20. Portrait: delay 0.6, y 30.

2. MARQUEE SECTION
Two rows of images that scroll horizontally based on page scroll position. Background #0C0C0C. Padding: pt-24 sm:pt-32 md:pt-40 pb-10.

21 GIF images from motionsites.ai (exact URLs):


https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif
https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif
https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif
https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif
https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif
https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif
https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif
https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif
https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif
https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif
https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif
https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif
https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif
https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif
https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif
https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif
https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif
https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif
https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif
https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif
https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif
Row 1: first 11 images, tripled for seamless scrolling. Moves RIGHT on scroll (translateX(offset - 200)).
Row 2: remaining 10 images, tripled. Moves LEFT on scroll (translateX(-(offset - 200))).
Scroll offset calculated as: (window.scrollY - sectionTop + window.innerHeight) * 0.3
Each image tile: 420px x 270px, rounded-2xl, object-cover, lazy loaded.
Gap between tiles: gap-3. Gap between rows: gap-3.
Uses willChange: 'transform' for performance. Scroll listener is passive.
3. ABOUT SECTION
Full-height centered section with min-h-screen, padding px-5 sm:px-8 md:px-10 py-20.

Four decorative 3D images positioned absolutely in corners:

Top-left: Moon icon -- https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png -- w-[120px] sm:w-[160px] md:w-[210px], positioned top-[4%] left-[1%] sm:left-[2%] md:left-[4%]. FadeIn: delay 0.1, x -80, y 0, duration 0.9.
Bottom-left: 3D object -- https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png -- w-[100px] sm:w-[140px] md:w-[180px], positioned bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%]. FadeIn: delay 0.25, x -80, y 0, duration 0.9.
Top-right: Lego icon -- https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png -- w-[120px] sm:w-[160px] md:w-[210px], positioned top-[4%] right-[1%] sm:right-[2%] md:right-[4%]. FadeIn: delay 0.15, x 80, y 0, duration 0.9.
Bottom-right: 3D group -- https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png -- w-[130px] sm:w-[170px] md:w-[220px], positioned bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%]. FadeIn: delay 0.3, x 80, y 0, duration 0.9.
Heading: "About me" using .hero-heading gradient text, font-black, uppercase, leading-none, tracking-tight, centered. Font size: clamp(3rem, 12vw, 160px). FadeIn: delay 0, y 40.

Animated paragraph: Uses a character-by-character scroll-driven opacity animation. Text: "With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!" -- color #D7E2EA, font-medium, centered, leading-relaxed, max-w-[560px], font size clamp(1rem, 2vw, 1.35rem). Each character animates from opacity 0.2 to 1 based on scroll progress, with scroll offset ['start 0.8', 'end 0.2'].

Contact button below the text block. Gap between heading/text: gap-10 sm:gap-14 md:gap-16. Gap between text block and button: gap-16 sm:gap-20 md:gap-24.

4. SERVICES SECTION
White background (#FFFFFF), with rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] top corners. Padding: px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32.

Heading: "Services" in #0C0C0C, font-black, uppercase, centered, font size clamp(3rem, 12vw, 160px). Margin bottom: mb-16 sm:mb-20 md:mb-28.

5 service items in a vertical list, max-w-5xl, centered:

01 - 3D Modeling: "Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations."
02 - Rendering: "High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life."
03 - Motion Design: "Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences."
04 - Branding: "Crafting cohesive visual identities -- from logos to full brand systems -- that communicate a clear and memorable presence."
05 - Web Design: "Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience."
Each item: horizontal layout with number (font-black, font size clamp(3rem, 10vw, 140px), color #0C0C0C) on the left and name + description stacked vertically on the right. Name: font-medium, uppercase, font size clamp(1rem, 2.2vw, 2.1rem). Description: font-light, leading-relaxed, max-w-2xl, font size clamp(0.85rem, 1.6vw, 1.25rem), opacity 0.6. Items separated by 1px borders (rgba(12, 12, 12, 0.15)). Padding: py-8 sm:py-10 md:py-12. Staggered FadeIn: each item delays by i * 0.1.

5. PROJECTS SECTION
Dark background (#0C0C0C), rounded top corners rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px], pulled up with -mt-10 sm:-mt-12 md:-mt-14, z-10.

Heading: "Project" (singular) using .hero-heading gradient, same styling as other headings.

3 sticky-stacking project cards that scale down as you scroll past them (card stacking effect using Framer Motion useScroll and useTransform). Each card is sticky top-24 md:top-32 inside an h-[85vh] container.

Scale calculation: targetScale = 1 - (totalCards - 1 - index) * 0.03. Each card offset by top: \${index * 28}px.

Each card has: rounded-[40px] sm:rounded-[50px] md:rounded-[60px], border-2 border-[#D7E2EA], background #0C0C0C, padding p-4 sm:p-6 md:p-8.

Card layout:

Top row: Number (huge, same style as services), category label, project name, and a "Live Project" ghost button (rounded-full, border-2 #D7E2EA, uppercase, tracking-widest).
Bottom row: Two-column image grid -- left column (40% width) has 2 stacked images, right column (60%) has 1 tall image. All images have heavy border radius rounded-[40px] sm:rounded-[50px] md:rounded-[60px]. Left top image height: clamp(130px, 16vw, 230px). Left bottom image height: clamp(160px, 22vw, 340px).
Project data with CloudFront image URLs:

Project 01 - "Nextlevel Studio" (Client):

Col1 image 1: https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85
Col1 image 2: https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85
Col2 image: https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85
Project 02 - "Aura Brand Identity" (Personal):

Col1 image 1: https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85
Col1 image 2: https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85
Col2 image: https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85
Project 03 - "Solaris Digital" (Client):

Col1 image 1: https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85
Col1 image 2: https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85
Col2 image: https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85
REUSABLE COMPONENTS
ContactButton: Rounded-full pill button with gradient background linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%), inner box-shadow 0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset, white 2px outline with -3px offset. Text: white, font-medium, uppercase, tracking-widest. Sizes: px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4, text text-xs sm:text-sm md:text-base. Label: "Contact Me".

LiveProjectButton: Ghost/outline pill button. Rounded-full, border-2 border-[#D7E2EA], text color #D7E2EA, font-medium, uppercase, tracking-widest. Sizes: px-8 py-3 sm:px-10 sm:py-3.5, text text-sm sm:text-base. Hover: bg-[#D7E2EA]/10. Label: "Live Project".

FadeIn: Framer Motion wrapper using whileInView with viewport={{ once: true, margin: "50px", amount: 0 }}. Accepts delay, duration (default 0.7), x (default 0), y (default 30). Easing: [0.25, 0.1, 0.25, 1]. Uses motion.create() for dynamic element types.

Magnet: Mouse-following magnetic hover effect. Tracks mouse position relative to element center, applies translate3d transform divided by strength factor. Activates when cursor is within padding distance of element edge. Smooth transition in (0.3s ease-out) and out (0.6s ease-in-out). Uses willChange: 'transform'.

AnimatedText: Character-by-character scroll-reveal text animation. Each character goes from opacity 0.2 to 1 based on its position in the text relative to scroll progress. Uses Framer Motion useScroll targeting the paragraph element with offset ['start 0.8', 'end 0.2']. Each character uses invisible placeholder + absolute positioned animated span.

KEY DEPENDENCIES
react, react-dom (^18.3.1)
framer-motion (^12.38.0)
lucide-react (^0.344.0)
tailwindcss (^3.4.1)
vite, typescript
RESPONSIVE BREAKPOINTS
All sections use Tailwind's default breakpoints (sm: 640px, md: 768px, lg: 1024px) with mobile-first approach. Heavy use of clamp() for fluid typography. The entire design scales gracefully from mobile to ultra-wide screens.`
  },
  {
    folder: 'prompt-hero',
    title: 'prmpt — Prompt Hero',
    description: 'Two product videos scrub with the cursor: move left or right of centre and the opposite clip plays.',
    type: 'Page',
    tint: '#111111',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "PROMPT" prompt (Landing Page).

Two product videos scrub with the cursor: move left or right of centre and the opposite clip plays.

Source: https://meez.design/p/prompt-hero`
  },
  {
    folder: 'cargo-group',
    title: 'CARGOX Group — Beyond Borders',
    description: 'Logistics hero with a full-bleed freight video, glass nav and bold uppercase headline.',
    type: 'Page',
    tint: '#1d2a38',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Cargo Group" prompt (Hero Section).

Logistics hero with a full-bleed freight video, glass nav and bold uppercase headline.

Source: https://meez.design/p/cargo-group`
  },
  {
    folder: 'vision-reveal',
    title: 'Creative Studio — Vision Reveal',
    description: 'Studio showcase hero with an image reveal, minimal nav and a "Start a project" call to action.',
    type: 'Page',
    tint: '#2b2b2b',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Vision Reveal" prompt (Hero Section).

Studio showcase hero with an image reveal, minimal nav and a "Start a project" call to action.

Source: https://meez.design/p/vision-reveal`
  },
  {
    folder: 'tech-forward',
    title: 'NeuralKinetics — Tech-Forward Hero',
    description: 'Bionics-meets-banking hero: video backdrop, "One Card, Zero Limits" headline and feature tags.',
    type: 'Page',
    tint: '#0c1220',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Tech-Forward" prompt (Hero Section).

Bionics-meets-banking hero: video backdrop, "One Card, Zero Limits" headline and feature tags.

Source: https://meez.design/p/tech-forward`
  },
  {
    folder: 'wellness-balance',
    title: 'TerraElix — Wellness Balance',
    description: 'Plant-based supplement hero with nature imagery and an "Explore Now" call to action.',
    type: 'Page',
    tint: '#6f7f5a',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Wellness Balance" prompt (Hero Section).

Plant-based supplement hero with nature imagery and an "Explore Now" call to action.

Source: https://meez.design/p/wellness-balance`
  },
  {
    folder: 'cozypaws',
    title: 'CozyPaws — Pet Store Hero',
    description: 'Pet-shop hero with a featured product card, review links and rating proof.',
    type: 'Page',
    tint: '#f4a340',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "CozyPaws" prompt (Hero Section).

Pet-shop hero with a featured product card, review links and rating proof.

Source: https://meez.design/p/cozypaws`
  },
  {
    folder: 'creative-portfolio',
    title: 'Viktor — Creative Portfolio',
    description: 'Motion portfolio with numbered works (Water Wave, Gridwave, Light Tunnel) playing as videos, plus a live clock.',
    type: 'Page',
    tint: '#1b1b1b',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Creative Portfolio" prompt (Hero Section).

Motion portfolio with numbered works (Water Wave, Gridwave, Light Tunnel) playing as videos, plus a live clock.

Source: https://meez.design/p/creative-portfolio`
  },
  {
    folder: 'celestial-renewal',
    title: 'Serene — Celestial Renewal',
    description: 'Skincare hero: gentle serif copy over a glowing celestial video.',
    type: 'Page',
    tint: '#c9b7a6',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Celestial Renewal" prompt (Wellness).

Skincare hero: gentle serif copy over a glowing celestial video.

Source: https://meez.design/p/celestial-renewal`
  },
  {
    folder: 'coffee-rewards',
    title: 'Coffee Profile — Rewards App',
    description: 'Mobile coffee profile with achievements, drinks and cafes counters, and a favourite order.',
    type: 'Page',
    tint: '#6b4632',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Coffee Rewards" prompt (Mobile App).

Mobile coffee profile with achievements, drinks and cafes counters, and a favourite order.

Source: https://meez.design/p/coffee-rewards`
  },
  {
    folder: 'cross-border',
    title: 'CARGOX — Cross-Border Logistics',
    description: 'Logistics landing: "Beyond Borders and Limits" video hero with tonnage and years-of-trust stats.',
    type: 'Page',
    tint: '#14324a',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Cross-Border" prompt (Mobile App).

Logistics landing: "Beyond Borders and Limits" video hero with tonnage and years-of-trust stats.

Source: https://meez.design/p/cross-border`
  },
  {
    folder: 'travel-journal',
    title: 'Travel Journal — Asia',
    description: 'Mobile travel journal with a photo feed and Feed / Account / Trips tabs.',
    type: 'Page',
    tint: '#d9c7a7',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Travel Journal" prompt (Mobile App).

Mobile travel journal with a photo feed and Feed / Account / Trips tabs.

Source: https://meez.design/p/travel-journal`
  },
  {
    folder: 'wellness-companion',
    title: 'Vitaforge Daily — Wellness Companion',
    description: 'Phone-frame onboarding with liquid-glass option tiles and a slide-to-confirm control.',
    type: 'Page',
    tint: '#8a9aaa',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Wellness Companion" prompt (Mobile App).

Phone-frame onboarding with liquid-glass option tiles and a slide-to-confirm control.

Source: https://meez.design/p/wellness-companion`
  },
  {
    folder: 'stillmind',
    title: 'Lumora — Stillmind',
    description: 'Four switchable cinematic videos crossfade behind a serif hero and email capture.',
    type: 'Page',
    tint: '#182c41',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Stillmind" prompt (Hero Section).

Four switchable cinematic videos crossfade behind a serif hero and email capture.

Source: https://meez.design/p/stillmind`
  },
  {
    folder: 'wellbeing-os',
    title: 'flowpath — Wellbeing OS',
    description: 'Warm video hero with liquid-glass dropdown nav and a two-tone headline.',
    type: 'Page',
    tint: '#2c221c',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Wellbeing OS" prompt (Hero Section).

Warm video hero with liquid-glass dropdown nav and a two-tone headline.

Source: https://meez.design/p/wellbeing-os`
  },
  {
    folder: 'subscription-agency',
    title: 'Alwayzz — Subscription Agency',
    description: 'Design-subscription hero with pulsing arc lines, service ticker and brand marquee.',
    type: 'Page',
    tint: '#ffffff',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Subscription Agency" prompt (Hero Section).

Design-subscription hero with pulsing arc lines, service ticker and brand marquee.

Source: https://meez.design/p/subscription-agency`
  },
  {
    folder: 'skybridge-404',
    title: 'Skybridge — 404 Page',
    description: 'Full-bleed video 404 with a giant gradient-clipped mono numeral.',
    type: 'Page',
    tint: '#000000',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Skybridge 404" prompt (Landing Page).

Full-bleed video 404 with a giant gradient-clipped mono numeral.

Source: https://meez.design/p/skybridge-404`
  },
  {
    folder: 'mostar-guide',
    title: 'Mostar City — Cinematic Scroll',
    description: 'Layered parallax scroll story: the bridge splits, panels fade in and a looping sights slider flies in.',
    type: 'Page',
    tint: '#79b7dd',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Mostar Guide" prompt (Landing Page).

Layered parallax scroll story: the bridge splits, panels fade in and a looping sights slider flies in.

Source: https://meez.design/p/mostar-guide`
  },
  {
    folder: 'intelligent-operations',
    title: 'NOVA_AI — Intelligent Operations',
    description: 'Agency hero whose background video scrubs frame-by-frame with scroll.',
    type: 'Page',
    tint: '#0a0a0a',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Intelligent Operations" prompt (Agency).

Agency hero whose background video scrubs frame-by-frame with scroll.

Source: https://meez.design/p/intelligent-operations`
  },
  {
    folder: 'forecast-center',
    title: 'Weather Forecast — Central Jakarta',
    description: 'Weather dashboard with hourly strip, 7-day list and glass detail tiles.',
    type: 'Page',
    tint: '#3a5a7a',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Forecast Center" prompt (Mobile App).

Weather dashboard with hourly strip, 7-day list and glass detail tiles.

Source: https://meez.design/p/forecast-center`
  },
  {
    folder: 'personal-showcase',
    title: 'Marcus Bennet — Personal Showcase',
    description: 'Personal portfolio hero with large name type and project highlights.',
    type: 'Page',
    tint: '#e9e4dc',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Personal Showcase" prompt (Portfolio).

Personal portfolio hero with large name type and project highlights.

Source: https://meez.design/p/personal-showcase`
  },
  {
    folder: 'trustflow',
    title: 'TrustFlow — Build Lasting Relationships',
    description: 'Landing hero with a ping-pong looping video rendered through canvas.',
    type: 'Page',
    tint: '#f2efe9',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "TrustFlow" prompt (Landing Page).

Landing hero with a ping-pong looping video rendered through canvas.

Source: https://meez.design/p/trustflow`
  },
  {
    folder: 'digital-director',
    title: 'Adam Roberts — Digital Director',
    description: 'Design-engineer portfolio set in a pixel display face with a looping reel.',
    type: 'Page',
    tint: '#101010',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Digital Director" prompt (Portfolio).

Design-engineer portfolio set in a pixel display face with a looping reel.

Source: https://meez.design/p/digital-director`
  },
  {
    folder: 'ai-trip-planner',
    title: 'Wandor — AI Trip Planner',
    description: 'Travel-planning SaaS hero with a destination prompt and scenic video.',
    type: 'Page',
    tint: '#2f6d8c',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "AI Trip Planner" prompt (SaaS).

Travel-planning SaaS hero with a destination prompt and scenic video.

Source: https://meez.design/p/ai-trip-planner`
  },
  {
    folder: 'f1-racing-hub',
    title: 'Silverstone F1 — Racing Hub App',
    description: 'Three phone screens for a driver hub: standings, lap data and race card.',
    type: 'Page',
    tint: '#0b0b0b',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "F1 Racing Hub" prompt (Mobile App).

Three phone screens for a driver hub: standings, lap data and race card.

Source: https://meez.design/p/f1-racing-hub`
  },
  {
    folder: 'ai-workflow-agents',
    title: 'Axon — AI Workflow Agents',
    description: 'Digital-worker SaaS hero with agent cards and a workflow canvas.',
    type: 'Page',
    tint: '#f5f3ee',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "AI Workflow Agents" prompt (SaaS).

Digital-worker SaaS hero with agent cards and a workflow canvas.

Source: https://meez.design/p/ai-workflow-agents`
  },
  {
    folder: 'mind-body-healing',
    title: 'Vibrant Wellness — Mind-Body Healing',
    description: 'Natural-healing landing with soft gradients, practitioner card and CTAs.',
    type: 'Page',
    tint: '#e7ddc8',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Mind-Body Healing" prompt (Landing Page).

Natural-healing landing with soft gradients, practitioner card and CTAs.

Source: https://meez.design/p/mind-body-healing`
  },
  {
    folder: 'innovation-lab',
    title: 'VortxLab — Innovation Lab',
    description: 'Futuristic lab landing with a dark video hero and glowing accents.',
    type: 'Page',
    tint: '#07070c',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Innovation Lab" prompt (Landing Page).

Futuristic lab landing with a dark video hero and glowing accents.

Source: https://meez.design/p/innovation-lab`
  },
  {
    folder: 'fun-404-page',
    title: 'TinyTrails — Fun 404 Page',
    description: 'Playful 404 for a kids-travel brand with a looping video and a "Back to Home" button.',
    type: 'Page',
    tint: '#ffd23f',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Fun 404 Page" prompt (Landing Page).

Playful 404 for a kids-travel brand with a looping video and a "Back to Home" button.

Source: https://meez.design/p/fun-404-page`
  },
  {
    folder: 'wellness-device',
    title: 'Measured — Wellness Device',
    description: 'Wearable landing with a cursor spotlight that reveals the device beneath.',
    type: 'Page',
    tint: '#1c1c1c',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Wellness Device" prompt (Landing Page).

Wearable landing with a cursor spotlight that reveals the device beneath.

Source: https://meez.design/p/wellness-device`
  },
  {
    folder: 'church-community',
    title: 'Christ Family Church — Community App',
    description: 'Three church-app phone screens with a typewriter verse and event cards.',
    type: 'Page',
    tint: '#efe6d8',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Church Community" prompt (Mobile App).

Three church-app phone screens with a typewriter verse and event cards.

Source: https://meez.design/p/church-community`
  },
  {
    folder: 'adhd-planner',
    title: 'Drift — ADHD Planner',
    description: 'Calm ADHD-friendly planner landing that turns scattered ideas into a clear path, over soft video.',
    type: 'Page',
    tint: '#e8eef7',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "ADHD Planner" prompt (Landing Page).

Calm ADHD-friendly planner landing that turns scattered ideas into a clear path, over soft video.

Source: https://meez.design/p/adhd-planner`
  },
  {
    folder: 'agent-grove',
    title: 'Nexum — Agent Grove',
    description: '"Ship AI workers that grind while you rest" hero with video backdrop and team-count proof.',
    type: 'Page',
    tint: '#0f1a12',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Agent Grove" prompt (SaaS).

"Ship AI workers that grind while you rest" hero with video backdrop and team-count proof.

Source: https://meez.design/p/agent-grove`
  },
  {
    folder: 'agent-wave',
    title: 'Vesper.ai — Agent Wave',
    description: 'Black single-frame hero: liquid-metal nav pills, masked headline and a flowing wave video.',
    type: 'Page',
    tint: '#000000',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Agent Wave" prompt (AI).

Black single-frame hero: liquid-metal nav pills, masked headline and a flowing wave video.

Source: https://meez.design/p/agent-wave`
  },
  {
    folder: 'ai-runtime',
    title: 'AI Runtime — Intelligence Designed To Evolve',
    description: 'Pixel-type AI runtime hero with icon rail and dark gradient stage.',
    type: 'Page',
    tint: '#0b0b10',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "AI Runtime" prompt (AI).

Pixel-type AI runtime hero with icon rail and dark gradient stage.

Source: https://meez.design/p/ai-runtime`
  },
  {
    folder: 'aurex-finance',
    title: 'LŪMEN // ÍNDEX — Aurex Finance',
    description: 'Terminal-styled fintech hero: "Liquid Assets. Luminous Returns." with wallet status readouts.',
    type: 'Page',
    tint: '#0e0e0e',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Aurex Finance" prompt (Fintech).

Terminal-styled fintech hero: "Liquid Assets. Luminous Returns." with wallet status readouts.

Source: https://meez.design/p/aurex-finance`
  },
  {
    folder: 'autonomous-ops',
    title: 'Falcon AI — Autonomous Ops',
    description: 'Operations overview with an hourly timeline, revenue figure and an AI automation chat card.',
    type: 'Page',
    tint: '#101418',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Autonomous Ops" prompt (SaaS).

Operations overview with an hourly timeline, revenue figure and an AI automation chat card.

Source: https://meez.design/p/autonomous-ops`
  },
  {
    folder: 'cyber-layer',
    title: 'Cyber Layer — Security In Every Layer',
    description: 'Cybersecurity hero with layered video, resilience copy and client / uptime stats.',
    type: 'Page',
    tint: '#050a08',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Cyber Layer" prompt (Cybersecurity).

Cybersecurity hero with layered video, resilience copy and client / uptime stats.

Source: https://meez.design/p/cyber-layer`
  },
  {
    folder: 'data-signal',
    title: 'Vantage — Data Signal',
    description: 'Analytics hero promising answers over dashboards, on a smoky gradient.',
    type: 'Page',
    tint: '#0d0f14',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Data Signal" prompt (Analytics).

Analytics hero promising answers over dashboards, on a smoky gradient.

Source: https://meez.design/p/data-signal`
  },
  {
    folder: 'deepthink',
    title: 'DeepThink — Think Clearly',
    description: 'AI assistant landing: composer card with a sweeping gradient ring, then a live-reasoning chat panel.',
    type: 'Page',
    tint: '#0c0c0c',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "DeepThink" prompt (AI Assistant).

AI assistant landing: composer card with a sweeping gradient ring, then a live-reasoning chat panel.

Source: https://meez.design/p/deepthink`
  },
  {
    folder: 'fastshot',
    title: 'Fastshot — Describe An App',
    description: 'App-builder hero with a prompt box and generated-app preview.',
    type: 'Page',
    tint: '#111111',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Fastshot" prompt (AI).

App-builder hero with a prompt box and generated-app preview.

Source: https://meez.design/p/fastshot`
  },
  {
    folder: 'growth-decisions',
    title: 'Meridian — Growth Decisions',
    description: 'Revenue-intelligence SaaS hero with metric cards and trend chart.',
    type: 'Page',
    tint: '#f4f1ea',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Growth Decisions" prompt (SaaS).

Revenue-intelligence SaaS hero with metric cards and trend chart.

Source: https://meez.design/p/growth-decisions`
  },
  {
    folder: 'halo-usd-landing',
    title: 'Halo — USD Halo',
    description: 'Reward-powered digital dollar landing with video backdrop, wallet CTA and DeFi copy.',
    type: 'Page',
    tint: '#05070d',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "USD Halo" prompt (Landing Page).

Reward-powered digital dollar landing with video backdrop, wallet CTA and DeFi copy.

Source: https://meez.design/p/halo-usd-landing`
  },
  {
    folder: 'intelligence-layer',
    title: 'The Next Layer of Intelligence',
    description: 'Portal-video hero with a viewport-scaled unit system and logo strip.',
    type: 'Page',
    tint: '#0a0a0a',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Intelligence Layer" prompt (Technology).

Portal-video hero with a viewport-scaled unit system and logo strip.

Source: https://meez.design/p/intelligence-layer`
  },
  {
    folder: 'orbit-flora',
    title: 'Orbit — Secure System',
    description: 'Spaced-letter ORBIT hero: "Every workflow, intelligently connected" with glass nav.',
    type: 'Page',
    tint: '#0e1410',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Orbit Flora" prompt (AI).

Spaced-letter ORBIT hero: "Every workflow, intelligently connected" with glass nav.

Source: https://meez.design/p/orbit-flora`
  },
  {
    folder: 'palomar-labs',
    title: 'Palomar — One Unified System for LLMs',
    description: 'LLM-platform hero to build, test, ship and observe models, with a credits banner and video.',
    type: 'Page',
    tint: '#0b0d12',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Palomar Labs" prompt (AI).

LLM-platform hero to build, test, ship and observe models, with a credits banner and video.

Source: https://meez.design/p/palomar-labs`
  },
  {
    folder: 'pet-diagnostics',
    title: 'Lume — Pet Diagnostics',
    description: 'Vet-screening hero with a layered comparison table: a cream column floats over frosted panels.',
    type: 'Page',
    tint: '#eef0d0',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Pet Diagnostics" prompt (Healthcare).

Vet-screening hero with a layered comparison table: a cream column floats over frosted panels.

Source: https://meez.design/p/pet-diagnostics`
  },
  {
    folder: 'planetary-pulse',
    title: 'Terranova — Planetary Pulse',
    description: 'Research hero with a live liquid-glass card that refracts the background video through an SVG filter.',
    type: 'Page',
    tint: '#c2ccd3',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Planetary Pulse" prompt (Science).

Research hero with a live liquid-glass card that refracts the background video through an SVG filter.

Source: https://meez.design/p/planetary-pulse`
  },
  {
    folder: 'portal',
    title: 'Portal — Lock Down Your Passwords',
    description: 'Password-manager hero with ironclad-security copy, sign-in CTAs and a video backdrop.',
    type: 'Page',
    tint: '#0a0d14',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Portal" prompt (Hero Section).

Password-manager hero with ironclad-security copy, sign-in CTAs and a video backdrop.

Source: https://meez.design/p/portal`
  },
  {
    folder: 'quantum-core',
    title: 'Apogee — Quantum Core',
    description: 'Nebula video hero with a glass revenue card and staggered bar-chart growth.',
    type: 'Page',
    tint: '#080a19',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Quantum Core" prompt (Data Intelligence).

Nebula video hero with a glass revenue card and staggered bar-chart growth.

Source: https://meez.design/p/quantum-core`
  },
  {
    folder: 'quantum-lucid',
    title: 'Quantum² — Quantum Lucid',
    description: 'Screen-recording insights SaaS hero with product frames and gradients.',
    type: 'Page',
    tint: '#0c0c14',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Quantum Lucid" prompt (SaaS).

Screen-recording insights SaaS hero with product frames and gradients.

Source: https://meez.design/p/quantum-lucid`
  },
  {
    folder: 'rare-gallery',
    title: 'Aurevon — Rare Gallery',
    description: 'Private gallery hero with curated-collection copy and a waitlist call to action.',
    type: 'Page',
    tint: '#1a1714',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Rare Gallery" prompt (Curated).

Private gallery hero with curated-collection copy and a waitlist call to action.

Source: https://meez.design/p/rare-gallery`
  },
  {
    folder: 'real-time-alerts',
    title: 'Signal — Real-Time Alerts Login',
    description: 'Sign-in screen with an alert feed preview beside the form.',
    type: 'Page',
    tint: '#0f1115',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Real-Time Alerts" prompt (Sign in).

Sign-in screen with an alert feed preview beside the form.

Source: https://meez.design/p/real-time-alerts`
  },
  {
    folder: 'scaling-platform',
    title: 'Targo — Scaling Platform',
    description: 'Testing-infrastructure landing: "Scaling The Platform For Your Business" over video.',
    type: 'Page',
    tint: '#f3f4f6',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Scaling Platform" prompt (SaaS).

Testing-infrastructure landing: "Scaling The Platform For Your Business" over video.

Source: https://meez.design/p/scaling-platform`
  },
  {
    folder: 'signal-id',
    title: 'ECHOID — Signal ID',
    description: 'Voice-ID sign-up hero with a voice-entry control and email fallback over a video backdrop.',
    type: 'Page',
    tint: '#07080c',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Signal ID" prompt (Technology).

Voice-ID sign-up hero with a voice-entry control and email fallback over a video backdrop.

Source: https://meez.design/p/signal-id`
  },
  {
    folder: 'space-planet',
    title: 'SpaceEdu — Planet Earth',
    description: 'Space-education landing with planet video loops, course enrolment copy and early-bird CTA.',
    type: 'Page',
    tint: '#02030a',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Space planet" prompt (3D).

Space-education landing with planet video loops, course enrolment copy and early-bird CTA.

Source: https://meez.design/p/space-planet`
  },
  {
    folder: 'sparkform',
    title: 'Beyond — Sparkform',
    description: 'Repeating BEYOND wordmark hero with layered type and creative-studio styling.',
    type: 'Page',
    tint: '#0d0d0d',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Sparkform" prompt (Creative).

Repeating BEYOND wordmark hero with layered type and creative-studio styling.

Source: https://meez.design/p/sparkform`
  },
  {
    folder: 'synth-mode',
    title: 'LGPSM — Synth Mode',
    description: 'Fashion store with drawers, cart, toast and a checkerboard mask reveal.',
    type: 'Page',
    tint: '#ececec',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Synth Mode" prompt (Fashion).

Fashion store with drawers, cart, toast and a checkerboard mask reveal.

Source: https://meez.design/p/synth-mode`
  },
  {
    folder: 'talent-collective',
    title: 'Kollektiva — Talent Collective',
    description: 'Agency hero with crossfading talent portraits and bold grid type.',
    type: 'Page',
    tint: '#f0ebe3',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Talent Collective" prompt (Agency).

Agency hero with crossfading talent portraits and bold grid type.

Source: https://meez.design/p/talent-collective`
  },
  {
    folder: 'task-engine',
    title: 'Task Engine — Automate Your Work',
    description: 'Five-card product mosaic: notification toast, integrations, splayed windows, hours chart and search.',
    type: 'Page',
    tint: '#e9f0c4',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Task Engine" prompt (SaaS).

Five-card product mosaic: notification toast, integrations, splayed windows, hours chart and search.

Source: https://meez.design/p/task-engine`
  },
  {
    folder: 'vectrus-energy',
    title: 'Vectrus Energy — Scroll Tied Video',
    description: 'Editorial section whose video playback is tied to scroll position.',
    type: 'Page',
    tint: '#111111',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Vectrus Energy" prompt (Editorial).

Editorial section whose video playback is tied to scroll position.

Source: https://meez.design/p/vectrus-energy`
  },
  {
    folder: 'vela-ul',
    title: 'Vela — Infrastructure That Moves Like Light',
    description: 'Features section for a real-time data platform: ingest, transform and act on live signals.',
    type: 'Page',
    tint: '#0a0b10',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Vela Ul" prompt (Features Section).

Features section for a real-time data platform: ingest, transform and act on live signals.

Source: https://meez.design/p/vela-ul`
  },
  {
    folder: 'northstar',
    title: 'Nexeus — Northstar',
    description: 'Agency hero: "Build your future now" over a looping video, from branding to growth systems.',
    type: 'Page',
    tint: '#060812',
    tags: ['meez-prompts'],
    prompt: `Recreated from the meez.design "Northstar" prompt (Agency).

Agency hero: "Build your future now" over a looping video, from branding to growth systems.

Source: https://meez.design/p/northstar`
  },
];
