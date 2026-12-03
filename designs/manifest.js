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
  {
    folder: 'tavola',
    title: 'Tavola — Open Kitchen',
    description: 'A restaurant site built round a table: turn it like a lazy Susan, tap a dish to fly it onto your own table, browse the wine list and book a table.',
    type: 'Page',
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
    prompt: `Give me a single-file, full-screen hero for a regenerative design studio called Fernhollow. It sits on top of an interactive 3D night valley of glowing flowers. A centred cream headline "Grown, not built." in tall condensed type sits over the valley, with a short caption, a round arrow button, a top nav and a sound toggle.

Valley behaviour:
- Flowers: thousands of point-sprite flowers and leaves scattered over a terrain. Flowers bloom from small to full size as they approach the camera; leaves grow in further back.
- Camera path: the camera flies along a closed path. Wheel or touch moves along it (touch has a 20x multiplier). When idle it drifts forward slowly by itself.
- Mouse: pushes every point on screen away from the cursor in screen space, strongest close by. Points nearest the cursor glow, and the camera tilts slightly toward the mouse.
- Effects: bloom, a split-RGB noise pass, depth fog, light-ray sprites, dust particles and a vignette that tightens as you move faster.
- Hover transition: startHoverTransition() eases the flight to a stop, disperses the flowers outward into floating glowing particles and muffles the ambient sound through a low-pass filter. stopHoverTransition() reverses it.
- Audio: a looping ambient track via Web Audio. It starts muted and fades in/out when toggled.

Page basics: title "Fernhollow"; fonts Antonio (headline) and Manrope (everything else); black background, cream #f5efe2 text, dark #151510 on the cream pill. Unit --u: min(100vw/1600, 100vh/900), which becomes 1px at 820px and below. html/body overflow hidden; #valley is fixed full-screen and holds .js-canvas-container.

Interface (fixed above the canvas, pointer-events none except links/buttons):
- Header (24u top, 44u sides): wordmark "Fernhollow" 26u weight 500; right side Work / About / Journal at 14.5u uppercase .16em tracking with 44u gap, then a cream pill "Let's talk" 46u tall with 26u side padding.
- Hero centred (top:50%, translateY(-46%)): "Grown, not built." in Antonio 400 at 158u, line-height .92, tracking -.012em, no wrapping; caption "Rooted in nature. / Built for what's next." at 20u, 48u below; a 58u circle with a 1.5px cream border holding a right arrow, 34u below, filling cream on hover.
- Bottom right at 44u: "Scroll to wander" 12.5u uppercase .16em, a 1px divider 26u tall, a 28u speaker icon button (speaker with X when muted, with waves when playing).
- Loader: black full-screen cover with one pulsing 9u cream dot, fading out over 1s when the engine has loaded.
- Interface reveal: starts at opacity 0 and fades in over 1.6s the first time the engine reports its intro has finished.

Phones (820px and below): header padding 18px, nav links hidden so only the pill shows (40px tall, 12px text), headline clamp(64px,19vw,96px) and may wrap, caption 17px, "Scroll to wander" and the sound button centred at the bottom 30px up.

Engine API: new Valley(container, onLoaded, onIntroDone) with startHoverTransition()/stopHoverTransition(); an audio store with initAudio(), toggleMute(), isInitialized. onIntroDone is called every frame after the intro.`
  },
  {
    folder: 'maison-vell',
    title: 'Maison Vell — Runway Depth',
    description: 'Six models stand in a receding line; drag, scroll or press arrows to walk the line forward while the product rail and look number roll in sync.',
    type: 'Page',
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
    prompt: `Build a single page that recreates a Shopify "runway" section called "Try the Look." exactly as specified. It is a Nike-branded streetwear outfit carousel. Six full-body models stand on a white stage, arranged in depth on a turning 3D ring with blurred outer figures. The carousel advances every 5 seconds, with a 01–06 progress bar, arrows and a pause button. It has a custom "Drag / View" cursor and a "View look" popup with numbered product pins. A right-hand "In this look" panel lists the pieces with plus buttons and size pickers, and ends with a "Complete the look" bundle price and an "Add full look to bag" button. A local "styling bag" dialog keeps the shortlist. Keep every Nike name, product name, price and shop link exactly as listed below.

Write plain HTML, CSS and vanilla JavaScript with no frameworks. The section is a custom element \`<runway-section>\` defined with \`customElements.define\`.

Page basics: \`<html lang="en">\`, title "Try the Look — Runway", meta description "Six looks, styled head to toe. Explore the runway, isolate a look, and tap a pin to see the piece.", preload the first model image. Global reset with Helvetica/Arial/sans-serif body font, colour #151413, background #fff, overflow-x hidden. Document order: a site header (class shopify-section-group-header-group, height 88px, Nike swoosh logo, nav links Home/Nike Orbit/Hand Rail Pro/Runway, a bag button with count badge), then <main> holding <runway-section>, then a styling-bag <dialog>, a toast div, and the deferred script.

The <runway-section> carries id, classes "rw rw--add-icon rw--popup rw--list has-dividers has-border", and data attributes: data-feel="balanced" (spring stiffness 95, critically damped), data-blur="true", data-style="ring" (desktop 3D ring layout), data-mstyle="classic" (phone diagonal-line layout), data-fit="true", data-height-mode="original", data-mheight-mode="custom", data-mheight-vh="109", data-autoplay="true", data-speed="5000", data-msg-choose="Pick a size for: [items]", data-msg-error="Couldn't add to bag. Please try again.", data-msg-soldout="Sold out".

Assets (use exactly, do not re-host): Nike swoosh SVG, six model cut-out WebPs (640px src + 1080px srcset) at https://reel-ref-try-the-look.vercel.app/assets/model-1..6-640.webp and original-look-1..6.webp, non-sequential per look (look 2 uses model-5, look 3 uses model-4, look 4 uses model-6, look 5 uses model-3, look 6 uses model-2), and 8 product thumbnails (source-tatum-5-orbit-copy, source-tatum-5-orbit, source-air-jordan-12-retro-copy, source-tshirt, source-sweatshirt, source-sweatshirt-plus, source-hoodie, source-hoodie-black, all .webp) under the same assets path. Inter 600 woff2 loads for header nav only; everything else uses Helvetica/Arial/sans-serif system stack.

Design tokens on the section: --rw-c-stage/#ffffff, --rw-c-text/#151413, --rw-c-muted/#66625c, --rw-c-accent/#0e0e0e, --rw-c-line/#c8c8c8, heading size 46px desktop/24px phone, panel width 380px, easings --rw-ease: cubic-bezier(.16,1,.3,1) (used almost everywhere), --rw-ease-spring: cubic-bezier(.34,1.56,.64,1) for pin pop-ins.

Layout: desktop ≥1100px is a grid (flexible stage column | 380px panel) inside a sticky frame sized to fill the viewport minus the 88px header. Left column: title "Try the Look.", subtitle, the stage (actors layer with 12 queue bodies — 6 originals + 6 clones — placed on a 3D ring via trig math: cx/R/P/floor/horizon constants, per-body phi/z/persp/scale/x/opacity/blur computed from a spring-animated continuous position, a front hero overlay that swaps seamlessly with the front body at rest, a light-sweep flash on every look change, a custom "Drag"/"View" cursor that lerps toward the pointer), and a controls row (prev/next arrows, six width-animating ticks with a 5s autoplay fill bar and look name, autoplay toggle). Right column: "In this look" panel with per-look product rows (thumbnail, vendor line, name, price, a plus-button size picker with pill radios, add-to-bag states loading/added with spinner/checkmark/burst-ring), and a bundle footer (~~$547.00~~ **$492.30**, "Add full look to bag" CTA that adds all ready-sized pieces and opens pending size pickers for the rest).

Each look's exact data: 1 "The City Edit" (Air Jordan 12 Retro · Tshirt · Sweatshirt), 2 "Gallery Opening" (Tatum 5 Orbit · Hoodie Black[New] · Tshirt), 3 "Gallery Opening" (Sweatshirt Plus · Tatum 5 Orbit[New] · Tshirt), 4 "Studio Day" (Hoodie Black · Air Jordan 12 Retro · Tshirt), 5 "Studio Day" (Sweatshirt · Tatum 5 Orbit · Tshirt), 6 "Studio Day" (Hoodie · Luka 5 · Tshirt). Each look holds one $149 shoe and two $199 apparel pieces = $547, bundle at 10% off = $492.30. Products: Air Jordan 12 Retro / Tatum 5 Orbit / Luka 5 (shoe sizes 40–46, vendor line literally "Nikey | Password: 1"), Tshirt / Sweatshirt / Sweatshirt Plus / Hoodie / Hoodie Black (sizes S, L, M, XL in that order, vendor "Nike"), each at https://nike-makknzjs.myshopify.com/products/<slug>. Three numbered product pins per look (hero + popup), each linked to its panel row; pins are hidden on the runway hero itself and only shown inside the "View look" popup (opened by clicking the front hero or a FLIP-animated grow transition from the runway spot).

Interactions: pointer drag/swipe on the stage (ring mode advances continuously with momentum and snap-to-nearest on release; phone "classic" mode is a one-swipe-per-look diagonal receding line with per-body follow-lag springs), trackpad horizontal wheel, ArrowLeft/ArrowRight keys, clicking a tick/arrow/pin/queue-body, Escape closes the popup or a mobile size sheet. A localStorage "styling bag" (key runway-styling-bag-v3) persists {id,quantity} entries validated against the 8-product/variant catalog, shows a toast on add, and the header bag button opens a <dialog> listing rows with a remove button, a reference subtotal, and a "Download outfit shortlist" button that exports a .txt file. On phones (≤749px) the carousel becomes a horizontal snap-scroll product list, the control row is replaced by a thin progress line, and the size picker opens as a bottom sheet with a scrim. Respect prefers-reduced-motion by removing springs/entrance animations and jumping values directly to their targets.`
  },
  {
    folder: 'pancake-cafe',
    title: 'Stacks — Pinned Scroll-Story Pancake Hero',
    description: 'A single pinned scroll-story: a woman floats off a pancake stack, a syrup swatch dyes it with an organic blob, a third pancake drops, and she lands back on top.',
    type: 'Page',
    prompt: `Build a single-page, single-section landing hero for a fictional pancake café called STACKS. The whole page is one pinned scroll story: the visitor scrolls through eight beats while a sticky full-screen stage stays in place. A young woman sits cross-legged on a giant two-pancake stack; on scroll she lifts off and floats out of the top of the screen while the camera turns to a front view; the visitor then picks a syrup and the stack "dyes" itself with an organic spreading blob; scrolling on drops a third pancake onto the stack; finally the woman drops back in and sits on the taller stack: "TOLD YOU. HARD TO SAY NO TO." Everything that moves inside the scene (the woman, the camera, the falling pancake) comes from three AI video clips that are scrubbed frame by frame by the scroll position. Code only draws those frames to a canvas, runs the dye mask, and animates the UI text.

Write it as one HTML file with inline CSS and inline JavaScript, no frameworks, no build step.

Media (use exactly, served through the images.higgs.ai resizer at 1920px webp q85, crossOrigin="anonymous"): seven stills — hero (3/4 view, woman on two-pancake stack), honey/vanilla/straw/cocoa (four front-view syrup variants of the same two-pancake stack, pixel-aligned), three (three-pancake stack with honey), seated (woman seated front-facing on the three-stack) — plus three cloudfront MP4 clips at 1920×1080/25fps/CORS-enabled: clip 1 "float up" (4.24s/106 frames, she lifts off cross-legged, legs straighten, floats out top while camera orbits to front view; use frames 0–105), clip 2 "grow" (a third pancake drops and settles by frame 72; use frames 0–72), clip 3 "return" (she drops in and lands sitting on the three-stack, settled by frame 70; use frames 0–70).

Fonts: Anton 400 for the wordmark/headlines/prices (woff2 from fonts.gstatic.com/s/anton), DM Sans variable 100–1000 for everything else. Colour tokens: --bg #FAF2D8, --head #B8501A, --ink #3F2E12, --muted #8A7A5C, --paper #FFFBEF, --ease cubic-bezier(.25,.75,.2,1). Scaling unit --u = min(100vw/1440, 100vh/900), switching to 100vw/430 below 820px or in portrait.

Structure: a #story section whose height is (TOTAL screens + 1) × 100vh, containing a sticky #stage with a full-bleed <canvas>, an absolute header (STACKS wordmark + CART button with a bumping count badge), and four beat layers (hero, turn, two, more, told) that fade/slide in via a shared .fx/.on pattern. The story is a timeline of 8 segments measured in screens (hero 0.35, clip1-scrub 2.6, turn 1.0, two 1.8, clip2-scrub 1.5, more 1.8, clip3-scrub 1.4, told 0.9 — total 11.35 screens), where scroll position maps to a continuous "target" value that is exponentially smoothed into a "shown" value (lerp factor 1-e^(-dt/150ms)) driving which video frame is drawn; beat visibility switches instantly off the raw target so text reacts immediately while the picture glides.

Canvas rendering: fill #FAF2D8, then draw the current 1920×1080 frame (still image, or a sub-frame-blended pair of cached video frames: draw floor(f), then draw floor(f)+1 on top at globalAlpha = fractional part, so scrubbing between 25fps frames dissolves smoothly) into a centred rectangle scaled to 92% of viewport height in landscape (lifted 3.5% to leave room for the headline) or fit-cover in portrait, with a soft #FAF2D8 feather gradient over 20% width / 8% height at each edge so the canvas melts into the page background. Decode every clip once at load into an in-memory JPEG frame cache (via requestVideoFrameCallback or a seek-every-frame fallback) so playback and reverse-scrubbing are equally smooth — AI clips seek badly otherwise.

Beat content: hero (eyebrow "STACKS · BUTTERMILK PANCAKES", a two-line masked headline "HARD TO / SAY NO TO." that rises from below on load, a rotating scroll badge with circular SVG text "ONE MORE BITE · SCROLL ·"); turn ("YOUR TURN." title only); two (eyebrow "STACKS · THE DOUBLE", price €12.90, four syrup swatch buttons — honey #F2C13F/vanilla #E9D9C6/strawberry #F4ACBB/cocoa #8D5433 — that each trigger a 760ms organic wobbly-blob dye transition drawn via a blurred polar-noise mask canvas, and an ADD button); more (eyebrow "STACKS · THE TRIPLE", price €16.40, three pancake-band hotspots that dim the other two pancakes and show a floating pill label on hover — "FRESH OFF THE GRIDDLE"/"BUTTERMILK ROUND"/"HONEY SOAKED" — plus ADD); told (price €16.40, ADD, title "TOLD YOU. HARD TO SAY NO TO." in a smaller size). A fixed cart drawer slides in from the right on ADD, listing each addition with a cropped thumbnail, syrup/size variant text, price, a running total, and a CHECKOUT button; a translucent veil behind it closes on click or Escape. Respect prefers-reduced-motion by disabling all transitions/animations, snapping scroll-smoothing to instant, and cutting the dye swap instead of animating it.`
  },
  {
    folder: 'infinity-zoom',
    title: 'Aeris Sky Homes — Infinite Dive',
    description: 'A single WebGL2 canvas that zooms forever through a ring of 33 photographs, each holding the next at half size in its exact middle, with no seams or cuts.',
    type: 'Page',
    prompt: `Build a single full-viewport page for an invented luxury residence brand, AERIS Sky Homes. The whole screen is one photograph that never stops moving inward. It starts above a rooftop infinity pool, goes through the penthouse room by room, out of its balcony across a valley to a hilltop villa, through the villa, down its garden to a glass pavilion on the water, through the pavilion's sea window, across open sea back to the city, up the tower, and arrives at the same rooftop pool again. There is no end and no cut: every picture holds the next one in its middle. A quiet interface sits over the picture. No real brands, no people. Plain HTML, CSS and vanilla JavaScript — no framework, no build step.

The pictures: 33 square photographs in order of the dive (Open Water, The Bay, The Waterfront, AERIS Tower, The Crown, Infinity Pool, Pool Pavilion, Sky Lounge, Travertine Portal, Dining Room, Bronze Doors, The Gallery, Library Door, The Library, Suite Door, Primary Suite, The Balcony, The Valley, The Hills, Hilltop Estate, Villa Aeris, Front Door, Entrance Hall, Courtyard Door, The Courtyard, The Loggia, Garden Salon, Garden Doors, Terraced Garden, The Jetty, Water Pavilion, Pavilion Lounge, Sea Window), hosted at exact images.higgs.ai proxy URLs (one per picture; request different pixel sizes by changing only the w and q query params: 512px q72, 1024px q80, 2048px q78, 4096px q74, always output=webp&default=1). Picture k contains picture k+1 at exactly half size in its exact middle, and the last picture contains the first, so the ring has no seams in either direction.

Rendering: one fixed full-viewport canvas drawn with WebGL2 in a single fragment-shader pass. Position is one real number T = k + f (k integer, f in 0..1): picture k is centred and enlarged by 2^f, picture k+1 is drawn over its middle at half that size, picture k+2 over that at a quarter — three textures bound at once, composited with edge-feathered alpha blends (soft edge closing to nothing over the last 28% of f so there's no visible seam at the handover when k increments). Device pixel ratio capped at 2 and stepped down if the canvas would exceed ~9.5 million pixels. Load every picture at 512px before the page opens (loader progress bar tracks this); then keep 1024px for pictures up to 9 ahead/5 behind, and a "sharp" version (4096px on wide non-phone screens, 2048px down to 560px wide, else 1024px) for the current picture, 3 ahead in the direction of travel and 1 behind, capped at 3 concurrent sharp downloads and released when far away. Skip starting new sharp downloads while diving faster than 1.4 pictures/second.

Movement: opens at T=4.1, drifts inward at 0.085 pictures/second when idle. Wheel/trackpad adds clamp(deltaY,-240,240)×0.0022 pictures/second to velocity; dragging (mouse or touch) adds 0.008 per pixel dragged vertically; ArrowDown/PageDown push +0.9, ArrowUp/PageUp push -0.9, Space pauses/resumes drift; speed clamps to ±3.2 pictures/second and eases back toward the drift rate exponentially (faster decay when above drift speed than below), keeping the direction of the last real push. Respect prefers-reduced-motion by removing the idle drift entirely (movement only from direct input).

Interface over the picture (Marcellus 400 for the "AERIS" wordmark only, Poppins 400/500/600/700 for everything else, all white text, two soft top/bottom gradient veils for legibility): a top nav with "Find Your Sky"/"Get in Touch" left and "Global Residences"/"View Projects" right (hidden ≤760px); a centred wordmark "AERIS" / "SKY HOMES"; a bottom-left chapter label + two-line headline that only changes at chapter boundaries (4 chapters across the 33 pictures: "01 · The Tower" pictures 1–17 "Fall Into the Sky", "02 · The Hills" 18–21 "Follow the Light", "03 · The Villa" 22–28 "Every Door Stands Open", "04 · The Shore" 29–33 "Arrive at the Water") with a clipped slide-up/slide-down transition; two bottom-right white cards — a "NEXT" card naming the picture the dive is approaching (thumbnail, title, one-line description, a round arrow button that gives a +1.5 forward push) and a height card showing the camera's current altitude in metres easing smoothly between each picture's stored height value; a right-edge vertical height ruler (ticks every 10m, labelled every 60m from 0–240m, with a glowing dot riding the current height); a bottom-centre "SCROLL TO DIVE IN" hint with a dropping-dot mouse icon that fades out on first interaction (hidden ≤980px). A full-screen "#0d1420" loader shows "AERIS" and a filling hairline progress bar, fading out once all 33 pictures have their 512px version, after which the nav/wordmark/headline/cards/ruler stagger-rise into place. Below 760px: side nav links and the ruler are hidden, the headline drops to 12vw, and the two cards span the width at the bottom.`
  },
  {
    folder: 'smoothie-slider',
    title: 'Blendy — Smoothie Flavour Slider',
    description: 'Full-viewport pastel flavour slider: four smoothie flavours, a measured 970ms panel-wipe transition, parallax fruit and a cap-centred flavour word.',
    type: 'Page',
    prompt: `Build a single-screen landing hero for a fictional smoothie brand called Blendy: a full-viewport product slider with four flavours — Berry, Kiwi, Banana, Strawberry — each flooding the whole screen with one flat pastel backdrop colour (Berry #C2B0DC, Kiwi #B4D58A, Banana #F3DA8A, Strawberry #F2AFC0). A huge white flavour word sits behind one centred smoothie bottle, real fruit pieces float around it at different depths with two large blurred pieces in the bottom-left and top-right corners, a tiny white nav sits on top, a tracked "SHOP NOW" label sits bottom-centre, and thin arrows sit in the bottom corners. One HTML file, inline CSS and vanilla JS, no frameworks, no build step.

Assets: four transparent 2048×2048 "cut-out sheet" PNGs (one per flavour), each an invisible 2×2 grid — top-left cell is the bottle with its two leaves, the other three cells are fruit pieces. Load each through the images.higgs.ai proxy as webp: \`https://images.higgs.ai/?default=1&output=webp&w=2048&q=85&url=\` + URL-encoded original. Originals: Berry https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_053958_8803e421-29b1-4c24-8efd-54cae3f479b4.png · Kiwi hf_20261117_053958_b5695e60-72da-4b5b-bfb7-a091d528af75.png · Banana hf_20261117_053958_6cf14029-4bce-4c9a-b9fc-1c5b185082e3.png · Strawberry hf_20261117_055135_cbfb5a8d-c52b-4358-a6ee-d941c6c42285.png (same cloudfront path). Crop each item [x,y,w,h] with scale s = targetWidth/boxWidth; background-size = (2048·s)×(2048·s); background-position = (−x·s, −y·s); no-repeat. Item boxes per sheet — bottle/item1/item2/item3: Berry 233,60,598,917 / 1209,272,569,573 (raspberry) / 265,1230,579,572 (blueberry) / 1192,1192,626,641 (blackberry). Kiwi 217,90,610,874 / 1204,257,619,601 (round half) / 250,1197,619,522 (wedge) / 1200,1186,633,650 (round slice). Banana 194,76,579,873 / 1205,228,596,597 (angled coin) / 230,1181,624,648 (peeled chunk) / 1193,1182,646,659 (face-on coin). Strawberry 226,88,594,887 / 1190,216,561,653 (whole) / 257,1168,604,662 (half) / 1240,1169,632,686 (tilted whole).

Fonts (Google Fonts woff2, latin, font-display swap, never re-hosted): Poppins 500 (nav/Cart/Register) https://fonts.gstatic.com/s/poppins/v24/pxiByp8kv8JHgFVrLGT9Z1xlFQ.woff2; Poppins 600 (SHOP NOW) https://fonts.gstatic.com/s/poppins/v24/pxiByp8kv8JHgFVrLEj6Z1xlFQ.woff2; Poppins 700 (flavour word) from https://fonts.googleapis.com/css2?family=Poppins:wght@700; Baloo 2 800 (Blendy logo) https://fonts.gstatic.com/s/baloo2/v23/wXK0E3kTposypRydzVT08TS3JnAmtdiayppo_lc.woff2. Body font stack Poppins→system-ui→sans-serif, all text pure white #FFFFFF, antialiased. Every small UI text carries text-shadow 0 1px 6px rgba(90,70,40,0.18).

Head: title "Blendy — Real fruit smoothies", standard responsive viewport meta, html/body 100% height with overflow hidden (page never scrolls), body background #C2B0DC, body touch-action pan-y.

Scaling: one 1440×900 design frame per slide. Root custom property --u = min(viewportWidth/1440, viewportHeight/900) set by script; frame is 1440u×900u centred (left 50%−720u, top 50%−450u+fy, fy 0 on desktop). Backdrop colour fills the viewport outside the frame. Fixed nav/bottom controls use their own unit --n = clamp(0.5px, min(100vw/1440, 100vh/900), 1.3px) and are pinned to viewport edges, independent of --u.

DOM: a fixed full-viewport stage (overflow hidden, user-select none) holding four stacked absolute-inset-0 slide sections (one per flavour, each its backdrop colour, overflow hidden). Each slide holds one frame with five full-size layers, bottom to top: word, shadow, bottle, fruit, corner. Each layer moves as a unit during transitions.

Word layer: centred across the 1440-wide frame, Poppins 700, line-height 1, nowrap, white. Default size 445px, letter-spacing 0.005em; cap height ≈0.698×445≈311px. If ink width at 445px (canvas measureText at 100px Poppins 700, actualBoundingBoxLeft+Right, scaled) exceeds 1330px, switch letter-spacing to −0.035em and shrink size to the largest that makes ink width 1400px (capped at 445). Baseline = 403.5 + 0.698×F/2; element top = baseline − 0.85×F. At 1440×900: Berry/Kiwi 445px (top 181), Banana ≈372px (top 217), Strawberry ≈257px (top 275).

Shadow layer: four radial-gradient (closest-side) ellipses rgba(60,40,80,0.22)→transparent, border-radius 50%, blur 4u, same on every slide, [cx,cy,w,h] design px: under-left-fruit 345,650,170,24; under-bottle 720,708,320,30; under-right-fruit 1318,638,160,22; under-bottom-right-fruit 1045,760,150,22.

Bottle layer: item 0 of its sheet at [x,y,w] design px (height follows sheet ratio), never bobs: Berry 518,138,372; Kiwi 504,135,403; Banana 512,135,383; Strawberry 512,135,386.

Fruit/corner layers: seven pieces per slide — five sharp (fruit layer) + two large blurred (corner layer, filter blur 9u). Each piece is an outer element (position/size/optional scaleX(−1) mirror) holding an inner element with the background crop and idle bob; base rotation applied inside the bob so mirror and rotation never fight. [item,x,y,w,rotation°,mirror,layer] — Berry: 2,383,178,104,0,no,fruit(blueberry); 3,960,232,118,0,no,fruit(blackberry); 1,295,478,129,−8,no,fruit(raspberry); 1,1247,455,123,15,no,fruit(raspberry); 2,968,590,110,30,no,fruit(blueberry); 1,−15,590,255,0,no,corner(raspberry); 3,1282,40,200,0,no,corner(blackberry). Kiwi: 2,376,170,144,−150,yes,fruit(wedge); 3,960,228,152,0,no,fruit(round slice); 1,303,460,168,0,no,fruit(round half); 2,1187,462,148,−25,no,fruit(wedge); 2,946,606,150,10,yes,fruit(wedge); 1,−10,575,260,0,no,corner(round half); 3,1285,30,200,0,no,corner(round slice). Banana: 1,387,147,123,0,no,fruit(angled coin); 2,970,223,136,−10,yes,fruit(chunk); 3,298,483,132,15,no,fruit(face-on coin); 2,1245,462,150,20,no,fruit(chunk); 3,950,582,130,−12,no,fruit(face-on coin); 3,0,585,235,0,no,corner(face-on coin); 1,1280,30,190,0,no,corner(angled coin). Strawberry: 1,372,142,128,0,no,fruit(whole); 2,955,225,117,20,no,fruit(half); 3,290,455,140,−10,no,fruit(tilted whole); 3,1250,432,135,15,no,fruit(tilted whole); 2,962,558,146,−15,no,fruit(half); 1,−10,555,245,0,no,corner(whole); 1,1285,35,200,20,no,corner(tilted whole).

Idle motion: every fruit piece (not the bottle) bobs forever — alternate infinite ease-in-out keyframe from translateY(−7u) rotate(base−3°) to translateY(+7u) rotate(base+3°), each piece with a random duration 3.2–5.0s and a random negative delay 0 to −4s so none move in step.

Nav (fixed, --n units, inset 0, z-index 10, pointer-events none except links/buttons, no background/border, white text, inherited font): header row from 50n–50n left/right, 26n top, 50n tall, flex centred. Logo "Blendy" Baloo 2 800 at 51n, letter-spacing −0.02em, line-height 1, link #, ≈156×51px at x50,y26 at 1440 wide. Flavour tabs centred (left 50% translateX −50%), flex gap 88n, Poppins 500 21n, 6n vertical padding, text Berry/Kiwi/Banana/Strawberry; at 1440 wide left edges at 440/583/713/884px. Underline: 2px white bar, 2px radius, 2n below tab row, width = active tab's width, translateX = its offsetLeft, transition 0.6s cubic-bezier(.65,0,.35,1) on transform and width; active tab gets aria-current true; underline starts moving the instant a change begins. Account links pushed right with margin-left auto, flex gap 22n, Poppins 500 21n: "Cart", "|" separator at 0.9 opacity, "Register".

Bottom controls (fixed): SHOP NOW link centred (left 50% translateX −50%), 36n from bottom, Poppins 600 21n, letter-spacing 0.2em, 10n×16n padding, ≈181×51px at y813 at 1440×900. Arrows: prev 36n from left, next 36n from right, both 30n from bottom, 52n square buttons, 28n square SVG icons (28×28 viewBox, white stroke 2, round caps/joins): prev path "M24 14H4 M12 6l−8 8 8 8" aria-label "Previous flavour"; next path "M4 14h20 M16 6l8 8−8 8" aria-label "Next flavour".

Flavour change (only one slide visible at rest, z-index 2; others hidden). Changing from A to B in direction dir (+1 next, −1 prev): B becomes visible under A at z-index 1, A stays on top at z-index 2. A runs 970ms; at fraction t (0–1) coverage c=cover(t) comes from a measured lookup table with smoothstep (3k²−2k³) interpolation between points — t: 0,.031,.134,.206,.278,.34,.412,.485,.546,.583,.62,.69,.79,.85,.93,1 → c: 0,.006,.012,.023,.047,.07,.105,.158,.246,.55,.825,.9,.94,.956,.975,1 (slow start, rush through the middle, long soft settle). Covering A: forward, clip-path inset(0 c×100% 0 0) sweeping A's right edge toward the left; backward, inset(0 0 0 c×100%). A's five layers translate x by −dir×c×0.14×frameWidth. B's layers start pushed toward the incoming side and settle to 0: offset = dir×(1−k)×factor×frameWidth, k = easeOutQuad((t−0.5)/0.42) clamped 0–1 (t keeps counting past 1 until k reaches 1, so B starts moving halfway through the sweep and lands ~0.9s after the click); factors word 0.40, shadow 0.30, bottle 0.15, fruit 0.55, corner 0.75 (fruit travels farthest). On finish, B becomes current, all clips/transforms clear, others hide; clicks during a transition are ignored. Next from Strawberry wraps to Berry still playing forward; previous from Berry goes to Strawberry. Clicking a tab goes forward if the target is right of current, backward if left.

Opening sequence: once document.fonts.ready resolves, relayout the word/slide layers, then animate — Berry word/shadow/bottle/fruit/corner layers translateX from +0.40/+0.30/+0.15/+0.55/+0.75 × frame width to 0, delay 0, duration 900ms, cubic-bezier(.22,.8,.3,1); Logo opacity 0→1 + translate 0 14px→0, delay 250ms, duration 1000ms, same easing; Tabs same rise delay 330ms; Cart/Register same rise delay 410ms; Previous arrow delay 490ms; SHOP NOW delay 570ms; Next arrow delay 650ms. Use the separate CSS \`translate\` property for the UI rise (not transform) so tabs/SHOP NOW centring transforms stay untouched. Add a 3s failsafe that finishes any pending reveal and removes the hidden state.

Controls: autoplay every 2600ms advances forward if the page is visible and no interaction in the last 6s; tabs jump to that flavour; arrows go prev/next; ArrowLeft/ArrowRight keys mirror the arrows; pointerdown on the stage records x/y, pointerup anywhere checks horizontal distance >45px and greater than vertical — swipe left goes forward, swipe right goes back; every user action pauses autoplay for 6s.

Mobile (≤820px wide or portrait): scene scale u = min(width/640, (height−200)/620), frame nudged 8px down, showing the central bottle/inner-fruit/word while the two blurred corner pieces fall outside view. Word fits 92% of visible frame width (visible width = min(1440, viewportWidth/u)×0.92) with the same long-word tracking rule, centred on the same cap line, behind the bottle. --n becomes 1px; header 20px from sides, 16px from top, 40px tall; logo 34px; Cart/Register 15px with 10px gap; tabs move to a second row, top 52px, centred, 22px gap, 15px text; SHOP NOW 15px, 22px from bottom; arrows 48px buttons with 24px icons, 12px from bottom, 8px from sides. Short landscape phones (e.g. 844×390) keep the desktop layout with --n bottoming out at 0.5px. Nothing scrolls sideways at any size.

Reduced motion (prefers-reduced-motion: reduce): fruit pieces stop bobbing, hold base rotation; flavour changes swap instantly with no wipe/parallax; the underline jumps; no opening sequence (everything visible at once); autoplay still advances.`
  },
  {
    folder: 'butterly',
    title: 'Butterly — Cookie Tin',
    description: 'A spinning 3D embossed cobalt butter-cookie tin glides through a four-section scroll story, turning like a turntable the whole way.',
    type: 'Page',
    prompt: `Build a single-file landing page (one index.html with inline CSS and JS, plus an assets folder) for a fictional butter-cookie brand called Butterly. It is a four-section scroll story on a saturated cobalt-blue stage. One real 3D object — an embossed cobalt butter-cookie tin with its lid floating open and a pile of golden cookies inside — is rendered with three.js in a fixed full-screen transparent canvas. It turns continuously like a turntable and glides between four poses as the page scrolls, so the same tin is the hero of every section.

Assets (local files): assets/butterly-tin.glb (GLB tin model — embossed cobalt tin, lid open, cookies piled inside), assets/cookies.webp (2x2 sprite sheet of 4 cookies, 1024x1024: top-left=swirl piped cookie, top-right=sugared pretzel, bottom-left=round flat ridged cookie with centre dot, bottom-right=second pretzel with crumbs — background-size 200% 200%, background-position 0 0 / 100% 0 / 0 100% / 100% 100% respectively, no-repeat), assets/fonts/SourGummy-900.woff2, assets/fonts/KaushanScript-400.woff2, assets/fonts/DMSans-var.woff2.

Fonts (self-hosted): Sour Gummy 900 (.disp class, letter-spacing -0.01em, font-display block) for headlines/pills/buttons/price/ribbon text; Kaushan Script 400 (font-display block) for the wordmark logo and the label painted on the 3D tin; DM Sans variable 400-700 (font-display swap) for body/UI. Preload Sour Gummy and the GLB.

Colour tokens: --stage #1F5FE0 (main cobalt), --glow #4C86F5 (centre glow, applied as rgba(86,145,250,.95)→rgba(76,134,245,.55)→transparent), --deep #0B2E8A (html background), side vignette #123FA6 (left/right edges 0-24% and 76-100% width), --cream #F4EFE4 (ribbon/wave bands), --ink #071A4D (dark pills/buttons/stepper discs), --mark #1A4FD6 (ribbon marquee text), label blue #1A3FA8 (wordmark on tin), text #FFFFFF (headlines/copy, paragraphs 94% opacity).

Scaling: --u = min(100vw/1440, 100vh/900) desktop; below 820px wide or aspect ratio below 4/5, --u = min(100vw/390, 100vh/844). Every size is in u. Each section is 100vh, min-height 620px desktop / 560px small screens. Hero and last section overflow hidden; middle two sections overflow visible (so ribbon/wave can cross edges). No section sets z-index — children share root stacking: backgrounds (auto), ring (5), ribbon/wave (4), 3D canvas (fixed, 6), text/UI (7), nav (8), drag handle (9).

Section backgrounds, vertically seamless, three stacked layers each: (1) radial glow going rgba(86,145,250,.95) at 0%, rgba(76,134,245,.55) at 30%, transparent at 70% — Hero 48%x60% centred 50% 46%; Section2 44%x62% centred 70% 58%; Section3 44%x60% centred 28% 48%; Section4 44%x62% centred 70% 55%; (2) horizontal side vignette #123FA6 at 0%, transparent 24%-76%, #123FA6 at 100%; (3) flat #1F5FE0 base so top/bottom edges always match and sections join seamlessly.

Hero DOM (starts with class stagefade: opacity 0, blur 24px): a fixed full-viewport canvas#gl (z 6, pointer-events none, transparent). Nav (absolute, top 40u, height 50u, side padding 56u, flex space-between, z8): logo "Butterly" in Kaushan Script 50u white with an SVG swash underneath (viewBox 200x14, path M2 11 C60 3 120 2 198 6 C140 5 70 7 6 13 Z, white, preserveAspectRatio none, 96% width, 14u tall); centred two pills 50u tall (Products white-bg/ink-text, Collection ink-bg/white-text, Sour Gummy 19u); right side a white SHOP pill (DM Sans 700 16u) plus a 50u ink cart circle with white bag icon and a badge "3" (24u circle, #0A0F2C fill, 2px stage-colour border, white DM Sans 700 12u, offset -8u top/right).

Vertical headline (h1, Sour Gummy 76u, line-height .9, white, nowrap, two lines "Not just" / "butter cookies."): positioned left 40u, bottom 28vh, transform-origin left bottom, rotate(-90deg) then translateY(100%) so it reads bottom-to-top.

Four floating cookies (z7, drop-shadow 0 16u 18u rgba(4,20,80,.35), each a div with the sprite background at the matching 2x2 cell): c1 swirl at left 22.5% top 15.5% 165u rotate(-8deg); c2 pretzel at left 69.2% top 23% 170u rotate(14deg); c3 ridged at left 73.6% top 43.5% 150u rotate(-6deg) scaleY(.92); c4 pretzel-with-crumbs at left 22% top 61.5% 165u rotate(-24deg).

Orbit ring: SVG ellipse (viewBox 900x130, rx447 ry62), stroke rgba(255,255,255,.55) 1.6px non-scaling-stroke, no fill, in a 900ux130u box centred at left 50% top 70.5%, z5. Drag handle: 34u ink circle centred left 50% top 76%, z9, cursor grab, holding two small white triangle-pointer paths (M7.5 5.5 3 10l4.5 4.5zM12.5 5.5 17 10l-4.5 4.5z in 20x20 viewBox, 56% size).

Thumbnails (left 48u, top 78%, gap 12u, two 80u squares, radius 16u, bg #E9E2D2, 3u border, active = white border): thumbnail 1 is a PNG rendered once from the live 3D model at load time via an off-screen 160px renderer with background #EDE6D6, camera at (0,1.1,4.2) looking at origin, tin rotated (0.1,-1.5,0) and scaled to 1.55 units tall; thumbnail 2 shows the swirl-cookie sprite cell at background-size 420% position 3% 4% over #F0C98A.

Review text (left 48u, top 88%, width 390u, DM Sans 16u, line-height 1.35): "The perfect balance of buttery crisp and melt-in-your-mouth. These are next level!" Price "$18.99" Sour Gummy 92u line-height 1, centred left 49.5% top 85.5%. Quantity stepper centred left 49.8% top 94.2%: three 46u ink circles gap 6u reading "−" "2" "+" white DM Sans 700 20u, clamped 1-9.

Arrows (right 100u, top 75.5%, laid out side-by-side in a row with 12u gap so they never collide with the size chips below — NOT stacked vertically): two 66u circles, left one outlined (2u border rgba(255,255,255,.85), white stroke arrow), right one filled white with ink stroke arrow (stroke 2.2, round caps, 40% size); each arrow nudges the tin's turntable by a quarter turn.

Size chips (right 52u, top 84%, gap 8u, single-select): three pills 44u tall, 18u padding, DM Sans 700 16u, 1.5u border rgba(255,255,255,.85), .35s background/color/border-color transitions — "150g" white bg/ink text, "300g" active ink bg/white text, "500g" outline only.

CTA "Taste It": Sour Gummy 26u, ink pill 64u tall 34u padding, right 80u top 93% translateY(-50%), white text, scale 1.04 on hover.

Section 2: a ribbon (absolute, top -30u, full width, height 260u, z4) — SVG viewBox 1440x260 preserveAspectRatio none, band path M-260 70 C 120 30, 380 210, 760 190 S 1300 40, 1700 70 stroked #F4EFE4 width 150 no fill, with a textPath (dy 29) holding "share anywhere with Butterly — " repeated 5 times, Sour Gummy 900 82px, fill #1A4FD6, animated endlessly: after fonts load, phrase length = textLength/5, every frame startOffset -= 70px/s * dt wrapped by that length. Copy block (left 56u, top 54% translateY(-50%), width 520u, z7): h2 "Discover the / crunch in / every bite." Sour Gummy 78u line-height .95; paragraph DM Sans 19u line-height 1.42 max-width 430u white 94% opacity: "Golden, buttery and slow baked in small batches. Butterly cookies bring a little more joy to your day. Share them, gift them, or keep them all to yourself."; button "Discover" ink pill 58u tall 32u padding Sour Gummy 22u, scale 1.04 hover over .5s cubic-bezier(.22,1,.36,1).

Section 3: copy block left 56.5% top 47% width 600u — h2 "A crumb that / feels different"; paragraph "Real butter, a pinch of sea salt and nothing artificial. Every ring, swirl and pretzel is piped by hand, then baked until the edges turn golden."; button "Find a Store". A wave (absolute, bottom -150u, full width, height 300u, z4, straddling the section3/4 boundary) — SVG viewBox 1440x300 preserveAspectRatio none, path M-80 150 C 140 60, 330 40, 560 110 S 980 250, 1180 170 S 1420 40, 1540 80 stroked #F4EFE4 width 130 round caps no fill.

Section 4: copy block left 56u top 55% width 520u — h2 "Designed to / be seen. Not / just eaten."; paragraph "An embossed cobalt tin with gold trim that keeps every cookie crisp, then stays on the shelf long after the last crumb is gone."; button "Explore tin" linking back to the hero.

Section text reveals: h2/paragraph/button start opacity 0, translateY 26u, blur 8px; on IntersectionObserver (45% visible, once) transition to normal over 1s cubic-bezier(.22,1,.36,1) with delays 0/.12s/.24s.

Smooth scroll: Lenis 1.1.13 (jsDelivr UMD), duration 1.15, easing min(1, 1.001-2^(-10t)), smoothWheel true, call lenis.raf(now) inside your own rAF loop (this version ignores autoRaf). All in-page anchor links scroll via lenis.scrollTo over 1.6s.

The 3D tin (three.js 0.160.0 via jsDelivr import map — "three": three.module.js, "three/addons/": examples/jsm/ — with GLTFLoader, MeshoptDecoder, DecalGeometry, RoomEnvironment): WebGLRenderer antialias+alpha+powerPreference high-performance, pixel ratio min(devicePixelRatio,2), SRGB output colour space, ACES Filmic tone mapping, exposure 1.15. Environment from PMREMGenerator.fromScene(new RoomEnvironment(), 0.04). Key DirectionalLight #ffffff intensity 1.2 from (2,3,4); rim DirectionalLight #9EC0FF intensity 0.9 from (-3,1.5,-2). PerspectiveCamera fov 28 at (0,0,10). Load the GLB with GLTFLoader+MeshoptDecoder, centre on bounding-box centre, record height as modelH, set envMapIntensity 1.25 on materials. Hierarchy: a "place" group (screen position/scale/roll/pitch) containing a "spin" group (turntable rotation.y) containing the model; on load spin.rotation.y = -1.5 so the label faces the viewer.

Clean wordmark label on the tin (decal over any garbled baked-in label): wait for the Kaushan Script font, then ray-cast/place in the mesh's local space — label centre (0.8797,0.6389,0.1653), outward normal (0.975,0.12,0.16) normalised, band-up (-0.19,0.98,0) normalised; build an orthonormal basis (z=normal, x=up×z, y=z×x); create a DecalGeometry on the mesh at the world-space centre oriented by that basis, sized (1.0,0.42,0.24)×the mesh's world scale; keep only triangles whose summed vertex normals dot the projector z by more than 0.9; replace every decal normal with normalize(z + x*lateral*1.6) (lateral = vertex offset from centre along x) to flatten the old relief lettering. Texture: 1024x400 canvas, vertical gradient #F3EDE0→#E9E1D0, "Butterly" in Kaushan Script 170px #1A3FA8 centred at (512,186) rotated -0.06rad, plus a filled bezier swash underneath from (250,300) via (420,262)/(640,256) to (800,262) back via (640,266)/(430,276) to (262,316); feather alpha linearly over 50px left/right edges and 34px top/bottom. Material: MeshStandardMaterial transparent, roughness .42, metalness 0, envMapIntensity 1.1, polygonOffsetFactor -4, depthWrite off, added as a child of the spin group. If raycasting onto the actual GLB topology proves fragile, it's fine to fall back to a simple flat plane mesh with the same canvas texture positioned/oriented by eye at roughly the same local-space spot — visual correctness (a clean readable "Butterly" wordmark on the lid/side, looking intentional) matters more than a technically perfect decal projection.

Screen-space poses (x,y = tin centre as viewport fraction, h = tin height as viewport-height fraction, roll/pitch in degrees) — Hero: desktop x.50 y.47 h.50 roll7 pitch16, small x.60 y.33 h.27; Section2: desktop x.73 y.60 h.74 roll12 pitch10, small x.55 y.74 h.34; Section3: desktop x.27 y.50 h.56 roll-5 pitch-4, small x.45 y.72 h.31; Section4: desktop x.70 y.55 h.66 roll20 pitch-14, small x.55 y.75 h.34 (small screens share desktop roll/pitch). Positive pitch tips the top toward camera (cookies visible); negative pitch shows the underside.

Scroll mapping every frame: read scroll y (from Lenis or scrollY) and each section's offsetTop; find segment i where y is between top[i] and top[i+1] (capped at last segment); u = (y-top[i])/(top[i+1]-top[i]) clamped 0..1; k = easeInOutCubic(clamp((u-.04)/.68, 0, 1)) so the tin finishes moving in the first ~70% of each scroll step; lerp every pose value between anchor i and i+1 by k; past the last section's top, subtract (y-top[last])/innerHeight from y so the tin scrolls away with the page; damp the displayed pose toward the target with factor 1-exp(-dt*7.5); convert to world space via visible height vh = 2*tan(fov/2)*10, vw = vh*aspect, place.position = ((x-.5)*vw, -(y-.5)*vh, 0), place.scale = h*vh/modelH, place.rotation = (pitch,0,roll) in radians. Everything is scrubbed so scrolling up reverses it all.

Turntable: target angular speed 2π/4 rad/s (one turn per 4s), eased toward with factor 1-exp(-dt*2.2); arrow buttons add a ±π/2 nudge applied with factor 1-exp(-dt*6); dragging the handle uses pointer capture, rotation.y += dx*0.012, and sets speed to dx*0.012*60 so it coasts then settles back to auto-spin; dt capped at 0.05s.

Opening animation (once on load after the GLB is ready, failsafe start after 6s if not ready): 0→0.48s hero opacity 0→1 + blur 24px→0 ease-out (Web Animations API, then the stagefade class is removed); 0.30→1.05s the 3D tin rises from 0.95 viewport-heights below its hero pose up to the pose, easeOutCubic, already spinning; 0.35→0.80s nav/headline/thumbnails/review/arrows/chips/CTA/ring/handle fade in (.45s ease-out); 0.70→1.25s the four cookies fade in (.4s) and scale from .6→1 (.55s cubic-bezier(.34,1.56,.64,1), soft overshoot pop); 1.15→1.65s price slides up 40u and fades in (.5s cubic-bezier(.22,1,.36,1)); 1.25→1.75s stepper does the same, 0.1s later.

UI state rules: stepper -/+ clamps quantity 1-9; size chips single-select (active = ink); thumbnails single-select (active = white border); CTA and section buttons scale 1.04 on hover.

Small-screen layout (below 820px wide or portrait aspect below 4/5, units in u of the 390x844 frame): nav top 18u height 36u side padding 16u, logo 24u, pills 30u tall 10u padding 11.5u text 5u gap, SHOP 30u tall 10u padding 10.5u text, cart 30u with 17u badge 9u text offset -5u; headline left 14u bottom 38vh 50u; cookies c1 left38% top12.5% 80u, c2 left79% top15% 76u, c3 left80% top41% 66u, c4 left31% top44% 76u; ring at left62% top50.5% 250ux56u, handle at left62% top54% 28u; price at left60% top60.5% 50u, stepper at left60% top67% with 34u discs 15u text; thumbnails at left16u top74% 50u squares 11u radius 8u gap, review at left16u top82.5% 175u wide 12u text; arrows at right16u top74% 44u, chips at right16u top82% 30u tall 10u padding 11.5u text, CTA at right16u top91.5% 46u tall 24u padding 18u text; ribbon top-8u height80u text 96px viewBox units, wave bottom-50u height100u; section copy full width between 22u insets with no vertical centring, top 110u/120u/140u for sections 2/3/4, h2 44u, paragraph 14.5u, button 46u tall 17u text.

Reduced motion (prefers-reduced-motion: reduce): no Lenis; no intro — all UI/text visible immediately with no transforms/filters/transitions; the tin does not spin and does not rise but still moves to each section's pose as you scroll; the ribbon marquee is still.

Acceptance: the tin renders crisp at desktop, 768x1024 and 390x844 with a clean readable "Butterly" label and no streaky reflections; load order is stage blur-in → tin rising while spinning → UI → cookie pop → price last; scrolling glides the tin hero→large right→left→tilted right and fully reverses on scroll up; the tin never covers section text; the ribbon text flows continuously; the wave sits across the section3/4 boundary; dragging the handle spins the tin and the arrows give quarter turns; no visible seams between sections and nothing overlaps or leaves the viewport at any of the three sizes (in particular, keep the hero's arrow buttons and size chips from colliding — lay the arrows out horizontally, not stacked, so they clear the chip row beneath them); 60fps on a normal laptop with the tab in front.`
  },
  {
    folder: 'embers-foundry',
    title: 'Embers Foundry — Gate & Courtyard',
    description: 'Two-state cinematic landing: a hero gate with a giant word behind rock mounds, then a wheel-tick camera arc (scrubbed from a frame cache) into a three-quarter view with title and cards.',
    type: 'Page',
    prompt: `Build a single-file, two-state landing page called "Embers Foundry". It is a dark, cinematic, full-viewport page with no document scroll. The first state is a hero: a straight-on view of an iron gate in a stone courtyard, with a giant word "Embers" behind two charcoal rock mounds. The second state ("section 2") shows the same courtyard from a three-quarter angle, with a title, a paragraph and three image cards. One wheel tick, swipe or key press switches between the states. Between them, a pre-rendered camera-move video is scrubbed from a frame cache while the text animates with masks. Every timing below was measured frame by frame from the reference reel. Copy the numbers exactly.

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
];
