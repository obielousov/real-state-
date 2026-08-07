# RealState — Real Estate Website

A fully responsive multi-page website for real estate search and property investment, built as a frontend portfolio project. The website features a hero search form, a property catalog with filters and pagination, detailed property pages with an interactive map and booking card, an agent directory, blog with articles, and a complete auth flow.

🌐 Live Demo: https://obielousov.github.io/real-state-/

## Features

- **Multi-page layout** — 14 pages covering the full real estate flow (home, search, property details, agents, about, blog, contact, auth, 404)
- **Hero search form** — custom selects (Location, Property type, Price, Bedrooms) with pseudo-labels and a live current date
- **Properties slider** — Swiper carousel with image zoom and price cards
- **Property catalog** — search page with filter popup (date posted chips, price range slider, bedrooms, property type, clear/save) and pagination
- **Property details** — photo gallery, description, hosted agent block, facility icons, and an interactive Leaflet map with a marker popup
- **Booking card** — check-in/check-out datepickers, guests quantity stepper, and a validated form
- **Agent directory** — agent cards with ratings and a search header
- **Blog** — filter tabs, article pages with a table of contents and smooth-scroll navigation
- **Animated counters** — statistics on the About page
- **Scroll reveal animations** — sections animate in as they enter the viewport
- **Responsive navigation** — sticky header with active-link highlighting and a mobile burger menu; Explore submenu as a hover dropdown on desktop and an accordion on mobile
- **Auth flow** — login, forgot/reset password, OTP verification, quote slider billboard, and Google/Apple sign-in options
- **Contact form** — with Buyer/Seller radio cards
- **SEO & Social** — per-page titles, descriptions, keywords, canonical, Open Graph and Twitter Card metadata
- **Accessibility** — semantic HTML and ARIA labels

## Tech Stack

- **HTML5** — semantic markup, 14 pages
- **SCSS** — BEM, modular architecture compiled into CSS
- **Vanilla JavaScript** — framework-free ES Modules
- **Vite** — optimized production build
- **PostHTML** — HTML templating (templates, includes, conditional blocks)
- **Swiper** — sliders
- **Leaflet** — interactive map
- **Assets** — self-hosted fonts (Plus Jakarta Sans & Inter), SVG sprite icons, WebP images

## Project Structure

```
.
├── index.html            # home page (hero, properties, agents, blog)
├── search.html           # property catalog with filters & pagination
├── proretrydetails.html  # property details (gallery, map, booking)
├── agents.html           # agent directory
├── about.html            # about & animated counters
├── blog.html             # blog listing
├── blogdetail.html       # blog article with table of contents
├── contact.html          # contact form
├── login.html            # sign-in
├── forgotpassword.html   # password reset request
├── newpassword.html      # new password
├── securitynumber.html   # OTP verification
├── policy.html           # privacy policy
├── error.html            # 404 page
├── css/                  # compiled CSS
├── js/                   # site interactions
└── assets/               # images, fonts & icons
```

## Run Locally

Clone the repository:

```bash
git clone https://github.com/obielousov/real-state-.git
```

Open `index.html` in any modern browser.

No installation or build process is required.
