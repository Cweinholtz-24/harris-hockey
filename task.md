# 🏒 Harris Hockey — Website Task Board

> **Project**: Harris Hockey Official Website, CMS & Interactive Booking Schedule
> **Stack**: React (Vite) + TypeScript + Tailwind CSS + Lucide Icons
> **Inspiration**: [Pro Performance Hockey Club](https://properformancehockeyclub.com/)
> **Content Source**: [website template.docx](file:///C:/Users/cwein/OneDrive/Documents/Downloads/website%20template.docx)
> **Logo**: `image1.png` (HH Harris Hockey Emblem)
> **Workflows Active**: `task-management.md`, `no-browser-dialogs.md`, `git-accounts.md`, `google-auth.md`, `handoff-doc.md`, `security-soc.md`

---

## 📋 To Do

### 🏗️ Project Architecture & Setup

| # | Item | Priority | Notes |
|---|------|----------|-------|
| 1 | [/] Initialize React + Vite + TypeScript + Tailwind CSS project | High | Clean modern build with fast HMR |
| 2 | [/] Setup asset pipeline, logo, hockey theme colors, fonts, and icons | High | Navy, ice blue, slate, white, high-contrast dark accents |
| 3 | [/] Create initial `CLAUDE.md` project handoff documentation following `handoff-doc.md` | High | Project onboarding reference at root |
| 4 | [/] Implement custom UI modal system (`ConfirmModal`, `InquiryModal`, `VideoPlayerModal`, `SlotRegistrationModal`, `RosterModal`, `WaiverModal`) strictly adhering to `no-browser-dialogs.md` | High | Zero browser-native dialogs |

---

### ⚡ Admin Efficiency & Duplication-Reduction Engine

| # | Item | Priority | Notes |
|---|------|----------|-------|
| 5 | [ ] Bulk / Recurring Clinic & Slot Generator | High | 1-click creation of weekly series (e.g. 8-week clinics) |
| 6 | [ ] Slot Duplication & Rink Presets | High | 1-click clone existing session + quick-pick venues (Hyde Park, Pelittera's) |
| 7 | [ ] 1-Click Roster Print & Mobile Check-In Sheet | High | Formatted for quick coach check-in on phone/tablet at the rink |
| 8 | [ ] Smart Video Embed Parser | High | Auto-parses YouTube (shorts/standard/embed), Vimeo, MP4 URLs without manual embed code |

---

### 📅 Scheduling Engine, Clinic Capacity & Conflict Prevention

| # | Item | Priority | Notes |
|---|------|----------|-------|
| 9 | [ ] Data model for Schedule Slots, Clinic Capacities, Single/Double pricing, & Rosters | High | Supports custom max participant caps per clinic date |
| 10 | [ ] Conflict Prevention & Live Capacity Tracking Logic | High | Auto-locks sold-out clinics and booked 1-on-1 slots |
| 11 | [ ] Public Interactive Schedule & Slot Selector Component | High | Real-time spot counters ("4 of 16 spots left"), date/rink filters, single/double clinic registration |
| 12 | [ ] Slot Registration Flow & Instant Confirmation Modal | High | Player/Parent details, level, single/double selection, terms agreement, receipt |

---

### ⚙️ Backend & Admin Content & Schedule Management (CMS)

| # | Item | Priority | Notes |
|---|------|----------|-------|
| 13 | [ ] Secure Admin Portal (`/admin`) with authentication & security compliance (`security-soc.md`) | High | Passcode protected, mobile-friendly athletic dashboard |
| 14 | [ ] Admin Interactive Calendar View & Roster Inspector | High | Month grid, Week timeline, Day agenda, and Master Registrations table |
| 15 | [ ] Program Content & Pricing Editor | High | Edit text, pricing, locations, and feature bullet points |
| 16 | [ ] Video Manager with Live Preview | High | Edit hero video, service video loops, and training video gallery |
| 17 | [ ] Announcements, Testimonials & Inquiries Inbox | Medium | Real-time management of banner, reviews, and general inquiries |
| 18 | [ ] Backup, Export/Import & Data Persistence | Medium | 1-click JSON backup/sync for slots, bookings, and content |

---

### ⭐ Public Website Sections & Features

| # | Item | Priority | Notes |
|---|------|----------|-------|
| 19 | [ ] Top Announcement Bar & Sticky Navigation Header | High | Responsive menu, mobile drawer, social links, CMS-driven |
| 20 | [ ] Dynamic Hero Section | High | High-energy headline, subtext, CTA buttons, CMS-driven video backdrop |
| 21 | [ ] Core Philosophy & Training Highlights Banner | Medium | Impactful hockey development stats and motivational mottos |
| 22 | [ ] All 6 Available Programs Showcase (Card & Grid View with Video Teasers) | High | CMS-driven Private, Small Group, Clinics, Video Analysis, Off-Ice, Team |
| 23 | [ ] Interactive Live Schedule Section | High | Direct on-page schedule viewer with instant booking triggers |
| 24 | [ ] Training Footage Showcase & Video Player System | High | Dynamic category tabs and responsive video modal player |
| 25 | [ ] Facilities & Locations Interactive Section | Medium | Hyde Park Ice Pavilion, Pelittera's Fitness, Home setups, All area rinks |
| 26 | [ ] Interactive Testimonials Section | Medium | Player, Coach, and Family reviews with filters |
| 27 | [ ] General Inquiry & Contact Modal | Medium | For custom inquiries, team quotes, and video submissions |
| 28 | [ ] Rich Footer & Legal / Liability Waiver Modal (`security-soc.md` compliant) | Medium | Complete social links, fast navigation, hours, contact info, waiver modal |

---

### 🎨 Polish & Verification

| # | Item | Priority | Notes |
|---|------|----------|-------|
| 29 | [ ] Responsive design audit (Desktop, Tablet, Mobile) | High | Seamless mobile UX for calendar, slot picker, and admin check-in |
| 30 | [ ] Conflict prevention & capacity cap verification | High | Verify clinic auto-lock at max capacity and single/double session calculation |
| 31 | [ ] Cross-browser dialog check (grep for alert, confirm, prompt) | High | 100% compliance with `no-browser-dialogs.md` |
| 32 | [ ] Build, lint, and end-to-end testing | High | Vite production build & interactive schedule verification |
| 33 | [ ] Update `CLAUDE.md` handoff documentation following `handoff-doc.md` | High | Ensure complete handoff doc accuracy |

---
---

## ✅ Completed

*(Sprint history will be recorded here)*
