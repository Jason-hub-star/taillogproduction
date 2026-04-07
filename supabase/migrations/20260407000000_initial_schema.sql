-- ============================================================
-- Taillog Initial Schema Migration
-- Date: 2026-04-07
--
-- 전체 앱 스키마 한방 마이그레이션 (Phase 4~10 커버)
-- 빈 테이블은 비용 0 — supabase gen types로 전체 타입 확보
--
-- 설계 원칙:
--   PK: gen_random_uuid() (pg_uuidv7 미지원)
--   Auth: profiles 테이블 → auth.users(id) FK
--   RLS: (select auth.uid()) 래핑 (94.97% 성능 향상)
--   Helper: private 스키마 security definer 함수
--   JSONB: 가변 필드만, 쿼리 대상은 정규 컬럼
-- ============================================================

-- ============================================================
-- 0. Extensions
-- ============================================================

create extension if not exists "uuid-ossp" with schema extensions;
create extension if not exists "pgcrypto" with schema extensions;
create extension if not exists "moddatetime" with schema extensions;

-- ============================================================
-- 1. Schemas
-- ============================================================

create schema if not exists private;
create schema if not exists api;

revoke all on schema private from public;
revoke all on schema private from anon;
revoke all on schema private from authenticated;

-- ============================================================
-- 2. Shared helpers
-- ============================================================

create or replace function private.set_updated_at()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ============================================================
-- 3. Enum types
-- ============================================================

create type public.dog_sex as enum (
  'male', 'female', 'male_neutered', 'female_neutered'
);

create type public.guardian_role as enum (
  'primary_guardian', 'guardian', 'viewer'
);

create type public.membership_status as enum (
  'pending', 'active', 'revoked', 'left'
);

create type public.invite_status as enum (
  'pending', 'accepted', 'expired', 'revoked'
);

create type public.automation_mode as enum (
  'manual', 'assisted', 'auto'
);

create type public.analysis_status as enum (
  'queued', 'processing', 'completed', 'failed'
);

create type public.analysis_result_status as enum (
  'normal', 'caution', 'risk'
);

create type public.agent_command_status as enum (
  'queued', 'processing', 'approved', 'rejected',
  'completed', 'failed', 'expired'
);

create type public.approval_status as enum (
  'proposed', 'approved', 'rejected', 'executed', 'expired'
);

-- ============================================================
-- 4. Core tables
-- ============================================================

-- 4.1 profiles — auth.users 확장
-- Supabase 공식 권장 패턴: auth.users(id)를 PK로 참조
-- 기존 문서의 "users" 테이블 역할
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  onboarding_completed boolean not null default false,
  onboarding_completed_at timestamptz,
  timezone varchar(50) not null default 'Asia/Seoul',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
comment on table public.profiles is '사용자 프로필. auth.users 확장. 문서상 "users" 역할.';

-- 새 유저 가입 시 자동 profiles row 생성
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    new.raw_user_meta_data ->> 'avatar_url'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 4.2 dogs — 강아지 기본 정보
create table public.dogs (
  id uuid primary key default gen_random_uuid(),
  name varchar(100) not null,
  breed varchar(100),
  birth_date date,
  sex public.dog_sex,
  weight_kg numeric(5,2),
  profile_image_url text,
  -- 편의 브릿지 컬럼 (권한 판정 기준은 dog_memberships)
  primary_guardian_user_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
comment on table public.dogs is '강아지 기본 정보. primary_guardian_user_id는 편의 컬럼, 권한 진실값은 dog_memberships.';

-- 4.3 dog_env — 생활환경 (온보딩 3단계)
create table public.dog_env (
  id uuid primary key default gen_random_uuid(),
  dog_id uuid not null unique references public.dogs(id) on delete cascade,
  -- 온보딩 Step 2: 행동
  primary_concerns text[] default '{}',
  behavior_severity text check (behavior_severity in ('mild', 'moderate', 'severe')),
  triggers jsonb default '[]'::jsonb,
  -- 온보딩 Step 3: 환경
  living_type text check (living_type in ('apartment', 'house', 'villa', 'other')),
  household_size integer,
  alone_hours_per_day numeric(4,1),
  has_yard boolean default false,
  other_pets jsonb default '[]'::jsonb,
  -- 건강
  health_conditions jsonb default '[]'::jsonb,
  medications jsonb default '[]'::jsonb,
  -- 성격/활동
  temperament_tags text[] default '{}',
  energy_level text check (energy_level in ('low', 'medium', 'high', 'very_high')),
  exercise_minutes_daily integer,
  -- 훈련 이력
  past_training jsonb default '{}'::jsonb,
  -- 확장 메타 (심화 survey용)
  extended_meta jsonb default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
comment on table public.dog_env is '강아지 생활환경. 온보딩 2~3단계 + 심화 survey 데이터.';

-- 4.4 dog_memberships — 멀티-guardian 권한 진실값
create table public.dog_memberships (
  id uuid primary key default gen_random_uuid(),
  dog_id uuid not null references public.dogs(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role public.guardian_role not null,
  status public.membership_status not null default 'active',
  invited_by uuid references public.profiles(id) on delete set null,
  accepted_at timestamptz,
  revoked_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (dog_id, user_id)
);
comment on table public.dog_memberships is '강아지-사용자 권한 진실값. 모든 접근 제어의 기준.';

-- 4.5 user_settings — 개인 설정
create table public.user_settings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles(id) on delete cascade,
  notification_enabled boolean not null default true,
  notification_pref jsonb default '{}'::jsonb,
  ai_persona jsonb default '{}'::jsonb,
  language varchar(10) default 'ko',
  marketing_agreed boolean default false,
  marketing_agreed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
comment on table public.user_settings is '사용자 개인 설정. 본인만 조회/수정.';

-- ============================================================
-- 5. Behavior & Analysis tables
-- ============================================================

-- 5.1 behavior_logs — 행동 기록
create table public.behavior_logs (
  id uuid primary key default gen_random_uuid(),
  dog_id uuid not null references public.dogs(id) on delete cascade,
  recorded_by uuid references public.profiles(id) on delete set null,
  is_quick_log boolean default false,
  -- ABC 모델
  antecedent text,
  behavior text,
  consequence text,
  -- 심각도
  intensity integer check (intensity between 1 and 10),
  duration_seconds integer,
  -- 분류
  behavior_type text,
  tags text[] default '{}',
  notes text,
  occurred_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
comment on table public.behavior_logs is '행동 기록. ABC 모델 기반. guardian 이상 작성 가능.';

-- 5.2 pose_sessions — 포즈 분석 세션
create table public.pose_sessions (
  id uuid primary key default gen_random_uuid(),
  dog_id uuid not null references public.dogs(id) on delete cascade,
  uploaded_by uuid references public.profiles(id) on delete set null,
  -- 영상 메타
  video_storage_path text,
  video_duration_seconds numeric(8,2),
  frame_count integer,
  file_size_bytes bigint,
  -- 분석 상태
  status public.analysis_status not null default 'queued',
  error_message text,
  -- 모델 정보
  model_version text,
  processing_started_at timestamptz,
  processing_completed_at timestamptz,
  processing_duration_ms integer,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
comment on table public.pose_sessions is '2-pass 파이프라인 Pass 1 입력. 영상 → 포즈 추출.';

-- 5.3 pose_keypoints — 프레임별 키포인트
create table public.pose_keypoints (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.pose_sessions(id) on delete cascade,
  frame_number integer not null,
  timestamp_ms integer not null,
  -- 키포인트 데이터: [{name, x, y, confidence}, ...]
  keypoints jsonb not null,
  overall_confidence numeric(5,4),
  created_at timestamptz not null default now()
);
comment on table public.pose_keypoints is '프레임별 강아지 관절 좌표. Pass 1 산출물.';

-- 5.4 muscle_analysis — 근육/자세 분석
create table public.muscle_analysis (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.pose_sessions(id) on delete cascade,
  dog_id uuid not null references public.dogs(id) on delete cascade,
  -- 핵심 점수 (0~100)
  stress_score numeric(5,2),
  activity_score numeric(5,2),
  stability_score numeric(5,2),
  symmetry_score numeric(5,2),
  -- 상세 분석
  muscle_groups jsonb default '[]'::jsonb,
  detailed_scores jsonb default '{}'::jsonb,
  model_version text,
  created_at timestamptz not null default now()
);
comment on table public.muscle_analysis is '근육/자세 점수. Pass 1 산출물.';

-- 5.5 behavior_analysis — 행동 분석 결과 (API 계약 9요소)
create table public.behavior_analysis (
  id uuid primary key default gen_random_uuid(),
  dog_id uuid not null references public.dogs(id) on delete cascade,
  pose_session_id uuid references public.pose_sessions(id) on delete set null,
  -- 9요소 시작
  -- 1. status
  result_status public.analysis_result_status not null default 'normal',
  -- 2. summary
  summary text,
  -- 3. scores: {stress: {value, label, trend}, activity: {...}, stability: {...}}
  scores jsonb not null default '{}'::jsonb,
  -- 4. behavior_tags
  behavior_tags text[] default '{}',
  -- 5. risk_flags: [{level, description, evidence_ref}]
  risk_flags jsonb default '[]'::jsonb,
  -- 6. evidence: {representative_frames: [...], key_moments: [...]}
  evidence jsonb default '{}'::jsonb,
  -- 7. coaching_preview
  coaching_preview text,
  -- 8. training_recommendation: {curriculum_id, reason, priority}
  training_recommendation jsonb default '{}'::jsonb,
  -- 9. alert_draft: {type, severity, message, suggested_actions}
  alert_draft jsonb,
  -- 메타
  analysis_model_version text,
  processing_duration_ms integer,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
comment on table public.behavior_analysis is '행동 분석 최종 결과. API-CONTRACTS.md 9요소 계약. Pass 2 산출물.';

-- 5.6 reports — 리포트 출력
create table public.reports (
  id uuid primary key default gen_random_uuid(),
  dog_id uuid not null references public.dogs(id) on delete cascade,
  analysis_id uuid references public.behavior_analysis(id) on delete set null,
  report_type text not null check (report_type in (
    'analysis_summary', 'weekly', 'monthly', 'custom'
  )),
  title text,
  content jsonb not null default '{}'::jsonb,
  -- 공유
  share_token text unique,
  shared_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);
comment on table public.reports is '분석 리포트. 외부 공유(share_token) 지원.';

-- ============================================================
-- 6. Family & Settings tables
-- ============================================================

-- 6.1 dog_invites — 공동관리 초대
create table public.dog_invites (
  id uuid primary key default gen_random_uuid(),
  dog_id uuid not null references public.dogs(id) on delete cascade,
  email_or_phone text not null,
  invite_token text not null unique,
  role public.guardian_role not null,
  status public.invite_status not null default 'pending',
  expires_at timestamptz not null,
  accepted_by uuid references public.profiles(id) on delete set null,
  created_by uuid not null references public.profiles(id) on delete restrict,
  created_at timestamptz not null default now()
);
comment on table public.dog_invites is '가족 초대. primary_guardian만 생성 가능.';

-- 6.2 dog_notification_settings — 강아지 공용 자동화 설정
create table public.dog_notification_settings (
  id uuid primary key default gen_random_uuid(),
  dog_id uuid not null unique references public.dogs(id) on delete cascade,
  shared_alerts_enabled boolean not null default true,
  approval_required_for_external_send boolean not null default true,
  automation_mode public.automation_mode not null default 'assisted',
  quiet_hours jsonb default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
comment on table public.dog_notification_settings is '강아지 단위 공용 자동화/알림 설정. primary_guardian만 수정.';

-- ============================================================
-- 7. Notification tables
-- ============================================================

-- 7.1 agent_notifications — 자동화 알림
create table public.agent_notifications (
  id uuid primary key default gen_random_uuid(),
  dog_id uuid not null references public.dogs(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  notification_type text not null,
  title text not null,
  body text,
  data jsonb default '{}'::jsonb,
  read_at timestamptz,
  created_at timestamptz not null default now()
);
comment on table public.agent_notifications is '자동화 알림. user_id null = 해당 dog의 전체 멤버 대상.';

-- ============================================================
-- 8. Automation tables
-- ============================================================

-- 8.1 agent_commands — 자동화 요청 원본
create table public.agent_commands (
  id uuid primary key default gen_random_uuid(),
  dog_id uuid not null references public.dogs(id) on delete cascade,
  actor_user_id uuid references public.profiles(id) on delete set null,
  actor_type text not null,
  command_type text not null,
  command_payload jsonb not null default '{}'::jsonb,
  idempotency_key text not null unique,
  status public.agent_command_status not null default 'queued',
  requires_approval boolean not null default false,
  dedupe_key text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
comment on table public.agent_commands is '자동화 요청 원본. raw payload는 프론트 직접 노출 금지.';

-- 8.2 agent_runs — 실행 기록
create table public.agent_runs (
  id uuid primary key default gen_random_uuid(),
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
comment on table public.agent_runs is '자동화 실제 실행 기록.';

-- 8.3 agent_approvals — 승인 상태
create table public.agent_approvals (
  id uuid primary key default gen_random_uuid(),
  command_id uuid not null unique references public.agent_commands(id) on delete cascade,
  dog_id uuid not null references public.dogs(id) on delete cascade,
  status public.approval_status not null default 'proposed',
  requested_by uuid references public.profiles(id) on delete set null,
  approved_by uuid references public.profiles(id) on delete set null,
  approval_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
comment on table public.agent_approvals is '고위험 자동화 승인. primary_guardian만 승인/거절.';

-- 8.4 audit_logs — 감사 로그
create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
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
comment on table public.audit_logs is '사용자/워커/에이전트 감사로그. 파티셔닝 준비(created_at).';

-- ============================================================
-- 9. Private tables (프론트 비노출)
-- ============================================================

create table private.agent_reasoning_logs (
  id uuid primary key default gen_random_uuid(),
  command_id uuid references public.agent_commands(id) on delete cascade,
  dog_id uuid references public.dogs(id) on delete cascade,
  source_stage text not null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
comment on table private.agent_reasoning_logs is '자동화 판단 근거. 프론트 노출 금지.';

create table private.video_ingest_jobs (
  id uuid primary key default gen_random_uuid(),
  dog_id uuid not null references public.dogs(id) on delete cascade,
  pose_session_id uuid references public.pose_sessions(id) on delete cascade,
  storage_path text not null,
  retention_until timestamptz,
  cleanup_status text not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
comment on table private.video_ingest_jobs is '영상 수집/정리 작업. private bucket 기준.';

-- ============================================================
-- 10. Indexes
-- ============================================================

-- profiles
create index idx_profiles_onboarding on public.profiles (onboarding_completed)
  where onboarding_completed = false;

-- dogs
create index idx_dogs_primary_guardian on public.dogs (primary_guardian_user_id);

-- dog_memberships (RLS 핵심 — 모든 접근 제어 경유)
create index idx_dog_memberships_user_dog on public.dog_memberships (user_id, dog_id);
create index idx_dog_memberships_dog_status_role on public.dog_memberships (dog_id, status, role);
create index idx_dog_memberships_user_status on public.dog_memberships (user_id, status);
create unique index idx_dog_memberships_one_active_primary
  on public.dog_memberships (dog_id)
  where role = 'primary_guardian' and status = 'active';

-- dog_env
create index idx_dog_env_dog_id on public.dog_env (dog_id);

-- behavior_logs
create index idx_behavior_logs_dog_id on public.behavior_logs (dog_id);
create index idx_behavior_logs_dog_occurred on public.behavior_logs (dog_id, occurred_at desc);

-- pose_sessions
create index idx_pose_sessions_dog_id on public.pose_sessions (dog_id);
create index idx_pose_sessions_status on public.pose_sessions (status)
  where status in ('queued', 'processing');

-- pose_keypoints
create index idx_pose_keypoints_session on public.pose_keypoints (session_id, frame_number);

-- muscle_analysis
create index idx_muscle_analysis_session on public.muscle_analysis (session_id);
create index idx_muscle_analysis_dog on public.muscle_analysis (dog_id);

-- behavior_analysis
create index idx_behavior_analysis_dog on public.behavior_analysis (dog_id);
create index idx_behavior_analysis_dog_created on public.behavior_analysis (dog_id, created_at desc);
create index idx_behavior_analysis_session on public.behavior_analysis (pose_session_id);

-- reports
create index idx_reports_dog on public.reports (dog_id);
create index idx_reports_analysis on public.reports (analysis_id);
create index idx_reports_share_token on public.reports (share_token)
  where share_token is not null;

-- dog_invites
create index idx_dog_invites_dog_status on public.dog_invites (dog_id, status);
create index idx_dog_invites_token on public.dog_invites (invite_token);

-- agent_notifications
create index idx_agent_notifications_dog on public.agent_notifications (dog_id);
create index idx_agent_notifications_user_unread on public.agent_notifications (user_id, created_at desc)
  where read_at is null;

-- agent_commands
create index idx_agent_commands_dog_status on public.agent_commands (dog_id, status);
create index idx_agent_commands_idempotency on public.agent_commands (idempotency_key);
create unique index idx_agent_commands_id_dog on public.agent_commands (id, dog_id);

-- agent_runs
create index idx_agent_runs_command on public.agent_runs (command_id);

-- agent_approvals
create index idx_agent_approvals_dog_status on public.agent_approvals (dog_id, status);

-- audit_logs
create index idx_audit_logs_dog_created on public.audit_logs (dog_id, created_at desc);
create index idx_audit_logs_actor on public.audit_logs (actor_type, actor_id);

-- ============================================================
-- 11. updated_at triggers (moddatetime 확장 사용)
-- ============================================================

create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function private.set_updated_at();

create trigger trg_dogs_updated_at
  before update on public.dogs
  for each row execute function private.set_updated_at();

create trigger trg_dog_env_updated_at
  before update on public.dog_env
  for each row execute function private.set_updated_at();

create trigger trg_dog_memberships_updated_at
  before update on public.dog_memberships
  for each row execute function private.set_updated_at();

create trigger trg_user_settings_updated_at
  before update on public.user_settings
  for each row execute function private.set_updated_at();

create trigger trg_behavior_logs_updated_at
  before update on public.behavior_logs
  for each row execute function private.set_updated_at();

create trigger trg_pose_sessions_updated_at
  before update on public.pose_sessions
  for each row execute function private.set_updated_at();

create trigger trg_behavior_analysis_updated_at
  before update on public.behavior_analysis
  for each row execute function private.set_updated_at();

create trigger trg_dog_notification_settings_updated_at
  before update on public.dog_notification_settings
  for each row execute function private.set_updated_at();

create trigger trg_agent_commands_updated_at
  before update on public.agent_commands
  for each row execute function private.set_updated_at();

create trigger trg_agent_approvals_updated_at
  before update on public.agent_approvals
  for each row execute function private.set_updated_at();

create trigger trg_private_video_ingest_jobs_updated_at
  before update on private.video_ingest_jobs
  for each row execute function private.set_updated_at();

-- ============================================================
-- 12. RLS helper functions (private 스키마)
-- ============================================================

-- 12.1 active membership 확인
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

-- 12.2 특정 역할 확인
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

-- 함수 접근 제한
revoke all on function private.is_active_dog_member(uuid) from public;
revoke all on function private.has_dog_role(uuid, text[]) from public;
grant execute on function private.is_active_dog_member(uuid) to authenticated;
grant execute on function private.has_dog_role(uuid, text[]) to authenticated;

-- ============================================================
-- 13. RLS enablement
-- ============================================================

alter table public.profiles enable row level security;
alter table public.dogs enable row level security;
alter table public.dog_env enable row level security;
alter table public.dog_memberships enable row level security;
alter table public.user_settings enable row level security;
alter table public.behavior_logs enable row level security;
alter table public.pose_sessions enable row level security;
alter table public.pose_keypoints enable row level security;
alter table public.muscle_analysis enable row level security;
alter table public.behavior_analysis enable row level security;
alter table public.reports enable row level security;
alter table public.dog_invites enable row level security;
alter table public.dog_notification_settings enable row level security;
alter table public.agent_notifications enable row level security;
alter table public.agent_commands enable row level security;
alter table public.agent_runs enable row level security;
alter table public.agent_approvals enable row level security;
alter table public.audit_logs enable row level security;

-- FORCE RLS on sensitive tables (service_role도 정책 적용)
alter table public.dogs force row level security;
alter table public.dog_memberships force row level security;
alter table public.dog_invites force row level security;
alter table public.agent_commands force row level security;
alter table public.agent_approvals force row level security;

-- command child rows must stay dog-consistent with their parent command
alter table public.agent_runs
  add constraint fk_agent_runs_command_dog
  foreign key (command_id, dog_id)
  references public.agent_commands(id, dog_id)
  on delete cascade;

alter table public.agent_approvals
  add constraint fk_agent_approvals_command_dog
  foreign key (command_id, dog_id)
  references public.agent_commands(id, dog_id)
  on delete cascade;

-- ============================================================
-- 14. RLS Policies
-- ============================================================

-- ---- profiles ----
create policy profiles_select_own on public.profiles
  for select to authenticated
  using ((select auth.uid()) = id);

create policy profiles_update_own on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create policy profiles_insert_own on public.profiles
  for insert to authenticated
  with check ((select auth.uid()) = id);

-- ---- dogs ----
create policy dogs_select_members on public.dogs
  for select to authenticated
  using (private.is_active_dog_member(id));

create policy dogs_insert_authenticated on public.dogs
  for insert to authenticated
  with check (primary_guardian_user_id = (select auth.uid()));

create policy dogs_update_primary_only on public.dogs
  for update to authenticated
  using (private.has_dog_role(id, array['primary_guardian']))
  with check (private.has_dog_role(id, array['primary_guardian']));

-- ---- dog_env ----
create policy dog_env_select_members on public.dog_env
  for select to authenticated
  using (private.is_active_dog_member(dog_id));

create policy dog_env_insert_guardians on public.dog_env
  for insert to authenticated
  with check (private.has_dog_role(dog_id, array['primary_guardian', 'guardian']));

create policy dog_env_update_guardians on public.dog_env
  for update to authenticated
  using (private.has_dog_role(dog_id, array['primary_guardian', 'guardian']))
  with check (private.has_dog_role(dog_id, array['primary_guardian', 'guardian']));

-- ---- dog_memberships ----
create policy dog_memberships_select_visible on public.dog_memberships
  for select to authenticated
  using (private.is_active_dog_member(dog_id));

create policy dog_memberships_insert_primary_only on public.dog_memberships
  for insert to authenticated
  with check (private.has_dog_role(dog_id, array['primary_guardian']));

create policy dog_memberships_update_primary_only on public.dog_memberships
  for update to authenticated
  using (private.has_dog_role(dog_id, array['primary_guardian']))
  with check (private.has_dog_role(dog_id, array['primary_guardian']));

-- self-insert for onboarding: 새 강아지 등록 시 본인이 primary_guardian으로 등록
create policy dog_memberships_insert_self on public.dog_memberships
  for insert to authenticated
  with check (
    (select auth.uid()) = user_id
    and role = 'primary_guardian'
    and status = 'active'
    and exists (
      select 1
      from public.dogs d
      where d.id = dog_id
        and d.primary_guardian_user_id = (select auth.uid())
    )
    and not exists (
      select 1
      from public.dog_memberships dm
      where dm.dog_id = dog_id
        and dm.status = 'active'
    )
  );

-- ---- user_settings ----
create policy user_settings_select_own on public.user_settings
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy user_settings_insert_own on public.user_settings
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy user_settings_update_own on public.user_settings
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- ---- behavior_logs ----
create policy behavior_logs_select_members on public.behavior_logs
  for select to authenticated
  using (private.is_active_dog_member(dog_id));

create policy behavior_logs_insert_guardians on public.behavior_logs
  for insert to authenticated
  with check (private.has_dog_role(dog_id, array['primary_guardian', 'guardian']));

create policy behavior_logs_update_guardians on public.behavior_logs
  for update to authenticated
  using (private.has_dog_role(dog_id, array['primary_guardian', 'guardian']))
  with check (private.has_dog_role(dog_id, array['primary_guardian', 'guardian']));

-- ---- pose_sessions ----
create policy pose_sessions_select_members on public.pose_sessions
  for select to authenticated
  using (private.is_active_dog_member(dog_id));

-- INSERT는 API/worker (service_role)에서만
-- 클라이언트 직접 insert 필요 시 별도 정책 추가

-- ---- pose_keypoints ----
create policy pose_keypoints_select_members on public.pose_keypoints
  for select to authenticated
  using (
    private.is_active_dog_member(
      (select ps.dog_id from public.pose_sessions ps where ps.id = session_id)
    )
  );

-- ---- muscle_analysis ----
create policy muscle_analysis_select_members on public.muscle_analysis
  for select to authenticated
  using (private.is_active_dog_member(dog_id));

-- ---- behavior_analysis ----
create policy behavior_analysis_select_members on public.behavior_analysis
  for select to authenticated
  using (private.is_active_dog_member(dog_id));

-- ---- reports ----
create policy reports_select_members on public.reports
  for select to authenticated
  using (private.is_active_dog_member(dog_id));

-- 공유 토큰으로 비인증 접근 (share_token이 있을 때)
-- direct anon SELECT is intentionally blocked.
-- external sharing must go through a server route that performs an exact
-- share_token lookup and returns only the matched report snapshot.

-- ---- dog_invites ----
create policy dog_invites_select_primary on public.dog_invites
  for select to authenticated
  using (private.has_dog_role(dog_id, array['primary_guardian']));

create policy dog_invites_insert_primary on public.dog_invites
  for insert to authenticated
  with check (private.has_dog_role(dog_id, array['primary_guardian']));

-- ---- dog_notification_settings ----
create policy dog_notification_settings_select_members on public.dog_notification_settings
  for select to authenticated
  using (private.is_active_dog_member(dog_id));

create policy dog_notification_settings_update_primary on public.dog_notification_settings
  for update to authenticated
  using (private.has_dog_role(dog_id, array['primary_guardian']))
  with check (private.has_dog_role(dog_id, array['primary_guardian']));

create policy dog_notification_settings_insert_primary on public.dog_notification_settings
  for insert to authenticated
  with check (private.has_dog_role(dog_id, array['primary_guardian']));

-- ---- agent_notifications ----
create policy agent_notifications_select_members on public.agent_notifications
  for select to authenticated
  using (
    private.is_active_dog_member(dog_id)
    and (user_id is null or user_id = (select auth.uid()))
  );

-- ---- agent_commands ----
-- raw payload 직접 조회 금지 → api.agent_command_summaries 뷰 사용
-- service_role만 INSERT/UPDATE

-- ---- agent_approvals ----
create policy agent_approvals_select_guardians on public.agent_approvals
  for select to authenticated
  using (private.has_dog_role(dog_id, array['primary_guardian', 'guardian']));

create policy agent_approvals_update_primary on public.agent_approvals
  for update to authenticated
  using (private.has_dog_role(dog_id, array['primary_guardian']))
  with check (private.has_dog_role(dog_id, array['primary_guardian']));

-- ---- audit_logs ----
create policy audit_logs_select_guardians on public.audit_logs
  for select to authenticated
  using (
    dog_id is not null
    and private.has_dog_role(dog_id, array['primary_guardian', 'guardian'])
  );
-- INSERT는 service_role에서만

-- ---- agent_runs ----
create policy agent_runs_select_members on public.agent_runs
  for select to authenticated
  using (private.is_active_dog_member(dog_id));

-- ============================================================
-- 15. API Views (security_invoker = true)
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
  d.weight_kg,
  d.profile_image_url,
  d.created_at,
  d.updated_at,
  dm.role as my_role
from public.dogs d
join public.dog_memberships dm on dm.dog_id = d.id
  and dm.user_id = (select auth.uid())
  and dm.status = 'active';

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
comment on view api.agent_command_summaries is 'agent_commands의 요약 뷰. raw payload 비노출.';

grant usage on schema api to authenticated;
grant select on api.my_dogs to authenticated;
grant select on api.agent_command_summaries to authenticated;

-- ============================================================
-- 16. 공용 멱등성 저장소 (API-CONTRACTS.md §공통 헤더 계약)
-- ============================================================

-- 모든 상태변경 API의 Idempotency-Key 중복 실행 방지
-- agent_commands.idempotency_key는 해당 테이블 전용이고,
-- 이 테이블은 family invite/accept, profile patch, monitor analyze 등 범용
create table private.idempotency_keys (
  key text not null,
  scope text not null,
  response_status integer,
  response_body jsonb,
  request_hash text,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '24 hours',
  primary key (key, scope)
);
comment on table private.idempotency_keys is '범용 멱등성 저장소. 24시간 dedupe window. scope=엔드포인트별 네임스페이스.';

create index idx_idempotency_keys_expires on private.idempotency_keys (expires_at);

-- 만료 키 정리용 (pg_cron 또는 앱 레벨에서 호출)
create or replace function private.purge_expired_idempotency_keys()
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare deleted_count integer;
begin
  delete from private.idempotency_keys where expires_at < now();
  get diagnostics deleted_count = row_count;
  return deleted_count;
end;
$$;

-- ============================================================
-- 17. 데모 세션 저장소 (AUTH-SPEC.md §데모 세션 규칙)
-- ============================================================

-- Supabase anonymous sign-in으로 생성된 데모 세션 추적
-- TTL 8시간, rate limit, revoke 지원
create table private.demo_sessions (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid not null references auth.users(id) on delete cascade,
  preset_dog_id uuid references public.dogs(id) on delete set null,
  ip_address inet,
  expires_at timestamptz not null default now() + interval '8 hours',
  revoked_at timestamptz,
  created_at timestamptz not null default now()
);
comment on table private.demo_sessions is '데모 세션. TTL 8시간. rate limit + revoke 추적.';

create index idx_demo_sessions_auth_user on private.demo_sessions (auth_user_id);
create index idx_demo_sessions_expires on private.demo_sessions (expires_at)
  where revoked_at is null;
create index idx_demo_sessions_ip_recent on private.demo_sessions (ip_address, created_at desc);

-- ============================================================
-- 18. 대용량 테이블 관리 메모 (pilot 전 적용 예정)
-- ============================================================

-- TODO Phase 10+:
-- - pose_keypoints: created_at 기준 range partitioning (월별)
-- - audit_logs: created_at 기준 range partitioning (월별)
-- - private.agent_reasoning_logs: 90일 TTL + pg_cron 자동 정리
-- - training_progress 테이블: Training 탭 반복 사용 시 별도 생성
-- - analysis_artifacts 테이블: 대표 프레임/오버레이 메타 분리 필요 시 생성
