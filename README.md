# WashNest — Dhaka Laundry & Dry Cleaning

A complete, realistic laundry and dry-cleaning service website for Dhaka, Bangladesh, built as a static HTML/CSS/JS project ready for GitHub Pages. Original fictional brand; all prices, reviews and specialist profiles are realistic editorial content for the brand.

## Pages

- `index.html` — hero with per-kg/per-piece price strip, how-it-works, featured services, care & damage promise, order tracking, reviews
- `services.html` — all 20 services with search, category filter, sort, grid/list toggle, favourites, plus a full price list grouped by category
- `service.html?id=…` — service detail with inclusions, care notes, reviews, quantity stepper and add-to-bag
- `booking.html` — 4-step pickup wizard (pickup slot → delivery & regular/express turnaround → add-ons → address) with live summary
- `checkout.html` — promo codes (WASHNEST20, FIRSTWASH, EIDFRESH), bKash / Nagad / card / cash on delivery, order confirmation with status timeline
- `plans.html` — 3 monthly plans plus a live price calculator (kg/month, pickup frequency, express share)
- `areas.html` — 20 Dhaka neighbourhoods with coverage checker and waitlist form
- `team.html` — 10 care specialists with search, role filter, sort, favourites and request-by-name
- `about.html`, `contact.html`, `faq.html`, `blog.html`, `article.html?id=…`, `404.html`
- `login.html`, `signup.html`, `forgot.html`, `dashboard.html`

## Systems (front-end, localStorage)

- Laundry bag with per-kg (0.5 kg steps) and per-piece quantities, drawer editing and live totals; minimum order ৳300, pickup free from ৳500 (otherwise ৳60), express turnaround +50% — all stated plainly before booking.
- Booking wizard + checkout generate an order reference (WN-2026-…) and save the order; status timeline (picked up → washing → ironing → out for delivery → delivered) with track-by-reference lookup.
- Accounts: signup/login/logout/password reset. Passwords are stored only as a salted SHA-256 hash in the browser; sessions persist across reloads.
- Dashboard: reschedule pickup, cancel, star rating with review, saved services/specialists, monthly plan management, profile edit, CSV export of orders.
- Form validation with inline errors and toast notifications throughout; every button and link is functional.
- Dark/light theme toggle, phone-responsive layout, sticky header with click-to-call number and bag button.

## Design

Fresh sky-blue and indigo with aqua foam/bubble motifs, soft rounded cards and clean laundry typography, following current laundry-industry UI patterns (grouped price list, plainly stated surcharges, pickup slots, order tracking, monthly plans, care policy).

## Images

Real photography from Pexels under the Pexels License, downloaded locally into `images/` (no hotlinking). Every file, subject, photo ID and source URL is listed in `images/SOURCES.md`.

## Run locally

Open `index.html` in a browser, or serve the folder with any static server, e.g. `python3 -m http.server`.
