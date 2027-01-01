# Harris Hockey Official Website & CMS

> **Project**: Harris Hockey Official Web Application, Scheduling & CMS Platform
> **Repo**: [Cweinholtz-24/harris-hockey](https://github.com/Cweinholtz-24/harris-hockey). It is **public**: no passcode, key, or real player or parent details in any file
> **Live**: https://harris-hockey.vercel.app (Vercel). Local development on port 3000 (Vite)
> **Last Updated**: January 1, 2027

---

## 1. Stack

| Layer | Technology |
|---|---|
| **Framework** | React 18 + TypeScript + Vite |
| **Styling** | Tailwind CSS (Athletic theme: Midnight Navy, Ice Blue, Silver) |
| **Icons** | Lucide React |
| **Server** | Vercel Functions in `api/` (shared code in `server/`), PostgreSQL on Neon (`db/schema.sql`), coach emails through Brevo |
| **State** | React Context (`SiteContext`). Schedule, bookings and inquiries live on the server; programs, videos, reviews and the banner are still saved in the browser they are edited in |
| **Modals** | Accessible custom React modals (strictly adhering to `no-browser-dialogs.md`) |

---

## 2. Key Commands

```bash
# Install dependencies
npm install

# Start local dev server (also runs api/; reads .env.local, see "Settings")
npm run dev

# Server tests: need a PostgreSQL database of their own, and empty it
TEST_DATABASE_URL=postgresql://user:password@127.0.0.1:5432/harris_test npm test

# Create the tables in a new database (safe to repeat)
psql "$DATABASE_URL" -f db/schema.sql

# Compile TypeScript & production build
npm run build

# Preview build locally
npm run preview

# Goes live: Vercel publishes every push to master to production
git push origin master
```

---

## 3. Architecture Overview

```
api/                         # One file per address: schedule, bookings, inquiries, admin/*
server/                      # Shared by api/: db, auth (Admin sign-in), fields (checks), slots, email, http
db/schema.sql                # Every table
tests/api.test.ts            # The server, against a real PostgreSQL

src/
├── assets/                  # Logos and static media (logo.png)
├── components/
│   ├── admin/               # Admin Portal, Calendar, Slot Generator, Program Editor, Video Manager
│   │   ├── AdminCalendar.tsx
│   │   ├── AdminDashboard.tsx
│   │   ├── ProgramEditor.tsx
│   │   ├── SlotManagerModal.tsx
│   │   └── VideoManager.tsx
│   ├── modals/              # Custom modals (Zero browser-native dialogs!)
│   │   ├── ConfirmModal.tsx
│   │   ├── InquiryModal.tsx
│   │   ├── RosterModal.tsx
│   │   ├── SlotRegistrationModal.tsx
│   │   ├── VideoPlayerModal.tsx
│   │   └── WaiverModal.tsx
│   ├── schedule/            # Public schedule & conflict-free slot picker
│   │   ├── ScheduleSection.tsx
│   │   └── SlotCard.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── LocationsSection.tsx
│   ├── Navbar.tsx
│   ├── PhilosophyTicker.tsx
│   ├── ProgramCard.tsx
│   ├── ProgramsSection.tsx
│   ├── TestimonialsSection.tsx
│   └── VideoShowcase.tsx
├── context/
│   └── SiteContext.tsx      # Master reactive state; talks to the server through lib/api.ts
├── data/
│   └── initialData.ts       # Initial program specifications from website template.docx
├── lib/
│   └── api.ts               # Every call to the server
├── types/
│   └── index.ts             # Complete TypeScript interfaces
├── utils/
│   └── videoUtils.ts        # Smart YouTube, Vimeo, and MP4 video parser
├── App.tsx
├── index.css
└── main.tsx
```

---

## 4. Admin Portal, Passcode & Settings

- **Access Point**: Shield / Lock icon in the header / footer or direct trigger in UI.
- **Passcode**: only in Vercel (`ADMIN_PASSCODE`), checked by the server (`server/auth.ts`). Never write it in this repository. The one that used to be printed here is public and must not be used again.
- **Core Admin Features**:
  1. **Calendar & Slots**: Month, Week, and Table agenda views with capacity tracking.
  2. **1-Click Batch Recurring Clinic Generator**: Generate multi-week clinic series in 1 click.
  3. **1-Click Slot Duplicator**: Clone existing sessions to new dates with preserved pricing/rink presets.
  4. **Roster Attendance Exporter**: Print or copy full player lists for rink check-in.
  5. **Video Manager**: Live paste YouTube (shorts/standard), Vimeo, or MP4 URLs with auto-parser and live preview.
  6. **Program & Pricing Editor**: Edit all 6 programs, bullet points, and pricing without code changes.
  7. **Inquiries Inbox**: Manage custom booking requests.
  8. **1-Click Backup / Restore**: Exports everything; an import brings back website content only.

### Settings (Vercel, the project, Settings, Environment Variables)

| Name | What it is |
|---|---|
| `ADMIN_PASSCODE` | The coaches' passcode, at least 12 characters. Admin stays closed without it. Changing it signs every browser out |
| `DATABASE_URL` | The Neon database. Set by the Neon connection in Vercel (Storage), together with other Neon settings that this site does not use |
| `BREVO_API_KEY` | Key for sending the coach's emails |
| `BOOKING_EMAIL_FROM` | Sender address, verified in Brevo |
| `BOOKING_EMAIL_TO` | Who is told about a booking or an inquiry (commas between several) |

Without the three email settings a booking is still saved and the function log says that no email went out. A changed setting takes effect with the next deployment.

### Database (Neon, made through Vercel Storage)

- **Previews and production share one database** until "Create database branch for deployment: Preview" is ticked in Vercel (Storage, the database, Projects, Update Project Connection). Until then a test on a preview writes to the real lists, so remove it afterwards.
- **Schema changes**: edit `db/schema.sql` and run it on the `main` database branch. Preview branches are copies of `main`.
- **Redeploy after a changed setting** from the git branch. Redeploying an old deployment keeps its old settings.
- Neon Auth came with the database and is not used. The Neon Data API is off and must stay off: it would put the tables on the internet.

### Bookings and inquiries

- **Saved first, emailed second.** A parent is told "confirmed" only after the server saved it; a failed email never undoes a booking.
- **The server decides**: spots, price, closed and past sessions are checked in `api/bookings.ts` with the session row locked, so two people cannot take the same last spot. The same form sent twice (`requestId`) is one booking.
- **Visitors never see who is booked.** `/api/schedule` answers counts only. Player and parent details leave the server only through `requireAdmin`. Notes can be medical and are never in the email.
- **The schedule** a visitor sees can be up to a minute old (`s-maxage=60`), which keeps the database asleep between visits.

---

## 5. Security & Code Conventions

1. **No Browser Dialogs Rule**: NEVER use `window.confirm()`, `window.alert()`, or `window.prompt()`. Always use custom React modal components (`ConfirmModal`, etc.).
2. **Conflict-Free Scheduling**: The server checks remaining spots against `maxCapacity` for every booking.
3. **Responsive Mobile-First**: Coaches can manage rosters, attendance, and open slots from their smartphone at the rink.

---

## 6. Bot policy

The owner's standard for all sites (Jan 1, 2027, modelled on Firewall Atlas): search engines, link previews and AI assistants are welcome on public pages, AI training crawlers are only counted, scanners are refused, and programs that call this site keep working.

- **State**: see Vercel (the project, Firewall). It is not written here because this repository is public. Changing it is the owner's decision.
- **The rules live in Vercel** (the project, Firewall), not in this repo; look there before relying on them. In this order: (1) refuse paths this site does not have: `/wp-...`, `/xmlrpc.php`, `/.env`, `/.git`, `/.aws`, `/.vscode`, `/.ssh` (never `/.well-known`); (2) let programs through (Bypass): none needed today; (3) Bot Protection; (4) AI Bots on Log.
- **Who calls this site without being a browser**: nobody. Everything under `/api/` is called by this site's own pages.
- **Bot Protection stops every program** that Vercel has not verified (Google, Bing, Stripe and PayPal are verified). A new address that a program calls gets an exception in rule 2 before it ships, and only when that address checks a key, a signature or a sign-in itself or is meant to be public.
- **A new rule runs on Log for about three days** before it challenges anybody. Only rule 1 may start at once.
- **robots.txt**: none yet; `vercel.json` answers every unknown address with the app, `/robots.txt` too. The file is public: never use it to hide an address.

---

## 7. Current State & Next Steps

As of January 1, 2027. The open items are in `task.md`.

- **Bookings on the server** went live with pull request 3, merged on the owner's word before the four settings below were in.
- **Waiting on the owner**: `ADMIN_PASSCODE`, `BREVO_API_KEY`, `BOOKING_EMAIL_FROM` and `BOOKING_EMAIL_TO` in Vercel. Without them nobody can sign in to Admin, so the schedule stays empty and takes no bookings. Inquiries are saved in the database, but nobody is emailed.
- **Tested on the preview with the real database**: the schedule, a booking, the same form sent twice, a full session refused, an inquiry. The test data is removed.
- **Not tested yet**: the Admin sign-in and a real email. After the settings are in, redeploy production and test both.
