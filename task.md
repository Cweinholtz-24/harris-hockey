# 🏒 Harris Hockey — Website Task Board

> **Project**: Harris Hockey Official Website, CMS & Interactive Booking Schedule
> **Stack**: React (Vite) + TypeScript + Tailwind CSS + Lucide Icons + Vercel Functions + PostgreSQL (Neon)
> **Inspiration**: [Pro Performance Hockey Club](https://properformancehockeyclub.com/)
> **Content Source**: [website template.docx](file:///C:/Users/cwein/OneDrive/Documents/Downloads/website%20template.docx)
> **Logo**: `image1.png` (HH Harris Hockey Emblem)
> **Live Site**: [https://harris-hockey.vercel.app](https://harris-hockey.vercel.app)
> **GitHub**: [https://github.com/Cweinholtz-24/harris-hockey](https://github.com/Cweinholtz-24/harris-hockey)
> **Workflows Active**: `task-management.md`, `no-browser-dialogs.md`, `git-accounts.md`, `google-auth.md`, `handoff-doc.md`, `security-soc.md`

---

## 📋 To Do

### 🚀 Sprint 2: Supabase Cloud Backend, Coach Auth & Production Automation

| # | Item | Priority | Notes |
|---|------|----------|-------|
| 35 | [/] Move programs, videos, reviews, banner and site settings to the server | High | Schedule, bookings and inquiries are done (see Completed). These are still saved only in the browser they are edited in |
| 36 | [ ] Live slot counts on an open page (was: Supabase Realtime) | Low | Counts are at most a minute old on load, and the server refuses a full session |
| 37 | [ ] A sign-in per coach for 5 coaches (was: Supabase Auth) | Medium | Today all coaches share one passcode, checked by the server |
| 38 | [ ] Integrate Stripe Checkout / Elements for instant online clinic card & Apple Pay payments (Tier 2) | High | $30 single / $50 double direct charge |
| 39 | [/] Email confirmations to parents with `.ics` calendar invites (Tier 2) | Medium | The coach alert is done (Brevo). Parents get no email yet |
| 40 | [ ] Connect custom domain (`harrishockey.com`) on Vercel with SSL | Medium | Final DNS verification |
| 41 | [ ] A "Double / back-to-back" booking takes a spot in one session only | Medium | The second session of the pair is not counted; the coach's email says "double" |
| 49 | [/] Add the four settings in Vercel, redeploy, then test the Admin sign-in and a real email | High | Waiting on the owner for `ADMIN_PASSCODE`, `BREVO_API_KEY`, `BOOKING_EMAIL_FROM` and `BOOKING_EMAIL_TO`. Until then Admin is closed, the schedule is empty, and inquiries are saved but not emailed |
| 50 | [ ] Give previews a database of their own | High | In Vercel: Storage, the database, Projects, Update Project Connection, tick Preview only |
| 52 | [ ] 🔐 Security headers, a daily idle sign-out and a log of Admin changes (`security-soc.md`) | Medium | Admin stays signed in for 7 days today |
| 53 | [ ] 🔧 Update Vite and the other build tools | Medium | `npm audit` lists 4 known problems, none in what the live site runs |

---

## ✅ Completed

<details>
<summary>Sprint 2, part 1: Bookings reach the coach, passcode out of the code (January 2027)</summary>

> Bookings, inquiries and the schedule used to stay in each visitor's own browser, and the Admin passcode was in this public repository. Live since January 1, 2027 (pull request 3); the coach's sign-in and emails wait for item 49.

- [x] 34. Server and database client (`server/db.ts`). Neon PostgreSQL instead of Supabase: the owner chose it on January 1, 2027.
- [x] 42. 🔐 Admin passcode checked by the server (`ADMIN_PASSCODE` in Vercel), with sign-in sessions and a limit on tries; the old one removed from the code and the docs.
- [x] 43. ✨ Schedule, bookings and inquiries saved on the server (`db/schema.sql`, `api/`); sample sessions and sample players removed.
- [x] 44. ✨ Email to the coach for each booking and inquiry (Brevo).
- [x] 45. 🐛 The site no longer says "confirmed" or "received" when nothing was saved.
- [x] 46. ✨ Remove a booking from the roster, which opens the spot again.
- [x] 47. 🔌 Neon database connected in Vercel and its tables created (January 1, 2027).
- [x] 48. 🔧 Tested on the preview with the real database: a booking, the same form twice, a full session refused, an inquiry (January 1, 2027).
- [x] 51. 🔧 Test data removed before going live: "TEST session, please ignore" with its 3 bookings, and 1 inquiry (January 1, 2027).

</details>

<details>
<summary>Sprint 1: Harris Hockey Official Website, Dynamic Schedule, Clinic Registration & CMS Admin Portal (Completed 2026-08-25)</summary>

### 🏗️ Project Architecture & Setup
- [x] 1. Initialize React + Vite + TypeScript + Tailwind CSS project with fast HMR.
- [x] 2. Setup asset pipeline, logo, hockey theme colors, fonts (`Rubik`, `Inter`), and custom glow styling.
- [x] 3. Create initial `CLAUDE.md` project handoff documentation following `handoff-doc.md`.
- [x] 4. Implement custom UI modal system (`ConfirmModal`, `InquiryModal`, `VideoPlayerModal`, `SlotRegistrationModal`, `RosterModal`, `WaiverModal`) strictly adhering to `no-browser-dialogs.md` (zero native dialogs).

### ⚡ Admin Efficiency & Duplication-Reduction Engine
- [x] 5. Bulk / Recurring Clinic & Slot Generator (1-click creation of multi-week series).
- [x] 6. Slot Duplication & Rink Presets (1-click clone existing session + quick-pick venues like Hyde Park & Pelittera's).
- [x] 7. 1-Click Roster Print & Mobile Check-In Sheet (formatted for coach check-in on phone/tablet at the rink).
- [x] 8. Smart Video Embed Parser (auto-parses YouTube shorts/standard/embed, Vimeo, and direct MP4 URLs).

### 📅 Scheduling Engine, Clinic Capacity & Conflict Prevention
- [x] 9. Data model for Schedule Slots, Clinic Capacities, Single ($30) / Double ($50) pricing, & Rosters.
- [x] 10. Conflict Prevention & Live Capacity Tracking Logic (auto-locks sold-out clinics and booked 1-on-1 slots).
- [x] 11. Public Interactive Schedule & Slot Selector Component (real-time spot counters, date/rink filters, single/double selection).
- [x] 12. Slot Registration Flow & Instant Confirmation Modal (player/parent info, skill tier, waiver acknowledgment, receipt).

### ⚙️ Backend & Admin Content & Schedule Management (CMS)
- [x] 13. Secure Admin Portal (`/admin` / navbar shield) with passcode authentication (passcode moved to the server in Sprint 2).
- [x] 14. Admin Interactive Calendar View & Roster Inspector (Agenda, Table, and 1-click printable rosters).
- [x] 15. Program Content & Pricing Editor (live editing of text, pricing, locations, and feature bullet points).
- [x] 16. Video Manager with Live Preview (hero video, service teasers, and categorized drill gallery).
- [x] 17. Announcements, Testimonials & Inquiries Inbox (real-time management of banner, reviews, and booking inquiries).
- [x] 18. Backup, Export/Import & Data Persistence (1-click JSON backup/restore and local storage persistence).

### ⭐ Public Website Sections & Features
- [x] 19. Top Announcement Bar & Sticky Navigation Header (responsive menu, mobile drawer, social links).
- [x] 20. Dynamic Hero Section (high-energy headline, subtext, CTA buttons, video modal trigger).
- [x] 21. Core Philosophy & Training Highlights Ticker (continuous marquee of Coach Harris's core mantras).
- [x] 22. All 6 Available Programs Showcase (Private, Small Group, Clinics, Video Analysis, Off-Ice, Team).
- [x] 23. Interactive Live Schedule Section (direct on-page schedule viewer with instant booking triggers).
- [x] 24. Training Footage Showcase & Video Player System (dynamic category tabs and responsive video modal).
- [x] 25. Facilities & Locations Interactive Section (Hyde Park Ice Pavilion, Pelittera's Fitness, Home setups, All area rinks).
- [x] 26. Interactive Testimonials Section (Player, Coach, and Family reviews with filters).
- [x] 27. General Inquiry & Contact Modal (custom inquiries, team quotes, video analysis requests).
- [x] 28. Rich Footer & Legal / Liability Waiver Modal (`security-soc.md` compliant).

### 🎨 Polish & Verification
- [x] 29. Responsive design audit (Desktop, Tablet, Mobile) with high-contrast dark theme and ice cyan glow.
- [x] 30. Conflict prevention & capacity cap verification (verified live spot decrements and single/double session rates).
- [x] 31. Cross-browser dialog check (verified zero instances of native `alert`, `confirm`, `prompt`).
- [x] 32. Build, lint, and end-to-end testing (clean TypeScript & Vite production build).
- [x] 33. Update `CLAUDE.md` handoff documentation following `handoff-doc.md`.
- [x] 34. Deploy to Vercel production at `https://harris-hockey.vercel.app` with GitHub automated CI/CD.
- [x] 35. Update clean high-res logo emblem asset and enlarge across Navbar, Hero, and Footer.

</details>
