# Harris Hockey Official Website & CMS

> **Project**: Harris Hockey Official Web Application, Scheduling & CMS Platform
> **Repo**: Private Repository (`cweinholtz@24buffalo.com`)
> **Live**: Local development on port 3000 (Vite)
> **Last Updated**: August 2026

---

## 1. Stack

| Layer | Technology |
|---|---|
| **Framework** | React 18 + TypeScript + Vite |
| **Styling** | Tailwind CSS (Athletic theme: Midnight Navy, Ice Blue, Silver) |
| **Icons** | Lucide React |
| **State / CMS** | React Context (`SiteContext`) + LocalStorage persistence + JSON backup engine |
| **Modals** | Accessible custom React modals (strictly adhering to `no-browser-dialogs.md`) |

---

## 2. Key Commands

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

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
│   └── SiteContext.tsx      # Master reactive state, conflict checking, and persistence
├── data/
│   └── initialData.ts       # Initial program specifications from website template.docx
├── types/
│   └── index.ts             # Complete TypeScript interfaces
├── utils/
│   └── videoUtils.ts        # Smart YouTube, Vimeo, and MP4 video parser
├── App.tsx
├── index.css
└── main.tsx
```

---

## 4. Admin Portal & Passcode

- **Access Point**: Shield / Lock icon in the header / footer or direct trigger in UI.
- **Default Passcode**: `hockey2026` (customizable inside Admin settings).
- **Core Admin Features**:
  1. **Calendar & Slots**: Month, Week, and Table agenda views with capacity tracking.
  2. **1-Click Batch Recurring Clinic Generator**: Generate multi-week clinic series in 1 click.
  3. **1-Click Slot Duplicator**: Clone existing sessions to new dates with preserved pricing/rink presets.
  4. **Roster Attendance Exporter**: Print or copy full player lists for rink check-in.
  5. **Video Manager**: Live paste YouTube (shorts/standard), Vimeo, or MP4 URLs with auto-parser and live preview.
  6. **Program & Pricing Editor**: Edit all 6 programs, bullet points, and pricing without code changes.
  7. **Inquiries Inbox**: Manage custom booking requests.
  8. **1-Click Backup / Restore**: Export and restore JSON backups anytime.

---

## 5. Security & Code Conventions

1. **No Browser Dialogs Rule**: NEVER use `window.confirm()`, `window.alert()`, or `window.prompt()`. Always use custom React modal components (`ConfirmModal`, etc.).
2. **Conflict-Free Scheduling**: Slot bookings strictly validate remaining spots against `maxCapacity` and prevent overlapping reservations.
3. **Responsive Mobile-First**: Coaches can manage rosters, attendance, and open slots from their smartphone at the rink.
