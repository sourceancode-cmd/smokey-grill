# Smokey Grill Stalham — New Website

Complete redesign: full 206-item menu with search/filters, basket with variant
choices (Chicken/Lamb/Prawn, pizza sizes…), checkout saving orders to
Firestore, live admin page with sound alert, table booking, intro animation,
scrolling ticker, postcode delivery check. Footer credit: Developed by SourceAnCode.

## Files (keep these names — replace the old ones in GitHub)

| File | What it is |
|---|---|
| `index.html` | The whole website (menu data embedded inside) |
| `admin.html` | Live orders admin (login required) |
| `firebase-config.js` | Firebase project config (unchanged) |
| `logo.png` | New circular badge logo |
| `favicon.png` | Browser tab icon |
| `images/` | Category food photos (3 per category, rotated across items) |

## Deploy (GitHub + Cloudflare)

1. In the GitHub repo, replace `index.html`, `admin.html`, `firebase-config.js`
   with these files and add `logo.png`, `favicon.png` and the whole `images/` folder.
   **Files must be at the repo root — not inside a folder.**
2. Commit/push. Cloudflare Pages/Workers will redeploy automatically.
3. Open the site and test: add a curry (choose Chicken/Lamb…), checkout a
   test order, then check it appears in `admin.html`.

## Firebase setup (one-time, in the Firebase console)

### 1. Create the admin login
Authentication → Sign-in method → enable **Email/Password**.
Then Authentication → Users → **Add user** with the shop's email + a strong
password. That email/password is what staff type into `admin.html`.

### 2. Firestore security rules
Firestore Database → Rules → paste this and Publish:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Website customers can CREATE orders/bookings/mail, never read them.
    match /orders/{id} {
      allow create: if request.resource.data.status == 'new'
                    && request.resource.data.total is number
                    && request.resource.data.items is list
                    && request.resource.data.items.size() > 0;
      allow read, update, delete: if request.auth != null;
    }
    match /bookings/{id} {
      allow create: if request.resource.data.status == 'new';
      allow read, update, delete: if request.auth != null;
    }
    // Email copies (Trigger Email extension reads this collection)
    match /mail/{id} {
      allow create: if request.resource.data.to is list;
      allow read, update, delete: if false;
    }
  }
}
```

### 3. Email copies of every order (optional but recommended)
Firebase console → Extensions → install **Trigger Email from Firestore**
(collection name: `mail`). It needs an SMTP account (e.g. the shop's email
provider or a free SendGrid/Brevo account). Once installed, every order and
booking automatically emails a copy to the address in `SITE_CONFIG.orderEmail`.
Until then, orders still appear live in `admin.html` with a sound alert.

## How orders work

Customer checks out → order saved to Firestore `orders` (status `new`) +
email copy queued in `mail` → admin page beeps and flashes → staff clicks
**Accept** → **Mark completed**. Payment is cash/card on delivery or
collection (online card payment via Stripe can be added later).

## Editing the site later (easy)

Open `index.html` and find **`SITE_CONFIG`** near the top of the script.
Everything changeable is there: phone, email, address, opening hours,
minimum delivery order, delivery postcode areas + fees, discount code
(`DIRECT25` = 25% off first online order), and the offer cards.

Menu items/prices are in the `MENU` array right below the config
(c=category, n=name, p=price, d=description, a=allergens, img=image URL).
Range prices like `£9.95 – £15.95` automatically ask the customer to choose
Vegetable/Chicken/Lamb/Prawn/King Prawn (curries), 10"/12" (pizza) or
Regular/Large (everything else).

## Defaults chosen — please confirm with the client

- Opening hours: Mon–Thu, Sat, Sun 1pm–11pm; Fri 3pm–11pm (the detailed
  table from the old site; other pages disagreed).
- Email: info@smokeygrill.uk (old site contact page).
- Minimum delivery order £20; delivery fee £2.50 in NR12 only — other
  postcodes are asked to call. Add more areas in `deliveryFees`.
- 25% off with code DIRECT25 (first online order) — switch off in config
  if the client doesn't want it.
- Curry variant prices interpolated between the menu's low–high range
  (Vegetable/Chicken = low, King Prawn = high).
- Only 27 dishes have the restaurant's real photos; the other 179 rotate
  through 3 correct category photos each from `images/` (e.g. ice cream
  shows sundaes, naan shows naan). Ask the client for real dish photos to
  replace them over time — just swap the file or the `img` value in `MENU`.
- No halal / food-hygiene claims are shown (not confirmed). Add once known.

## Handover later

Domains (smokeygrill.online / smokeygrill.uk) belong to the client.
Development is on SourceAnCode GitHub + Firebase. To hand over: transfer the
GitHub repo (or send this ZIP), add the client as Firebase project owner,
point the domain DNS at Cloudflare, and change the admin password.

## Homepage layout
Hero → offers → category tiles → bestsellers (10) → full menu as category accordions (first open; search/filters auto-expand matches with a match count; Expand/Collapse all) → why order direct → reviews → about/hours/booking → contact/map/FAQ. Mobile has a sticky Call | Basket (count + total) bar that hides while the basket/checkout is open. After a successful order the basket is saved in the customer's browser and an "Order again" card refills it in one tap on their next visit (dismissible).
