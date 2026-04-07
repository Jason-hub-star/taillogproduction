-- ============================================================
-- Taillog Supabase Migration Draft
-- Multi-guardian access control + automation security hardening
-- Date: 2026-04-07
--
-- Purpose:
-- - Extend the current Taillog schema toward family/shared dog ownership
-- - Introduce membership-based RLS instead of single-owner access control
-- - Separate personal settings from dog-shared automation settings
-- - Prepare internal automation tables for queue/approval/audit flows
--
-- Notes:
-- - This is a draft for planning and review, not a final production migration.
-- - Adjust enum names, foreign keys, and existing columns to match the real schema.
-- - Keep service_role and any BYPASSRLS role server-side only.
-- ============================================================

create extension if not exists "uuid-ossp";

-- ============================================================
-- 1. Shared helper
-- ============================================================

create or replace function public.update_updated_at_column()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ============================================================
-- 2. Schemas
-- ============================================================

create schema if not exists private;
create schema if not exists api;

revoke all on schema private from public;
revoke all on all tables in schema private from public;
revoke all on all functions in schema private from public;

-- ============================================================
-- 3. Enums
-- ============================================================

do $$
begin
  if not exists (select 1 from pg_type where typname = 'guardian_role') then
    create type guardian_role as enum (
      'primary_guardian',
      'guardian',
      'viewer'
    );
  end if;
end $$;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'membership_status') then
    create type membership_status as enum (
      'pending',
      'active',
      'revoked',
      'left'
    );
  end if;
end $$;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'invite_status') then
    create type invite_status as enum (
      'pending',
      'accepted',
      'expired',
      'revoked'
    );
  end if;
end $$;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'automation_mode') then
    create type automation_mode as enum (
      'manual',
      'assisted',
      'auto'
    );
  end if;
end $$;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'agent_command_status') then
    create type agent_command_status as enum (
      'queued',
      'processing',
      'approved',
      'rejected',
      'completed',
      'failed',
      'expired'
    );
  end if;
end $$;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'approval_status') then
    create type approval_status as enum (
      'proposed',
      'approved',
      'rejected',
      'executed',
      'expired'
    );
  end if;
end $$;

-- ============================================================
-- 4. New shared-ownership tables
-- ============================================================

create table if not exists public.dog_memberships (
  id uuid primary key default uuid_generate_v4(),
  dog_id uuid not null references public.dogs(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  role guardian_role not null,
  status membership_status not null default 'pending',
  invited_by uuid references public.users(id) on delete set null,
  accepted_at timestamptz,
  revoked_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (dog_id, user_id)
);

create table if not exists public.dog_invites (
  id uuid primary key default uuid_generate_v4(),
  dog_id uuid not null references public.dogs(id) on delete cascade,
  email_or_phone text not null,
  invite_token text not null unique,
  role guardian_role not null,
  status invite_status not null default 'pending',
  expires_at timestamptz not null,
  accepted_by uuid references public.users(id) on delete set null,
  created_by uuid not null references public.users(id) on delete restrict,
  created_at timestamptz not null default now()
);

create table if not exists public.dog_notification_settings (
  id uuid primary key default uuid_generate_v4(),
  dog_id uuid not null unique references public.dogs(id) on delete cascade,
  shared_alerts_enabled boolean not null default true,
  approval_required_for_external_send boolean not null default true,
  automation_mode automation_mode not null default 'assisted',
  quiet_hours jsonb default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.agent_commands (
  id uuid primary key default uuid_generate_v4(),
  dog_id uuid not null references public.dogs(id) on delete cascade,
  actor_user_id uuid references public.users(id) on delete set null,
  actor_type text not null,
  command_type text not null,
  command_payload jsonb not null default '{}'::jsonb,
  idempotency_key text not null,
  status agent_command_status not null default 'queued',
  requires_approval boolean not null default false,
  dedupe_key text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (idempotency_key)
);

create table if not exists public.agent_runs (
  id uuid primary key default uuid_generate_v4(),
  command_id uuid not null references public.agent_commands(id) on delete cascade,
  dog_id uuid not null references public.dogs(id) on delete cascade,
  run_status text not null,
  attempt_count integer not null default 1,
  runner_name text,
  error_code text,
  error_message text,
  started_at timestamptz,
  finished_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.agent_approvals (
  id uuid primary key default uuid_generate_v4(),
  command_id uuid not null unique references public.agent_commands(id) on delete cascade,
  dog_id uuid not null references public.dogs(id) on delete cascade,
  status approval_status not null default 'proposed',
  requested_by uuid references public.users(id) on delete set null,
  approved_by uuid references public.users(id) on delete set null,
  approval_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default uuid_generate_v4(),
  actor_type text not null,
  actor_id uuid,
  action text not null,
  target_type text not null,
  target_id uuid,
  dog_id uuid references public.dogs(id) on delete set null,
  result_status text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists private.agent_reasoning_logs (
  id uuid primary key default uuid_generate_v4(),
  command_id uuid references public.agent_commands(id) on delete cascade,
  dog_id uuid references public.dogs(id) on delete cascade,
  source_stage text not null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists private.video_ingest_jobs (
  id uuid primary key default uuid_generate_v4(),
  dog_id uuid not null references public.dogs(id) on delete cascade,
  pose_session_id uuid references public.pose_sessions(id) on delete cascade,
  storage_path text not null,
  retention_until timestamptz,
  cleanup_status text not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ============================================================
-- 5. Compatibility bridge from single-owner model
-- ============================================================

-- Optional bridge column for convenience in app code.
alter table public.dogs
add column if not exists primary_guardian_user_id uuid references public.users(id) on delete set null;

-- Backfill primary guardians from the legacy owner column if present.
do $$
begin
  if exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'dogs'
      and column_name = 'user_id'
  ) then
    insert into public.dog_memberships (
      dog_id,
      user_id,
      role,
      status,
      invited_by,
      accepted_at
    )
    select
      d.id,
      d.user_id,
      'primary_guardian'::guardian_role,
      'active'::membership_status,
      d.user_id,
      now()
    from public.dogs d
    where d.user_id is not null
    on conflict (dog_id, user_id) do nothing;

    update public.dogs d
    set primary_guardian_user_id = d.user_id
    where d.primary_guardian_user_id is null
      and d.user_id is not null;
  end if;
end $$;

-- ============================================================
-- 6. Indexes
-- ============================================================

create index if not exists idx_dog_memberships_user_dog
  on public.dog_memberships (user_id, dog_id);

create index if not exists idx_dog_memberships_dog_status_role
  on public.dog_memberships (dog_id, status, role);

create index if not exists idx_dog_invites_dog_status
  on public.dog_invites (dog_id, status);

create index if not exists idx_behavior_analysis_dog_id
  on public.behavior_analysis (dog_id);

create index if not exists idx_reports_dog_id
  on public.reports (dog_id);

create index if not exists idx_pose_sessions_dog_id
  on public.pose_sessions (dog_id);

create index if not exists idx_agent_commands_dog_status
  on public.agent_commands (dog_id, status);

create index if not exists idx_agent_runs_command_id
  on public.agent_runs (command_id);

create index if not exists idx_agent_approvals_dog_status
  on public.agent_approvals (dog_id, status);

create index if not exists idx_audit_logs_dog_created_at
  on public.audit_logs (dog_id, created_at desc);

-- ============================================================
-- 7. updated_at triggers
-- ============================================================

drop trigger if exists trg_dog_memberships_updated_at on public.dog_memberships;
create trigger trg_dog_memberships_updated_at
before update on public.dog_memberships
for each row execute function public.update_updated_at_column();

drop trigger if exists trg_dog_notification_settings_updated_at on public.dog_notification_settings;
create trigger trg_dog_notification_settings_updated_at
before update on public.dog_notification_settings
for each row execute function public.update_updated_at_column();

drop trigger if exists trg_agent_commands_updated_at on public.agent_commands;
create trigger trg_agent_commands_updated_at
before update on public.agent_commands
for each row execute function public.update_updated_at_column();

drop trigger if exists trg_agent_approvals_updated_at on public.agent_approvals;
create trigger trg_agent_approvals_updated_at
before update on public.agent_approvals
for each row execute function public.update_updated_at_column();

drop trigger if exists trg_private_video_ingest_jobs_updated_at on private.video_ingest_jobs;
create trigger trg_private_video_ingest_jobs_updated_at
before update on private.video_ingest_jobs
for each row execute function public.update_updated_at_column();

-- ============================================================
-- 8. RLS helper functions
-- ============================================================

create or replace function private.is_active_dog_member(target_dog_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.dog_memberships dm
    where dm.dog_id = target_dog_id
      and dm.user_id = (select auth.uid())
      and dm.status = 'active'
  );
$$;

create or replace function private.has_dog_role(
  target_dog_id uuid,
  allowed_roles text[]
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.dog_memberships dm
    where dm.dog_id = target_dog_id
      and dm.user_id = (select auth.uid())
      and dm.status = 'active'
      and dm.role::text = any(allowed_roles)
  );
$$;

revoke all on function private.is_active_dog_member(uuid) from public;
revoke all on function private.has_dog_role(uuid, text[]) from public;
grant execute on function private.is_active_dog_member(uuid) to authenticated;
grant execute on function private.has_dog_role(uuid, text[]) to authenticated;

-- ============================================================
-- 9. RLS enablement
-- ============================================================

alter table public.dogs enable row level security;
alter table public.dog_env enable row level security;
alter table public.behavior_logs enable row level security;
alter table public.user_settings enable row level security;
alter table public.pose_sessions enable row level security;
alter table public.behavior_analysis enable row level security;
alter table public.reports enable row level security;
-- Enable these only after dog_id ownership columns are confirmed in the final schema:
-- alter table public.agent_notifications enable row level security;
-- alter table public.agent_logs enable row level security;

alter table public.dog_memberships enable row level security;
alter table public.dog_invites enable row level security;
alter table public.dog_notification_settings enable row level security;
alter table public.agent_commands enable row level security;
alter table public.agent_runs enable row level security;
alter table public.agent_approvals enable row level security;
alter table public.audit_logs enable row level security;

alter table public.dogs force row level security;
alter table public.dog_memberships force row level security;
alter table public.dog_invites force row level security;
alter table public.agent_commands force row level security;
alter table public.agent_approvals force row level security;

-- ============================================================
-- 10. Policies: dogs and dog-scoped data
-- ============================================================

drop policy if exists dogs_select_members on public.dogs;
create policy dogs_select_members
on public.dogs
for select
to authenticated
using (private.is_active_dog_member(id));

drop policy if exists dogs_update_guardians on public.dogs;
create policy dogs_update_primary_only
on public.dogs
for update
to authenticated
using (private.has_dog_role(id, array['primary_guardian']))
with check (private.has_dog_role(id, array['primary_guardian']));

drop policy if exists dog_env_select_members on public.dog_env;
create policy dog_env_select_members
on public.dog_env
for select
to authenticated
using (private.is_active_dog_member(dog_id));

drop policy if exists dog_env_update_guardians on public.dog_env;
create policy dog_env_update_guardians
on public.dog_env
for update
to authenticated
using (private.has_dog_role(dog_id, array['primary_guardian', 'guardian']))
with check (private.has_dog_role(dog_id, array['primary_guardian', 'guardian']));

-- Family usability note:
-- dog_env is intentionally left editable by guardian roles for day-to-day care.
-- If sensitive health fields are added later, split them into a separate
-- dog_health_sensitive table or protect them with narrower column/update paths.

drop policy if exists behavior_logs_select_members on public.behavior_logs;
create policy behavior_logs_select_members
on public.behavior_logs
for select
to authenticated
using (private.is_active_dog_member(dog_id));

drop policy if exists behavior_logs_insert_guardians on public.behavior_logs;
create policy behavior_logs_insert_guardians
on public.behavior_logs
for insert
to authenticated
with check (private.has_dog_role(dog_id, array['primary_guardian', 'guardian']));

drop policy if exists behavior_logs_update_guardians on public.behavior_logs;
create policy behavior_logs_update_guardians
on public.behavior_logs
for update
to authenticated
using (private.has_dog_role(dog_id, array['primary_guardian', 'guardian']))
with check (private.has_dog_role(dog_id, array['primary_guardian', 'guardian']));

-- Family usability note:
-- behavior_logs should remain writable by guardian roles so multiple caretakers
-- can record incidents, routines, and observations without routing everything
-- through the primary guardian.

drop policy if exists pose_sessions_select_members on public.pose_sessions;
create policy pose_sessions_select_members
on public.pose_sessions
for select
to authenticated
using (private.is_active_dog_member(dog_id));

drop policy if exists behavior_analysis_select_members on public.behavior_analysis;
create policy behavior_analysis_select_members
on public.behavior_analysis
for select
to authenticated
using (private.is_active_dog_member(dog_id));

drop policy if exists reports_select_members on public.reports;
create policy reports_select_members
on public.reports
for select
to authenticated
using (private.is_active_dog_member(dog_id));

-- Optional policies once final columns are locked:
-- drop policy if exists agent_notifications_select_members on public.agent_notifications;
-- create policy agent_notifications_select_members
-- on public.agent_notifications
-- for select
-- to authenticated
-- using (private.is_active_dog_member(dog_id));
--
-- drop policy if exists agent_logs_select_members on public.agent_logs;
-- create policy agent_logs_select_members
-- on public.agent_logs
-- for select
-- to authenticated
-- using (private.has_dog_role(dog_id, array['primary_guardian']));

-- ============================================================
-- 11. Policies: memberships and invites
-- ============================================================

drop policy if exists dog_memberships_select_visible on public.dog_memberships;
create policy dog_memberships_select_visible
on public.dog_memberships
for select
to authenticated
using (private.is_active_dog_member(dog_id));

drop policy if exists dog_memberships_insert_primary_only on public.dog_memberships;
create policy dog_memberships_insert_primary_only
on public.dog_memberships
for insert
to authenticated
with check (private.has_dog_role(dog_id, array['primary_guardian']));

drop policy if exists dog_memberships_update_self_or_primary on public.dog_memberships;
drop policy if exists dog_memberships_update_primary_only on public.dog_memberships;
create policy dog_memberships_update_primary_only
on public.dog_memberships
for update
to authenticated
using (private.has_dog_role(dog_id, array['primary_guardian']))
with check (private.has_dog_role(dog_id, array['primary_guardian']));

drop policy if exists dog_memberships_high_risk_update_mfa on public.dog_memberships;
create policy dog_memberships_high_risk_update_mfa
on public.dog_memberships
as restrictive
for update
to authenticated
using ((select auth.jwt()->>'aal') = 'aal2');

drop policy if exists dog_invites_select_primary_only on public.dog_invites;
create policy dog_invites_select_primary_only
on public.dog_invites
for select
to authenticated
using (private.has_dog_role(dog_id, array['primary_guardian']));

drop policy if exists dog_invites_insert_primary_only on public.dog_invites;
create policy dog_invites_insert_primary_only
on public.dog_invites
for insert
to authenticated
with check (private.has_dog_role(dog_id, array['primary_guardian']));

-- ============================================================
-- 12. Policies: settings
-- ============================================================

drop policy if exists user_settings_select_own on public.user_settings;
create policy user_settings_select_own
on public.user_settings
for select
to authenticated
using (user_id = (select auth.uid()));

drop policy if exists user_settings_update_own on public.user_settings;
create policy user_settings_update_own
on public.user_settings
for update
to authenticated
using (user_id = (select auth.uid()))
with check (user_id = (select auth.uid()));

drop policy if exists dog_notification_settings_select_members on public.dog_notification_settings;
create policy dog_notification_settings_select_members
on public.dog_notification_settings
for select
to authenticated
using (private.is_active_dog_member(dog_id));

drop policy if exists dog_notification_settings_update_guardians on public.dog_notification_settings;
create policy dog_notification_settings_update_primary_only
on public.dog_notification_settings
for update
to authenticated
using (private.has_dog_role(dog_id, array['primary_guardian']))
with check (private.has_dog_role(dog_id, array['primary_guardian']));

-- ============================================================
-- 13. Policies: automation tables
-- ============================================================

drop policy if exists agent_commands_select_member_summaries on public.agent_commands;
-- No direct authenticated SELECT on raw agent_commands.
-- Expose summaries via a read-only api view instead.

drop policy if exists agent_approvals_select_guardians on public.agent_approvals;
create policy agent_approvals_select_guardians
on public.agent_approvals
for select
to authenticated
using (private.has_dog_role(dog_id, array['primary_guardian', 'guardian']));

drop policy if exists agent_approvals_update_primary_only on public.agent_approvals;
create policy agent_approvals_update_primary_only
on public.agent_approvals
for update
to authenticated
using (private.has_dog_role(dog_id, array['primary_guardian']))
with check (private.has_dog_role(dog_id, array['primary_guardian']));

drop policy if exists audit_logs_select_members on public.audit_logs;
create policy audit_logs_select_members
on public.audit_logs
for select
to authenticated
using (
  dog_id is not null
  and private.has_dog_role(dog_id, array['primary_guardian', 'guardian'])
);

-- ============================================================
-- 14. Internal-only write strategy
-- ============================================================

-- Intentionally no authenticated INSERT/UPDATE policies for:
-- - public.behavior_analysis
-- - public.reports
-- - public.agent_commands (if API-only route is enforced)
-- - public.agent_runs
-- - public.audit_logs
--
-- Recommendation:
-- - Writes happen through FastAPI/worker using service_role on the server side
-- - Browser clients remain constrained to membership-safe reads and limited updates

-- ============================================================
-- 15. Read-only API view example
-- ============================================================

create or replace view api.my_dogs
with (security_invoker = true)
as
select
  d.id,
  d.name,
  d.breed,
  d.birth_date,
  d.sex,
  d.profile_image_url,
  d.created_at,
  d.updated_at
from public.dogs d
where private.is_active_dog_member(d.id);

create or replace view api.agent_command_summaries
with (security_invoker = true)
as
select
  ac.id,
  ac.dog_id,
  ac.actor_type,
  ac.command_type,
  ac.status,
  ac.requires_approval,
  ac.created_at,
  ac.updated_at
from public.agent_commands ac
where private.is_active_dog_member(ac.dog_id);
