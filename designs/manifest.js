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
  }
];
