-- =============================================================================
-- MAAB TECH STUDIO — SUPABASE AUTH, VISITOR ACTIVITY & CONTACT SCHEMA
-- Only the studio owner (01.mabhusubhani@gmail.com) can SELECT any records.
-- =============================================================================

-- 1. Signed-In Visitor Activity Log (who signed in, what pages/samples they saw)
create table if not exists public.user_activity (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  event_type text not null default 'page_view', -- 'sign_in' | 'sign_up' | 'page_view' | 'sample_view' | 'section_view' | 'contact_submit'
  page_path text not null default '/',
  detail text,
  user_agent text,
  created_at timestamptz not null default now()
);

create index if not exists idx_user_activity_created_at on public.user_activity (created_at desc);
create index if not exists idx_user_activity_user_id on public.user_activity (user_id);

alter table public.user_activity enable row level security;

revoke all on public.user_activity from anon, authenticated;
grant insert, select on public.user_activity to authenticated;

-- Any authenticated user can log ONLY their own visit / sign-in event
drop policy if exists "Users can insert own activity" on public.user_activity;
create policy "Users can insert own activity"
  on public.user_activity
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

-- STRICT OWNER-ONLY READ: ONLY 01.mabhusubhani@gmail.com can read who signed in & what they viewed
drop policy if exists "Only studio owner can read activity" on public.user_activity;
create policy "Only studio owner can read activity"
  on public.user_activity
  for select
  to authenticated
  using (lower((select auth.jwt()) ->> 'email') = '01.mabhusubhani@gmail.com');


-- 2. Contact Enquiries Archive (mirrors contact emails inside the Owner Dashboard)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  name text not null,
  email text not null,
  service text not null,
  budget text,
  description text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_contact_messages_created_at on public.contact_messages (created_at desc);
create index if not exists idx_contact_messages_user_id on public.contact_messages (user_id);

alter table public.contact_messages enable row level security;

revoke all on public.contact_messages from anon, authenticated;
grant insert on public.contact_messages to anon, authenticated;
grant select on public.contact_messages to authenticated;

-- Anyone (signed in or guest) can submit a valid contact enquiry
drop policy if exists "Anyone can insert contact enquiry" on public.contact_messages;
create policy "Anyone can insert contact enquiry"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (
    length(trim(name)) > 0
    and length(trim(email)) > 0
    and length(trim(description)) > 0
    and (user_id is null or (select auth.uid()) = user_id)
  );

-- STRICT OWNER-ONLY READ: ONLY 01.mabhusubhani@gmail.com can read contact enquiries
drop policy if exists "Only studio owner can read contact messages" on public.contact_messages;
create policy "Only studio owner can read contact messages"
  on public.contact_messages
  for select
  to authenticated
  using (lower((select auth.jwt()) ->> 'email') = '01.mabhusubhani@gmail.com');
