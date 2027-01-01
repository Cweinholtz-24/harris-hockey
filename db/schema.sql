-- Harris Hockey: everything the site saves on the server.
-- Safe to run again: it only adds what is missing.

create table if not exists schedule_slots (
  id            uuid primary key default gen_random_uuid(),
  program_id    text not null,
  program_title text not null,
  date          date not null,
  start_time    text not null,
  end_time      text not null,
  location      text not null,
  instructor    text not null default '',
  max_capacity  integer not null check (max_capacity between 1 and 100),
  single_price  numeric(8,2) not null check (single_price >= 0),
  double_price  numeric(8,2) check (double_price >= 0),
  session_type  text not null check (session_type in ('single', 'double', 'private', 'team')),
  age_group     text not null default '',
  notes         text not null default '',
  is_locked     boolean not null default false,
  created_at    timestamptz not null default now()
);
create index if not exists schedule_slots_date_idx on schedule_slots (date);

create table if not exists bookings (
  id                 uuid primary key default gen_random_uuid(),
  -- Made by the browser once per form, so a repeated send is the same booking.
  request_id         uuid not null unique,
  slot_id            uuid not null references schedule_slots (id) on delete cascade,
  player_name        text not null,
  player_age         integer not null,
  player_level       text not null,
  parent_name        text not null,
  parent_email       text not null,
  parent_phone       text not null,
  session_choice     text not null check (session_choice in ('single', 'double', 'standard')),
  price              numeric(8,2) not null,
  notes              text not null default '',
  waiver_accepted_at timestamptz not null,
  created_at         timestamptz not null default now()
);
create index if not exists bookings_slot_idx on bookings (slot_id);

create table if not exists inquiries (
  id                 uuid primary key default gen_random_uuid(),
  request_id         uuid not null unique,
  name               text not null,
  email              text not null,
  phone              text not null,
  program_interest   text not null,
  preferred_location text not null,
  player_age_level   text not null,
  message            text not null default '',
  status             text not null default 'New' check (status in ('New', 'Contacted', 'Booked', 'Archived')),
  created_at         timestamptz not null default now()
);

-- Signed-in Admin browsers. Only a hash of the cookie is kept.
create table if not exists admin_sessions (
  token_hash text primary key,
  expires_at timestamptz not null
);

-- Counts tries per address (hashed), for the limits on sign-in and on the public forms.
create table if not exists rate_events (
  kind text not null,
  who  text not null,
  at   timestamptz not null default now()
);
create index if not exists rate_events_idx on rate_events (kind, who, at);
