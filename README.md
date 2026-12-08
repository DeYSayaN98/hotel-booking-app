# Shivam Lodge, Khatra • Mukutmanipur

React + Vite + Tailwind. Public website, enquiry form, and a staff admin panel where the client edits the site.
No backend is needed for the demo: data is stored in the browser (see "Move to a real database").

## Run it
```bash
npm install
npm run dev        # http://localhost:5173
npm test           # availability, offers and permission logic tests
npm run build      # outputs /dist for Netlify
```

## Demo staff logins (password for all: `shivam2026`)
| Email | Role | Can do |
|---|---|---|
| admin@shivamlodge.in | Owner | Everything. Cannot be edited or deleted. |
| manager@shivamlodge.in | Manager | All lodge and content work, view staff only |
| frontdesk@shivamlodge.in | Front Desk | Enquiries and bookings, read-only elsewhere |
| editor@shivamlodge.in | Content Editor | Website content only (menu, Discover, gallery, feedback, text) |

## What the client can edit from the admin panel
| Tab | Controls |
|---|---|
| Enquiries / Bookings | Status, notes, bookings, availability by date |
| Rooms & Tariffs | Categories, prices, rooms, maintenance, active/inactive |
| Offers / Services | Discounts and promo codes, guest services |
| **Restaurant Menu** | Sections and dishes (photo, price, veg/non-veg, badge). Website shows tabs + a sliding carousel; tapping a dish opens its details |
| **Discover** | Nearby places: photo, distance, description, map link, order, show/hide |
| **Gallery** | Photos and categories (filter buttons are built automatically) |
| **Guest Feedback** | Guests submit reviews on the site; they stay hidden until you Publish them |
| **Site Settings** | Lodge name, banner text and photo, restaurant intro, address, phone, WhatsApp, email, footer text, policies |
| **Staff & Roles** | Staff accounts, roles, and a Read / Create (write) / Update / Delete matrix for every area |

Photos can be uploaded from the device (they are shrunk automatically) or pasted as a link.

## Roles and permissions
- Permissions are per area and per action. Ticking Create, Update or Delete also ticks Read; unticking Read clears the rest.
- Changes apply to signed-in staff immediately. Tabs and buttons a role cannot use are hidden or disabled.
- Safety rules: Owner role is locked, you cannot delete or deactivate yourself, and the last active Owner cannot be removed.
- **Important:** in this demo the checks run in the browser only. A real backend must enforce the same rules on every API call (see `src/lib/permissions.js`).

## Deploy the demo on Netlify
1. Push this folder to GitHub, then Netlify → Add new site → Import from Git (settings are in `netlify.toml`).
2. Or run `npm run build` and drag the `dist` folder onto app.netlify.com/drop.

**Demo limits:** data lives in each visitor's own browser, so an enquiry or review sent from the client's phone will not show in the admin on your laptop.
Browser storage is about 5 MB, so keep uploaded photos modest. The admin has a "Reset demo data" button (Owner only).
If you open an old copy that already has data, the new sections are added without touching what was there.

## Folder map
```
database/schema.sql          MySQL tables for every module
src/
  config/                    constants, statuses
  data/                      seed data: seed.js (rooms), seedContent.js (menu, discover, gallery, reviews, text), seedAccess.js (roles, users)
  lib/
    availability.js         free rooms per date range (+ tests)
    pricing.js              offers and discounts
    permissions.js          roles: modules, actions, rules (+ tests)
    auth.js, images.js, dates.js
  services/storage/          database layer: localStorageAdapter (demo) / apiAdapter (real)
  hooks/useLodgeData.js      loads every collection, exposes create / update / remove
  components/
    layout/ public/ admin/ modals/ common/
    admin/CrudPanel.jsx      one reusable table: Add / Edit / Delete / switch on-off, permission-aware
  App.jsx                    wiring, sign-in, live permission checks
```

## Move to a real database
1. Create the tables from `database/schema.sql`.
2. Build REST routes `GET/POST /api/<collection>` and `PATCH/DELETE /api/<collection>/:id` for: categories, rooms, bookings, enquiries, offers, services, menuCategories, dishes, attractions, gallery, feedback, policies, settings, roles, users (see `apiAdapter.js`).
3. Set `VITE_DATA_SOURCE=api` and `VITE_API_BASE_URL=...` (see `.env.example`). No component changes needed.
4. Backend must: verify login (bcrypt + sessions/JWT), enforce role permissions per route, re-check double booking, store uploaded photos as files (save only the URL), and keep new website reviews hidden until approved.
5. `settings` is one record with id `site`; map it to the `site_settings` key/value rows.

## Add a new editable module later
1. Add a collection name in `useLodgeData.js` (+ seed data and a table).
2. Add an area in `MODULES` (`lib/permissions.js`) so it appears in the roles matrix.
3. Add a tab file using `CrudPanel` and list it in `AdminTabs.jsx`.
Payments (Razorpay) and staff management follow the same steps.

## Still static (edit in code)
The "Our Story" section, room amenity lists, nearby-attraction section heading, analytics chart numbers.
Sample dishes, prices and reviews in `seedContent.js` are placeholders: replace them with the lodge's real ones.
