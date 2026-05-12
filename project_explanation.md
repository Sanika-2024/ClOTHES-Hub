# 📖 WebTech Learning Hub — Full Project Explanation

---

## 🗂️ Project Structure

```
c:\webtech\
├── index.html              ← Home / Landing page
├── css/
│   └── style.css           ← All global styles
├── js/
│   └── main.js             ← All JavaScript logic
├── units/
│   ├── unit1.html          ← HTML Basics
│   ├── unit2.html          ← HTML Tags (Tables, Lists, Forms, iFrames)
│   ├── unit3.html          ← CSS
│   ├── unit4.html          ← XML
│   ├── unit5.html          ← XSLT
│   └── unit6.html          ← XPath
└── lab/
    ├── text-formatting.html
    ├── lists.html
    ├── images.html
    ├── frames.html
    ├── resume.html
    └── employee-form.html
```

---

## 🔖 PART 1 — Every HTML Tag Used & Its Theory

### 1. Document Structure Tags

| Tag | What it does |
|-----|-------------|
| `<!DOCTYPE html>` | Tells browser: "This is HTML5". Not really a tag — it's a declaration. Must be first line. |
| `<html lang="en">` | Root element. Wraps the entire page. `lang="en"` helps screen readers & SEO. |
| `<head>` | Contains invisible metadata — title, CSS links, font links. NOT shown on page. |
| `<body>` | All visible content goes here. |
| `<title>` | Text shown in browser tab. Important for SEO. |

**Example from your code:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>WebTech Learning Hub</title>
</head>
<body>
  <!-- page content -->
</body>
</html>
```

---

### 2. `<meta>` Tags — Metadata

| Tag | Purpose |
|-----|---------|
| `<meta charset="UTF-8" />` | Supports all characters (Hindi, emoji, etc.) |
| `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` | Makes page mobile-responsive |
| `<meta name="description" content="..." />` | SEO description shown in Google results |

> **Self-closing:** `<meta />` has no content, so it closes itself with `/>`

---

### 3. `<link>` Tag — External Resources

```html
<link rel="stylesheet" href="css/style.css" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link href="https://fonts.googleapis.com/css2?family=Inter..." rel="stylesheet" />
```

| Attribute | Meaning |
|-----------|---------|
| `rel="stylesheet"` | Tells browser this is a CSS file |
| `href="..."` | Path to the file |
| `rel="preconnect"` | Pre-connects to Google servers to load fonts faster |

---

### 4. Heading Tags `<h1>` to `<h6>`

```html
<h1>Biggest Heading</h1>
<h2>Second Level</h2>
<h3>Third Level</h3>
<h4>Fourth Level</h4>
<h5>Fifth Level</h5>
<h6>Smallest Heading</h6>
```

- **Only ONE `<h1>` per page** (for SEO)
- Don't skip levels (h1 → h3 is wrong)
- Used in **unit1.html** to demonstrate heading hierarchy

---

### 5. `<p>` — Paragraph

```html
<p>This is a paragraph of text.</p>
```
- Block element — starts on new line
- Adds automatic spacing above/below

---

### 6. `<a>` — Anchor / Hyperlink

```html
<!-- Internal link -->
<a href="index.html">Home</a>

<!-- External link — opens new tab -->
<a href="https://example.com" target="_blank">Visit Site</a>

<!-- Jump to section on same page -->
<a href="#units">Go to Units</a>

<!-- Email link -->
<a href="mailto:hello@example.com">Email Me</a>
```

| Attribute | Meaning |
|-----------|---------|
| `href` | Destination URL or path |
| `target="_blank"` | Open in new tab |
| `class="active"` | Marks current page link in navbar |
| `class="btn btn-primary"` | Styled as button |

---

### 7. `<nav>` — Navigation Bar (Semantic)

```html
<nav class="navbar" id="navbar">
  <div class="nav-container">
    <a href="index.html" class="nav-logo">...</a>
    <ul class="nav-links">
      <li><a href="index.html">Home</a></li>
      <li class="dropdown">
        <a href="#">Units ▾</a>
        <ul class="dropdown-menu">...</ul>
      </li>
    </ul>
    <button class="hamburger" id="hamburger">...</button>
  </div>
</nav>
```

**Key points:**
- `<nav>` = semantic tag (tells browser "this is navigation")
- `<ul>` inside nav = menu items list
- `.dropdown` class + CSS `:hover` = shows dropdown menu
- `<button class="hamburger">` = mobile menu toggle (3 `<span>` lines)

---

### 8. List Tags

#### Unordered List `<ul>`
```html
<ul>
  <li>HTML</li>
  <li>CSS</li>
</ul>
```
Displays with bullets. `list-style: disc | circle | square | none`

#### Ordered List `<ol>`
```html
<ol type="1">   <!-- 1,2,3... -->
<ol type="A">   <!-- A,B,C... -->
<ol type="I">   <!-- I,II,III... (Roman) -->
  <li>Item</li>
</ol>
```

#### Definition List `<dl>`
```html
<dl>
  <dt>HTML</dt>   <!-- Term -->
  <dd>HyperText Markup Language</dd>  <!-- Definition -->
</dl>
```

#### Nested List
```html
<ul>
  <li>Frontend
    <ul>
      <li>HTML</li>
      <li>CSS</li>
    </ul>
  </li>
</ul>
```

---

### 9. Table Tags

```html
<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Marks</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Alice</td>
      <td>92</td>
    </tr>
  </tbody>
</table>
```

| Tag | Meaning |
|-----|---------|
| `<table>` | Starts the table |
| `<thead>` | Header section |
| `<tbody>` | Body rows |
| `<tr>` | Table Row |
| `<th>` | Header cell (bold, centered) |
| `<td>` | Data cell |
| `colspan="2"` | Cell spans 2 columns |
| `rowspan="2"` | Cell spans 2 rows |

---

### 10. Form Tags

```html
<form id="empForm" onsubmit="handleSubmit(event)" novalidate>
  <input type="text" name="firstName" placeholder="John" required />
  <input type="email" name="email" />
  <input type="password" />
  <input type="number" min="0" />
  <input type="date" />
  <input type="tel" />
  <input type="radio" name="gender" value="male" />
  <input type="checkbox" name="agree" />
  <textarea name="bio"></textarea>
  <select name="department">
    <option value="">-- Select --</option>
    <option>IT</option>
  </select>
  <button type="submit">Submit</button>
  <button type="reset">Reset</button>
</form>
```

| Attribute | Meaning |
|-----------|---------|
| `action="/url"` | Where form data is sent |
| `method="post"` | HTTP method |
| `novalidate` | Disable browser default validation |
| `onsubmit="fn(event)"` | Call JS function on submit |
| `required` | Field must be filled |
| `placeholder="..."` | Hint text inside input |
| `name="..."` | Key used when form is submitted |
| `id="..."` | Used by `<label for="...">` and JS |

---

### 11. `<label>` Tag

```html
<label for="firstName">First Name</label>
<input type="text" id="firstName" />
```
- `for` attribute links label to input via matching `id`
- Clicking label focuses the input

---

### 12. `<img>` — Image

```html
<img
  src="https://picsum.photos/seed/resume/150/150"
  alt="Profile Photo"
  style="width:100%;border-radius:10px"
/>
```

| Attribute | Meaning |
|-----------|---------|
| `src` | Image path or URL |
| `alt` | Accessibility text (shown if image fails) |
| `width` / `height` | Size in pixels |
| `loading="lazy"` | Load only when near viewport |

> **Self-closing tag** — no `</img>`

---

### 13. `<iframe>` — Embedded Frame

```html
<iframe
  src="https://www.openstreetmap.org/export/embed.html"
  width="100%"
  height="300"
  title="OpenStreetMap"
  loading="lazy"
  sandbox="allow-scripts"
></iframe>
```

| Attribute | Meaning |
|-----------|---------|
| `src` | URL to embed |
| `width` / `height` | Size |
| `title` | Accessibility label |
| `loading="lazy"` | Load when scrolled to |
| `allowfullscreen` | For YouTube full-screen |
| `sandbox` | Security restrictions |
| `allow="autoplay..."` | Permissions for YouTube |

> **Old `<frameset>`** is obsolete in HTML5 — NOT used

---

### 14. Text Formatting Tags

| Tag | Output | Meaning |
|-----|--------|---------|
| `<b>` | **Bold** | Visual bold only |
| `<strong>` | **Bold** | Semantic importance |
| `<i>` | *Italic* | Visual italic |
| `<em>` | *Italic* | Semantic emphasis |
| `<u>` | Underline | Underlined text |
| `<s>` | ~~Strike~~ | Strikethrough |
| `<mark>` | Highlight | Yellow background by default |
| `<sub>` | H₂O | Subscript |
| `<sup>` | E=mc² | Superscript |
| `<small>` | tiny text | Smaller text |
| `<big>` | big text | Larger text |
| `<code>` | `monospace` | Inline code |
| `<abbr title="...">` | HTML (tooltip) | Abbreviation with tooltip |
| `<blockquote>` | Quoted text | Long quotation |
| `<br />` | Line break | New line (self-closing) |
| `<hr />` | Horizontal rule | Divider line |
| `<pre>` | Pre-formatted | Preserves spaces & newlines |
| `<span>` | Inline wrapper | For CSS styling inline text |

---

### 15. `<div>` — Generic Block Container

```html
<div class="hero-content">
  <!-- groups elements for layout/styling -->
</div>
```
- No semantic meaning — just a container
- Used heavily for CSS layout (flex/grid)

---

### 16. `<section>` — Semantic Section

```html
<section class="hero" id="hero">...</section>
<section class="units-section" id="units">...</section>
```
- Semantic — means "a section of content"
- Used with `id` for anchor links (`href="#units"`)

---

### 17. `<footer>` — Page Footer

```html
<footer class="footer">
  <div class="container">
    <div class="footer-bottom">
      <p>© 2026 WebTech Hub</p>
    </div>
  </div>
</footer>
```

---

### 18. `<button>` Tag

```html
<button type="submit" class="btn btn-primary">Submit</button>
<button type="reset" class="btn btn-ghost">Reset</button>
<button class="hamburger" id="hamburger" aria-label="Toggle menu">
  <span></span><span></span><span></span>
</button>
```

| type | Behavior |
|------|---------|
| `submit` | Submits the form |
| `reset` | Clears all form fields |
| `button` | No default action |

`aria-label` = accessibility label for screen readers

---

### 19. `<script>` Tag

```html
<!-- External JS -->
<script src="js/main.js"></script>

<!-- Inline JS -->
<script>
  function handleSubmit(e) { ... }
</script>
```
- Always placed **before `</body>`** so HTML loads first

---

### 20. `<!-- Comments -->`

```html
<!-- This is a comment — not visible in browser -->
<!-- Navbar -->
<nav>...</nav>
```
Used to label sections and leave notes for developers.

---

### 21. HTML Entities (Special Characters)

| Code | Displays |
|------|---------|
| `&lt;` | `<` |
| `&gt;` | `>` |
| `&amp;` | `&` |
| `&copy;` | © |

Used in code snippets so browser doesn't interpret them as real HTML tags.

---

## 🎨 PART 2 — CSS (style.css) Explained

### CSS Variables (`:root`)

```css
:root {
  --primary: #6c63ff;      /* Purple */
  --secondary: #06d6a0;    /* Green */
  --accent: #ff6584;       /* Pink/Red */
  --bg: #0a0a1a;           /* Dark background */
  --text: #e8e8f0;         /* Light text */
  --text-muted: #8888aa;   /* Grey text */
  --font: 'Inter', sans-serif;
  --font-code: 'Fira Code', monospace;
}
```
**Why?** Write color once, use everywhere. Easy to change theme.

---

### CSS Reset

```css
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
```
Removes default browser margin/padding. `border-box` includes padding in width calculation.

---

### Glassmorphism (Navbar)

```css
.navbar {
  background: rgba(10,10,26,0.85);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255,255,255,0.1);
}
```
- Semi-transparent background + blur = glass effect

---

### Gradient Text

```css
.gradient-text {
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

---

### Flexbox

```css
.nav-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
```
| Property | Meaning |
|---------|---------|
| `display: flex` | Enable flexbox |
| `align-items: center` | Vertical center |
| `justify-content: space-between` | Spread items |
| `gap: 1rem` | Space between items |
| `flex-wrap: wrap` | Wrap to next line |

---

### CSS Grid

```css
.units-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 1.5rem;
}
```
- `auto-fill` = add as many columns as fit
- `minmax(320px, 1fr)` = min 320px, max flexible

---

### Animations

```css
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
}
.hero-content { animation: fadeUp 0.8s ease; }
```

```css
@keyframes fadeDown {
  from { opacity: 0; transform: translateY(-8px); }
  to   { opacity: 1; transform: translateY(0); }
}
/* Used for dropdown menu appearing */
```

---

### Hover Effects

```css
.unit-card:hover {
  transform: translateY(-6px);         /* Lift up */
  border-color: var(--primary);
  box-shadow: 0 20px 40px rgba(108,99,255,0.2);
}
.unit-card:hover .unit-arrow {
  transform: translateX(6px);          /* Arrow slides right */
}
```

---

### Pseudo-elements `::before`

```css
.unit-topics li::before {
  content: '✓';       /* Insert checkmark */
  position: absolute;
  left: 0;
  color: var(--secondary);
}
```
`::before` / `::after` insert virtual content before/after element.

---

### Responsive Design `@media`

```css
/* Tablet */
@media (max-width: 900px) {
  .hero { flex-direction: column; }
  .footer-content { grid-template-columns: 1fr 1fr; }
}

/* Mobile */
@media (max-width: 600px) {
  .nav-links { display: none; }
  .nav-links.open { display: flex; }
  .hamburger { display: flex; }
  .units-grid { grid-template-columns: 1fr; }
}
```

---

### Custom Scrollbar

```css
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-thumb { background: var(--primary); border-radius: 3px; }
```

---

### CSS `position` Types Used

| Value | Meaning |
|-------|---------|
| `fixed` | Stays in place even when scrolling (navbar) |
| `absolute` | Positioned relative to nearest `position: relative` parent |
| `relative` | Sets positioning context for children |

---

## ⚡ PART 3 — JavaScript (main.js) Explained

```js
// 1. Navbar shadow on scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50)
    navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.5)';
  else
    navbar.style.boxShadow = 'none';
});
```
→ When user scrolls more than 50px, add shadow to navbar.

---

```js
// 2. Mobile hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
```
→ Click hamburger → toggle `.open` class → CSS shows/hides nav links.

---

```js
// 3. Scroll fade-in animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('fade-in');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.unit-card, .lab-card, .topic-section, .demo-box, .info-card')
  .forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
  });
```
→ **IntersectionObserver** watches elements. When 12% visible → add `.fade-in` class → CSS animates them in.

---

```js
// 4. Active nav link
const currentPath = window.location.pathname;
document.querySelectorAll('.nav-links a').forEach(link => {
  if (currentPath.endsWith(link.getAttribute('href'))) {
    link.classList.add('active');
  }
});
```
→ Checks current URL, highlights matching nav link.

---

### Employee Form JS (inline in employee-form.html)

```js
function handleSubmit(e) {
  e.preventDefault();                           // Stop form from refreshing page
  const first = form.firstName.value.trim();    // Get input value
  const agree = form.agree.checked;             // Check checkbox state

  if (!first || !agree) {
    alert('Please fill all required fields.');
    return;
  }

  document.getElementById('empName').textContent = first + ' ' + last;
  document.getElementById('successMsg').style.display = 'block';
  document.getElementById('submitBtn').disabled = true;
  document.getElementById('successMsg').scrollIntoView({ behavior: 'smooth' });
}
```

---

## 📄 PART 4 — File-by-File Quick Summary

### `index.html` — Home Page
| Section | Tags Used |
|---------|----------|
| Navbar | `<nav>`, `<ul>`, `<li>`, `<a>`, `<button>`, `<span>` |
| Hero | `<section>`, `<h1>`, `<p>`, `<a>` (as buttons), `<pre>`, `<div>` |
| Units Grid | `<section>`, `<a>` (as card), `<h3>`, `<ul>`, `<li>` |
| Lab Grid | `<section>`, `<a>` (as card), `<h3>`, `<p>` |
| Footer | `<footer>`, `<h4>`, `<ul>`, `<a>`, `<p>` |
| JS link | `<script src="js/main.js">` |

---

### `unit1.html` — HTML Basics
- Teaches: Document structure, headings (h1–h6), paragraphs, links, images, comments
- Patterns: `.page-header`, `.topic-section`, `.demo-box`, `.info-grid`, `.tip-box`

### `unit2.html` — HTML Tags
- Teaches: Tables (`<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`), Lists (`<ul>`, `<ol>`, `<dl>`), Forms, iFrames
- Has a live login form demo

### `lab/text-formatting.html`
- Demonstrates: `<b>`, `<strong>`, `<i>`, `<em>`, `<u>`, `<s>`, `<mark>`, `<sub>`, `<sup>`, `<small>`, `<big>`, `<code>`, `<abbr>`, `<blockquote>`
- Also shows CSS text styling: gradient text, glow, uppercase

### `lab/lists.html`
- Shows `<ul>` with disc/circle/square/custom styles
- Shows `<ol>` with type="1", "A", "I"
- Shows `<dl>` as a glossary
- Shows nested `<ul>` inside `<ul>`

### `lab/frames.html`
- Embeds OpenStreetMap using `<iframe>`
- Embeds YouTube using `<iframe>` with `allowfullscreen`
- Explains `sandbox` attribute
- Mentions `<frameset>` is obsolete

### `lab/resume.html`
- Pure HTML + CSS resume — no frameworks
- Uses: `<img>` (avatar), `<div>` grid layout, CSS skill bars, language dots
- Has `<style>` block inside `<head>` (page-specific CSS)
- `@media (max-width:600px)` makes it responsive

### `lab/employee-form.html`
- All input types: text, email, password, number, date, tel, radio, checkbox, select, textarea
- Form validation with JavaScript
- Shows/hides success message on submit

---

## 🧩 PART 5 — Attributes Quick Reference

| Attribute | Used On | Meaning |
|-----------|---------|---------|
| `class="..."` | Any tag | Apply CSS styles |
| `id="..."` | Any tag | Unique identifier for JS/CSS |
| `href="..."` | `<a>`, `<link>` | Link destination |
| `src="..."` | `<img>`, `<script>`, `<iframe>` | Source file |
| `alt="..."` | `<img>` | Alt text |
| `type="..."` | `<input>`, `<button>` | Input type or button behavior |
| `name="..."` | `<input>`, `<select>` | Form field key |
| `value="..."` | `<input>`, `<option>` | Submitted value |
| `placeholder="..."` | `<input>`, `<textarea>` | Hint text |
| `required` | `<input>` | Must fill |
| `disabled` | `<button>`, `<input>` | Can't interact |
| `for="..."` | `<label>` | Links to input's id |
| `target="_blank"` | `<a>` | Open in new tab |
| `style="..."` | Any tag | Inline CSS |
| `loading="lazy"` | `<img>`, `<iframe>` | Lazy load |
| `sandbox="..."` | `<iframe>` | Security restrictions |
| `allowfullscreen` | `<iframe>` | Allow fullscreen |
| `lang="en"` | `<html>` | Page language |
| `charset="UTF-8"` | `<meta>` | Character encoding |
| `data-unit="1"` | `<a>` (unit cards) | Custom data attribute |
| `aria-label="..."` | `<button>` | Screen reader label |

---

## 💡 Key Concepts Summary

| Concept | Where Used |
|---------|-----------|
| Semantic HTML | `<nav>`, `<section>`, `<footer>`, `<main>` |
| Glassmorphism | Navbar, cards, code windows |
| CSS Custom Properties | `--primary`, `--bg`, `--font` etc. |
| Flexbox | Navbar, hero, footer, form rows |
| CSS Grid | Units grid, lab grid, resume layout |
| `@keyframes` animations | fadeUp, fadeDown on hero & dropdowns |
| IntersectionObserver | Scroll fade-in for cards |
| `@media` queries | Mobile responsive at 600px & 900px |
| Form validation | employee-form.html (JS) |
| iFrame embedding | frames.html + unit2.html |
| Definition lists | lists.html (glossary) |
| Pseudo-elements `::before` | Checkmarks in unit topics, custom list bullets |
| CSS `counter()` | Styled numbered steps in lists.html |
| HTML Entities (`&lt;`) | Code display in all demo boxes |

---

## 🎨 PART 6 — Unit 3: CSS (Detailed)

### CSS Selectors (used in unit3.html)

| Selector Type | Syntax | Selects |
|--------------|--------|--------|
| Element | `p { }` | All `<p>` tags |
| Class | `.btn { }` | Elements with `class="btn"` |
| ID | `#header { }` | Element with `id="header"` |
| Descendant | `div p { }` | `<p>` inside any `<div>` |
| Pseudo-class | `a:hover { }` | When `<a>` is hovered |
| Universal | `* { }` | ALL elements |
| Attribute | `[type="text"] { }` | Inputs with type=text |
| Child | `ul > li { }` | Direct `<li>` children of `<ul>` |

```css
/* Element */      p { color: #333; }
/* Class */        .highlight { background: yellow; }
/* ID */           #header { font-size: 2rem; }
/* Hover */        a:hover { color: purple; }
/* Descendant */   nav ul li { display: block; }
```

---

### The CSS Box Model

Every HTML element is a rectangular box with 4 layers:

```
┌─────────────────────────────┐  ← MARGIN (outer space)
│  ┌───────────────────────┐  │  ← BORDER
│  │  ┌─────────────────┐  │  │  ← PADDING (inner space)
│  │  │    CONTENT      │  │  │
│  │  └─────────────────┘  │  │
│  └───────────────────────┘  │
└─────────────────────────────┘
```

```css
.box {
  width: 200px;           /* content width */
  height: 100px;
  padding: 20px;          /* space INSIDE border */
  border: 2px solid #333; /* the border line */
  margin: 15px;           /* space OUTSIDE border */
  box-sizing: border-box; /* padding included in width */
}
```

| Property | Shorthand | Meaning |
|---------|-----------|--------|
| `margin: 10px` | all sides = 10px | |
| `margin: 10px 20px` | top/bottom=10, left/right=20 | |
| `margin: 5px 10px 15px 20px` | top right bottom left | |
| `padding` | same rules as margin | inner spacing |

---

### CSS Colors

```css
.element {
  color: #6c63ff;                          /* HEX */
  color: rgb(108, 99, 255);                /* RGB */
  color: rgba(108, 99, 255, 0.8);          /* RGB + Alpha (opacity) */
  color: hsl(243, 100%, 70%);             /* HSL */
  background: linear-gradient(135deg, #6c63ff, #06d6a0); /* Gradient */
  opacity: 0.9;                            /* Element transparency */
}
```

| Format | Example | Meaning |
|--------|---------|--------|
| HEX | `#6c63ff` | Hexadecimal RGB |
| RGB | `rgb(108,99,255)` | Red Green Blue 0–255 |
| RGBA | `rgba(108,99,255,0.5)` | RGB + Alpha (0=transparent, 1=solid) |
| HSL | `hsl(243,100%,70%)` | Hue Saturation Lightness |

---

### Hover Effects & Transitions

```css
.button {
  background: #6c63ff;
  transition: all 0.3s ease;  /* smoothly animate ALL changes over 0.3s */
}
.button:hover {
  background: #06d6a0;
  transform: scale(1.05);     /* grow 5% bigger */
  box-shadow: 0 8px 24px rgba(6,214,160,0.4);
}
```

`transition` syntax: `transition: property duration timing-function`

| `transform` value | Effect |
|------------------|--------|
| `translateY(-6px)` | Move up 6px |
| `translateX(6px)` | Move right 6px |
| `scale(1.05)` | Grow by 5% |
| `rotate(360deg)` | Rotate |

---

### CSS Animations (`@keyframes`)

```css
/* Define the animation */
@keyframes spin {
  0%   { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Apply it */
.box {
  animation: spin 3s linear infinite;
  /*         name  dur timing  repeat  */
}
```

Used in unit3.html for the live spinning box demo.

| Animation property | Meaning |
|-------------------|--------|
| `animation-name` | Which `@keyframes` to use |
| `animation-duration` | How long one cycle takes |
| `animation-timing-function` | `ease`, `linear`, `ease-in` |
| `animation-iteration-count` | `infinite` or number |
| `animation-delay` | Wait before starting |

---

### Flexbox (used everywhere)

```css
.container {
  display: flex;
  flex-direction: row;           /* or column */
  justify-content: space-between;/* horizontal alignment */
  align-items: center;           /* vertical alignment */
  flex-wrap: wrap;               /* wrap to next line */
  gap: 1rem;                     /* space between items */
}
.item {
  flex: 1;   /* grow equally to fill space */
}
```

| `justify-content` | Effect |
|------------------|--------|
| `flex-start` | Pack left |
| `flex-end` | Pack right |
| `center` | Center |
| `space-between` | Gap between items |
| `space-around` | Equal gaps around items |

---

## 🔄 PART 7 — Unit 5: XSLT (Detailed)

### What is XSLT?
**XSLT** = eXtensible Stylesheet Language Transformations
- Converts XML → HTML, plain text, or another XML
- Uses **template rules** to match XML nodes
- W3C standard, part of XSL family

---

### XSLT Stylesheet Structure

```xml
<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet
  version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

  <!-- root template -->
  <xsl:template match="/">
    <html><body>
      <h2>Student Records</h2>
      <table border="1">
        <tr>
          <th>Name</th><th>Marks</th><th>Grade</th>
        </tr>
        <!-- Loop over each student -->
        <xsl:for-each select="students/student">
          <tr>
            <td><xsl:value-of select="name"/></td>
            <td><xsl:value-of select="marks"/></td>
            <td><xsl:value-of select="grade"/></td>
          </tr>
        </xsl:for-each>
      </table>
    </body></html>
  </xsl:template>

</xsl:stylesheet>
```

---

### Key XSLT Elements

| Element | Purpose |
|---------|--------|
| `<xsl:stylesheet>` | Root element of every XSLT file |
| `<xsl:template match="/">` | Matches root of XML document |
| `<xsl:value-of select="name">` | Extracts text value of `<name>` element |
| `<xsl:for-each select="student">` | Loop over all `<student>` nodes |
| `<xsl:if test="marks > 80">` | Conditional output |
| `<xsl:choose>` + `<xsl:when>` + `<xsl:otherwise>` | Switch-case logic |
| `<xsl:sort select="name">` | Sort nodes by field |
| `<xsl:attribute name="href">` | Output an HTML attribute |

---

### Linking XSLT to XML

Add this Processing Instruction at the **top of your XML file**:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="students.xsl"?>
<students>
  ...
</students>
```

Then open the `.xml` file directly in a browser — it auto-applies the XSL.

---

### XSLT `<xsl:if>` and `<xsl:choose>`

```xml
<!-- If -->
<xsl:if test="marks > 80">
  <td style="color:green">Pass</td>
</xsl:if>

<!-- Choose (like switch-case) -->
<xsl:choose>
  <xsl:when test="grade='A+'">Excellent</xsl:when>
  <xsl:when test="grade='B'">Good</xsl:when>
  <xsl:otherwise>Average</xsl:otherwise>
</xsl:choose>
```

---

## 📋 PART 8 — Exam-Ready Theory Summary

### HTML Tags Quick Reference (All Tags Used)

| Tag | Type | Purpose |
|-----|------|---------|
| `<!DOCTYPE html>` | Declaration | Declares HTML5 |
| `<html>` | Root | Page root element |
| `<head>` | Metadata | Invisible page info |
| `<body>` | Content | All visible content |
| `<title>` | Metadata | Browser tab text |
| `<meta>` | Void | Page metadata |
| `<link>` | Void | External CSS/fonts |
| `<style>` | Inline CSS | Page-specific CSS |
| `<script>` | JavaScript | JS inline or external |
| `<nav>` | Semantic | Navigation section |
| `<section>` | Semantic | Content section |
| `<footer>` | Semantic | Footer area |
| `<div>` | Container | Generic block box |
| `<span>` | Container | Generic inline box |
| `<h1>`–`<h6>` | Heading | Six heading levels |
| `<p>` | Block | Paragraph |
| `<a>` | Inline | Hyperlink |
| `<img>` | Void | Image |
| `<br>` | Void | Line break |
| `<hr>` | Void | Horizontal divider |
| `<ul>` | List | Unordered list |
| `<ol>` | List | Ordered list |
| `<dl>` | List | Definition list |
| `<li>` | List item | List item |
| `<dt>` | List item | Definition term |
| `<dd>` | List item | Definition description |
| `<table>` | Table | Table wrapper |
| `<thead>` | Table | Header section |
| `<tbody>` | Table | Body section |
| `<tr>` | Table | Table row |
| `<th>` | Table | Header cell |
| `<td>` | Table | Data cell |
| `<form>` | Form | Form container |
| `<input>` | Void/Form | Input field |
| `<label>` | Form | Input label |
| `<textarea>` | Form | Multi-line text |
| `<select>` | Form | Dropdown |
| `<option>` | Form | Dropdown item |
| `<button>` | Form | Clickable button |
| `<iframe>` | Embed | Embedded page |
| `<pre>` | Text | Preformatted text |
| `<code>` | Text | Inline code |
| `<blockquote>` | Text | Long quote |
| `<b>` | Text | Visual bold |
| `<strong>` | Text | Semantic bold |
| `<i>` | Text | Visual italic |
| `<em>` | Text | Semantic italic |
| `<u>` | Text | Underline |
| `<s>` | Text | Strikethrough |
| `<mark>` | Text | Highlight |
| `<sub>` | Text | Subscript |
| `<sup>` | Text | Superscript |
| `<small>` | Text | Smaller text |
| `<abbr>` | Text | Abbreviation tooltip |

---

### Three Ways to Apply CSS

| Method | Where | Example |
|--------|-------|--------|
| **Inline** | Inside tag | `<p style="color:red">` |
| **Internal** | `<style>` in `<head>` | `<style> p { color:red; } </style>` |
| **External** | Separate `.css` file | `<link rel="stylesheet" href="style.css">` |

> Your project uses **External** (`css/style.css`) + **Internal** `<style>` in lab pages.

---

### Block vs Inline Elements

| Block Elements | Inline Elements |
|---------------|----------------|
| Take full width | Only as wide as content |
| Start on new line | Stay in same line |
| `<div>`, `<p>`, `<h1>`, `<section>`, `<ul>`, `<table>`, `<form>` | `<span>`, `<a>`, `<img>`, `<b>`, `<strong>`, `<em>`, `<code>`, `<label>` |

---

### Void (Self-Closing) Tags

These tags have **no content** and **no closing tag**:

```html
<meta charset="UTF-8" />
<link rel="stylesheet" href="style.css" />
<img src="photo.jpg" alt="image" />
<br />
<hr />
<input type="text" />
```

---

### CSS Specificity (Priority Order)

```
Inline style  >  ID selector  >  Class selector  >  Element selector
   1000       >     100       >       10         >         1
```

---

### JavaScript Key Concepts Used

| Concept | Example | Where Used |
|---------|---------|------------|
| `getElementById()` | `document.getElementById('navbar')` | JS selects element |
| `querySelector()` | `document.querySelector('.btn')` | CSS-style selection |
| `querySelectorAll()` | `document.querySelectorAll('a')` | Select all matches |
| `addEventListener()` | `el.addEventListener('click', fn)` | Event binding |
| `classList.toggle()` | `el.classList.toggle('open')` | Add/remove class |
| `classList.add()` | `el.classList.add('fade-in')` | Add class |
| `style.display` | `el.style.display = 'block'` | Show/hide element |
| `textContent` | `el.textContent = 'Hello'` | Set text |
| `e.preventDefault()` | Stops form page reload | Form submit |
| `window.scrollY` | Current scroll position | Navbar shadow |
| `IntersectionObserver` | Watches scroll visibility | Fade-in animation |
| `scrollIntoView()` | Smooth scroll to element | Success message |
| Arrow functions `() =>` | Short function syntax | All event handlers |
| Template literals `` `${var}` `` | String + variable | Dynamic text |

---

> **End of Document** — All files, tags, CSS properties, and JS concepts from your WebTech project are covered above.
