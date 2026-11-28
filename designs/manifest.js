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
    prompt: `Build a single-page fashion lookbook "wardrobe" scene called Solène, built in Next.js (App Router, TypeScript, client components) but reasoned about as plain CSS + a data file, so it can be lifted into any stack.

Requirements:
- A full-length photo of one model stands centred in front of a giant two-line serif headline ("One wardrobe. / Five moods.") that sits behind her, a soft radial light pooling at her feet.
- Five "looks" (outfit sets), each with a name, a one-line description, a background "tone" colour, a full-length model photo, and 3 pieces (title, price in cents, optional compare-at price, product image, and the [x%, y%] spot on the model's photo where that piece is worn).
- Every look's outfit card (showing its 3 product thumbnails stacked collage-style, plus its name) sits twice on a shallow 3D-leaning oval/ellipse drawn faintly on the floor behind and in front of the model; a continuous requestAnimationFrame loop computes each card's x/y offset, scale and opacity from its angle on the oval (nearer cards bigger/more opaque, in front of the model past a threshold angle and behind her otherwise) and writes them as CSS custom properties, so the oval keeps slowly turning on its own, pausing under the pointer.
- The page opens with the cards gathered small over the headline while a percentage counter runs up from 0 to 100 (driven by IntersectionObserver so it only starts once the section scrolls into view); when it finishes the cards animate outward to fill the full oval.
- Clicking any card turns the oval (the short way round, via an eased angular animation) until that card reaches the front, then its three product images animate ("fly") from the card's position to each piece's worn spot on the model with a scale/rotate arc (CSS keyframes driven by per-piece custom properties for the start, control and end points), while the model's photo crossfades to the new look and the whole page's background tone transitions to the new look's colour; the card dims briefly while "giving" its pieces.
- A bottom-left info panel (keyed to the current look so its lines animate in fresh each change) shows "NN / 05 · season" count, the look's name as a large italic serif heading, its one-line description, total price and piece count, an "Add to bag" pill button, and a "Next" button that advances to the next look the short way round the oval.
- A top-right "Now wearing" card lists the 3 pieces of the current look with their prices (hidden on mobile).
- A fixed/global toast notification appears bottom-of-screen-ish after Add to bag, naming the look and a "View bag (count)" link, auto-dismissing after a few seconds; bag state is shared app-wide via React context.
- Keyboard ArrowLeft/ArrowRight and touch horizontal swipe also step to the previous/next look (vertical touch scroll still works).
- Mobile layout (≤820px): the giant headline hides, the model shrinks and moves down, the info panel becomes a bottom gradient-scrim overlay with the pieces list hidden, the "Now wearing" card hides entirely, and the oval itself is smaller and tilted the other way.
- Respect prefers-reduced-motion by killing the idle oval spin and only keep instant, non-animated look switches.
- All product/model photography is hosted externally as fixed image URLs (no local re-hosting required); treat each look exactly like a small Shopify product block (handle, title, price, variants with size/availability) so the whole data file could be swapped for a real storefront's product feed with minimal changes.`
  },
  {
    folder: 'solene-runway',
    title: 'Solène — Runway',
    description: 'A fashion runway lookbook: five looks stand one behind another in depth, and the front one steps out as the next steps forward.',
    type: 'Page',
    prompt: `Build a single-page fashion runway lookbook called Solène, in Next.js (App Router, TypeScript, client components) but reasoned about as plain CSS + a data file, so it can be lifted into any stack (e.g. a Shopify section).

Requirements:
- Five "looks", each with a name, a one-line description, a background "tone" colour, a full-length cut-out model photo, and 3 pieces (title, price in cents, optional compare-at price, product image, and the [x%, y%] spot on the model's photo where that piece is worn, plus sizes/variants with availability).
- The looks stand one behind another on a runway, going out of focus and shrinking with distance: the front look is sharp, full opacity and life-size; each one further back is smaller, more blurred and slightly more transparent, laid out along a fixed line of "stops" (front, three waiting behind, one hidden further back, and one hidden position just past the camera in front).
- Dragging sideways (pointer events, mouse or touch) follows the hand in real time, moving every figure by a fraction of a stop, then on release snaps to the nearest look; pressing left/right arrow keys, clicking the previous/next buttons, or clicking a tick (one per look) or a waiting look itself all advance or retreat exactly one or more stops, one step at a time, animated with a short delay between each if moving more than one.
- Stepping forward moves the whole line by one stop: the front look walks out past the camera's hidden position in front and simultaneously the look that was waiting one-back becomes the new front, while the ones further back each move one stop closer and the look that just walked out reappears unseen at the very back of the queue — so a look only ever changes ends of the line while it is offscreen, and the line of *positions* always walks the same direction, never jumping backward through the queue; stepping backward is the exact same motion in reverse.
- The whole page's background colour transitions smoothly to the current look's tone colour, and a giant italic serif numeral (the current look's position, e.g. "01") sits as a huge, low-opacity watermark rolling vertically behind the models, keyed to the current look index.
- White circular dots are pinned at each piece's [x%, y%] spot on the current front model's photo; hovering (or focusing) a dot and hovering the matching piece card in the side list both light up together (shared "hot" state), the dot shows a small tag with the piece's name and price, and the piece card gets a highlighted background and nudges sideways.
- A bottom-left panel (re-animating in on every look change) shows "Look NN / 05", the look's name as a huge italic serif heading, its one-line description, and an "Add the look" pill button with the total price that adds every piece in the look to a shared bag.
- A right-hand list of piece cards (thumbnail, number, title, price with optional struck-through compare-at price, a size/variant select when there is more than one size, and a round "+" button) lets each piece be added to the bag individually.
- A shared bag (React context) tracks a running item count shown in the top bar, and every add (whole look or single piece) shows a brief toast naming what was added with a "View bag (count)" link, auto-dismissing after a few seconds.
- On load the five looks animate in from the back one after another (staggered transition delays), and once settled further transitions on the front look and stepping are not staggered; a page intro (brand bar, season label, two-line giant italic headline, hint text) fades and rises into place.
- Mobile layout (≤820px wide): the giant headline and the "drag to walk" hint hide, the model stands higher in the frame, the look name becomes smaller and sits above the pieces list, and the pieces list switches from a vertical stack to a horizontal swipeable row (scroll-snap) below the look info.
- Respect prefers-reduced-motion by collapsing all transition/animation durations to effectively instant and disabling decorative-only animations.
- All model/product photography is hosted externally as fixed image URLs (no local re-hosting required); shape the data file exactly like Shopify product blocks (handle, title, price, compare-at, image, variants with size + availability) so it could be swapped for a real storefront's product feed with minimal changes.`
  },
];
