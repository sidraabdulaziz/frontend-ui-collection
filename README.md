<h1 align="center">Frontend & UI/UX Collection</h1>

<p align="center"><strong>Fieldwork UI — Interactive Interface Studies</strong></p>
<p align="center">HTML5 · CSS3 · Vanilla JavaScript · Responsive Design</p>
<p align="center"><a href="index.html">Collection source</a> · <a href="https://sidraabdulaziz.github.io/frontend-ui-collection/">Live collection</a></p>

---

## Project Overview

Fieldwork UI is a collection of five independent frontend studies supported by a responsive project index. This edition uses an editorial exhibition homepage, a campaign-led business site, a revenue-focused analytics workspace, an object-led storefront, a centered authentication experience and a navigable component library. Each has a distinct visual identity and responsive composition. It demonstrates interface composition, visual hierarchy, component states and native browser interactions without a frontend framework or build step.

## Interface Gallery

<a href="screenshots/index.png"><img src="screenshots/thumbs/index.jpg" alt="Fieldwork UI collection homepage" width="100%"></a>

<table>
<tr>
<td width="50%" align="center"><a href="screenshots/business.png"><img src="screenshots/thumbs/business.jpg" alt="Northline business website" width="100%"></a><br><strong>Northline — Business Website</strong><br><a href="demos/business.html">View source</a></td>
<td width="50%" align="center"><a href="screenshots/dashboard.png"><img src="screenshots/thumbs/dashboard.jpg" alt="Relay SaaS dashboard" width="100%"></a><br><strong>Relay — SaaS Dashboard</strong><br><a href="demos/dashboard.html">View source</a></td>
</tr>
<tr>
<td align="center"><a href="screenshots/shop.png"><img src="screenshots/thumbs/shop.jpg" alt="Form and Field storefront" width="100%"></a><br><strong>Form &amp; Field — Storefront</strong><br><a href="demos/shop.html">View source</a></td>
<td align="center"><a href="screenshots/auth.png"><img src="screenshots/thumbs/auth.jpg" alt="Studio sign-in interface" width="100%"></a><br><strong>Studio — Authentication UI</strong><br><a href="demos/auth.html">View source</a></td>
</tr>
<tr>
<td align="center"><a href="screenshots/components.png"><img src="screenshots/thumbs/components.jpg" alt="Canvas component library" width="100%"></a><br><strong>Canvas — Component Library</strong><br><a href="demos/components.html">View source</a></td>
<td align="center"><a href="screenshots/dashboard-mobile.png"><img src="screenshots/dashboard-mobile.png" alt="Responsive mobile dashboard" width="37%"></a><br><strong>Mobile Dashboard</strong><br><a href="screenshots/index-mobile.png">Mobile collection preview</a></td>
</tr>
</table>

Screenshots are rendered from the included HTML, CSS and JavaScript using sample data.

Mobile previews: [Collection](screenshots/index-mobile.png) · [Business](screenshots/business-mobile.png) · [Dashboard](screenshots/dashboard-mobile.png) · [Storefront](screenshots/shop-mobile.png) · [Authentication](screenshots/auth-mobile.png) · [Components](screenshots/components-mobile.png).

## Interactive Features

| Interface | Design and implementation |
| :--- | :--- |
| Collection index | Project category filters and navigation |
| Business website | Responsive navigation, service sections and enquiry form validation |
| SaaS dashboard | Period-based metrics, revenue charts and transaction status filtering |
| Storefront | Product category filters, cart quantities and calculated subtotals |
| Authentication | Sign-in and registration states, password visibility and field validation |
| Component library | Native dialogs, keyboard-operated tabs, accordions, switches, notifications and theme control |

## Frontend Engineering

- Semantic HTML landmarks and associated form labels.
- CSS Grid, Flexbox, custom properties and responsive breakpoints.
- Native JavaScript event handling and state updates.
- Visible focus indicators, keyboard navigation and reduced-motion support.
- Original AI-generated photographic product concepts, local SVG brand graphics and lightweight assets.

## Repository Structure

| Resource | Responsibility |
| :--- | :--- |
| [index.html](index.html) | Collection homepage |
| [demos/](demos/) | Five independent interface pages |
| [assets/styles.css](assets/styles.css) | Shared styles and interface-specific layouts |
| [assets/app.js](assets/app.js) | Interactive behavior |
| [screenshots/](screenshots/) | Rendered desktop and mobile previews |
| [tests/browser_test.py](tests/browser_test.py) | Optional browser interaction and layout checks |

## Getting Started

Clone the repository and open `index.html` in a browser, or serve the project locally:

```bash
git clone https://github.com/sidraabdulaziz/frontend-ui-collection.git
cd frontend-ui-collection
python -m http.server 8765
```

Visit `http://localhost:8765`. No npm packages, database, API keys or compilation are required to run the interfaces. Lato and Noto Serif Display use installed fonts when available, with system fallbacks. Published HTML pages embed their stylesheet, script and display images to match the approved offline preview without external requests. The optional browser tests require Python and Playwright with Chromium.

### GitHub Pages

In the repository, open **Settings → Pages**. Select **Deploy from a branch**, choose `main` and `/ (root)`, then save. Once deployment succeeds, open the published collection URL.

## Project Scope

These are fictional, client-side portfolio demonstrations. The forms do not send messages or authenticate accounts; the cart does not process payments. Dashboard figures and product AI-generated product photographs and illustrations are sample content. Backend integration and a formal accessibility audit are outside the scope of this collection.

---

<h2 align="center">Let's Work Together</h2>
<p align="center">PHP Development · Backend Solutions · Frontend &amp; UI/UX</p>
<p align="center"><strong><a href="https://www.fiverr.com/s/jyo2807">Hire me on Fiverr</a> · <a href="https://www.linkedin.com/in/sidra-abdul-aziz/">Connect on LinkedIn</a></strong></p>
<p align="center">Portfolio collection by <a href="https://github.com/sidraabdulaziz">Sidra Aziz</a></p>
