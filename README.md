# Tidal Heaven

Official web application and booking platform for **Tidal Heaven** — a coastal guesthouse and 2-bedroom apartment at 2B Peiris Road, Mount Lavinia, Sri Lanka.

Built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS 4**, **MongoDB**, and **Cloudinary**.

## Features

- **Public Pages (SSR & ISR)**
  - `/` (`src/app/page.tsx`): Minimal two-line hero (`Tidal Heaven` + tagline), property showcase, rooms overview, photo gallery, guest stories/reviews, host details, FAQs, contact section, and footer (`Apartments and Suites in Mount Lavinia`).
  - `/booking` (`src/app/booking/page.tsx`): Interactive room selection, live availability calendar with blocked dates, turnover/same-day check-out & check-in support, and booking request submission.
  - `/places` (`src/app/places/page.tsx`): Nearby Mount Lavinia & Colombo attractions and guest stories.
- **Admin Studio (`/admin`)**
  - **Bookings** (`BookingsTab`): View, confirm, or cancel booking requests with email notifications.
  - **Availability / Closed Dates** (`AvailabilityTab`): Block or reopen date ranges per room or across the whole property.
  - **iCal Sync** (`IcalSyncTab`): Sync external calendars (e.g. Airbnb / Booking.com) via `node-ical` and export room `.ics` feeds at `/api/ical/[roomId].ics` (conflict-aware across shared/full-apartment configurations).
  - **Rooms & Pricing** (`RoomsPricingTab`): Edit room rates, guest limits, descriptions, highlights, and per-room galleries.
  - **Images & Gallery** (`ImagesGalleryTab` / `GalleryManager`): Upload, replace, reorder, and delete Cloudinary-hosted images.
  - **Places & Reviews** (`PlacesReviewsTab`): Manage local destination guides and guest reviews.
  - **Site Content** (`SiteContentTab`): Customize property info, host profile, contact numbers, and FAQs.
- **SEO & Metadata**
  - Canonical metadata (`src/app/layout.tsx`) targeting `"Apartments and Suites in Mount Lavinia"` in Meta Title and Meta Description, `sitemap.xml` (`src/app/sitemap.ts`), `robots.txt` (`src/app/robots.ts`), `manifest.webmanifest` (`src/app/manifest.ts`), and JSON-LD structured data (`WebSite` and `VacationRental` schemas in `src/lib/seo.ts`).

## Tech Stack

- **Framework**: Next.js `16.4.6` (App Router, Server Actions in `src/app/actions/`)
- **UI**: React `19.3.0`, Tailwind CSS `4.3.3`, `lucide-react`
- **Database**: MongoDB (`mongodb`)
- **Media**: Cloudinary (`cloudinary`)
- **Calendar / iCal**: `ical-generator`, `node-ical`
- **Email**: `nodemailer`
- **Auth**: `bcryptjs` & signed admin session (`src/lib/adminAuth.ts`)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env.local` file in the project root with the following variables:

```env
MONGODB_URI=your_mongodb_connection_string
MONGODB_DB=tidal_heaven

ADMIN_PASSWORD=your_admin_password
ADMIN_SECRET=your_session_signing_secret

CLOUDINARY_URL=cloudinary://api_key:api_secret@cloud_name

SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your_smtp_user
SMTP_PASS=your_smtp_password
HOST_EMAIL=tidalheaven@gmail.com
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Build the production bundle
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint
