-- ============================================================
-- Taillog Schema Validation Tests
-- 실행: npx supabase db query --linked < supabase/tests/00_schema_validation.sql
-- ============================================================

-- 임시 결과 테이블
create temp table if not exists _test_results (
  category text,
  test_id text,
  description text,
  passed boolean
);
delete from _test_results;

do $$
declare
  _count integer;
  _text text;

  -- T1 테이블 목록
  _pub_tables text[] := array[
    'profiles','dogs','dog_env','dog_memberships','user_settings',
    'behavior_logs','pose_sessions','pose_keypoints','muscle_analysis',
    'behavior_analysis','reports','dog_invites','dog_notification_settings',
    'agent_notifications','agent_commands','agent_runs','agent_approvals',
    'audit_logs'
  ];
  _priv_tables text[] := array[
    'agent_reasoning_logs','video_ingest_jobs','idempotency_keys','demo_sessions'
  ];
  _api_views text[] := array['my_dogs','agent_command_summaries'];
  _enums text[] := array[
    'dog_sex','guardian_role','membership_status','invite_status',
    'automation_mode','analysis_status','analysis_result_status',
    'agent_command_status','approval_status'
  ];
  _indexes text[] := array[
    'idx_dog_memberships_user_dog','idx_dog_memberships_dog_status_role',
    'idx_dog_memberships_user_status','idx_dog_memberships_one_active_primary',
    'idx_behavior_logs_dog_occurred','idx_pose_keypoints_session',
    'idx_behavior_analysis_dog_created','idx_agent_commands_dog_status',
    'idx_agent_commands_idempotency','idx_agent_notifications_user_unread',
    'idx_audit_logs_dog_created','idx_reports_share_token',
    'idx_idempotency_keys_expires','idx_demo_sessions_auth_user',
    'idx_demo_sessions_ip_recent'
  ];
  _triggers text[] := array[
    'trg_profiles_updated_at','trg_dogs_updated_at','trg_dog_env_updated_at',
    'trg_dog_memberships_updated_at','trg_user_settings_updated_at',
    'trg_behavior_logs_updated_at','trg_pose_sessions_updated_at',
    'trg_behavior_analysis_updated_at','trg_dog_notification_settings_updated_at',
    'trg_agent_commands_updated_at','trg_agent_approvals_updated_at',
    'trg_private_video_ingest_jobs_updated_at'
  ];
  _funcs text[] := array[
    'set_updated_at','is_active_dog_member','has_dog_role','purge_expired_idempotency_keys'
  ];
  _t text;
begin

  -- ===== T1: public 테이블 =====
  foreach _t in array _pub_tables loop
    select count(*) into _count
    from information_schema.tables
    where table_schema = 'public' and table_name = _t;
    insert into _test_results values ('T1-tables', 'pub.' || _t, 'public.' || _t || ' 존재', _count = 1);
  end loop;

  -- ===== T1: private 테이블 =====
  foreach _t in array _priv_tables loop
    select count(*) into _count
    from information_schema.tables
    where table_schema = 'private' and table_name = _t;
    insert into _test_results values ('T1-tables', 'priv.' || _t, 'private.' || _t || ' 존재', _count = 1);
  end loop;

  -- ===== T1: api 뷰 =====
  foreach _t in array _api_views loop
    select count(*) into _count
    from information_schema.views
    where table_schema = 'api' and table_name = _t;
    insert into _test_results values ('T1-views', 'api.' || _t, 'api.' || _t || ' 존재', _count = 1);
  end loop;

  -- ===== T2: 제약조건 =====

  -- profiles.id FK
  select count(*) into _count
  from information_schema.table_constraints tc
  join information_schema.key_column_usage kcu on tc.constraint_name = kcu.constraint_name
  where tc.table_schema = 'public' and tc.table_name = 'profiles'
    and tc.constraint_type = 'FOREIGN KEY' and kcu.column_name = 'id';
  insert into _test_results values ('T2-constraints', 'profiles.id_fk', 'profiles.id → auth.users FK', _count >= 1);

  -- dog_memberships unique(dog_id, user_id)
  select count(*) into _count
  from information_schema.table_constraints
  where table_schema = 'public' and table_name = 'dog_memberships' and constraint_type = 'UNIQUE';
  insert into _test_results values ('T2-constraints', 'dm_unique', 'dog_memberships unique(dog_id,user_id)', _count >= 1);

  -- dog_env.dog_id UNIQUE
  select count(*) into _count
  from information_schema.table_constraints
  where table_schema = 'public' and table_name = 'dog_env' and constraint_type = 'UNIQUE';
  insert into _test_results values ('T2-constraints', 'dog_env_unique', 'dog_env.dog_id 1:1', _count >= 1);

  -- user_settings.user_id UNIQUE
  select count(*) into _count
  from information_schema.table_constraints
  where table_schema = 'public' and table_name = 'user_settings' and constraint_type = 'UNIQUE';
  insert into _test_results values ('T2-constraints', 'us_unique', 'user_settings.user_id 1:1', _count >= 1);

  -- agent_commands.idempotency_key UNIQUE
  select count(*) into _count
  from information_schema.table_constraints
  where table_schema = 'public' and table_name = 'agent_commands' and constraint_type = 'UNIQUE';
  insert into _test_results values ('T2-constraints', 'ac_idem_unique', 'agent_commands.idempotency_key UNIQUE', _count >= 1);

  -- agent_approvals.command_id UNIQUE
  select count(*) into _count
  from information_schema.table_constraints
  where table_schema = 'public' and table_name = 'agent_approvals' and constraint_type = 'UNIQUE';
  insert into _test_results values ('T2-constraints', 'aa_cmd_unique', 'agent_approvals.command_id 1:1', _count >= 1);

  -- reports.share_token UNIQUE index
  select count(*) into _count
  from pg_indexes
  where schemaname = 'public' and tablename = 'reports'
    and indexdef ilike '%unique%' and indexdef ilike '%share_token%';
  insert into _test_results values ('T2-constraints', 'reports_token_unique', 'reports.share_token UNIQUE', _count >= 1);

  -- dog_invites.invite_token UNIQUE
  select count(*) into _count
  from information_schema.table_constraints tc
  join information_schema.key_column_usage kcu on tc.constraint_name = kcu.constraint_name
  where tc.table_schema = 'public' and tc.table_name = 'dog_invites'
    and tc.constraint_type = 'UNIQUE' and kcu.column_name = 'invite_token';
  insert into _test_results values ('T2-constraints', 'invite_token_unique', 'dog_invites.invite_token UNIQUE', _count >= 1);

  -- compound FK: agent_runs
  select count(*) into _count
  from information_schema.table_constraints
  where table_schema = 'public' and table_name = 'agent_runs'
    and constraint_type = 'FOREIGN KEY' and constraint_name = 'fk_agent_runs_command_dog';
  insert into _test_results values ('T2-constraints', 'ar_compound_fk', 'agent_runs compound FK(cmd,dog)', _count = 1);

  -- compound FK: agent_approvals
  select count(*) into _count
  from information_schema.table_constraints
  where table_schema = 'public' and table_name = 'agent_approvals'
    and constraint_type = 'FOREIGN KEY' and constraint_name = 'fk_agent_approvals_command_dog';
  insert into _test_results values ('T2-constraints', 'aa_compound_fk', 'agent_approvals compound FK(cmd,dog)', _count = 1);

  -- CHECK constraints
  select count(*) into _count
  from information_schema.check_constraints cc
  join information_schema.constraint_column_usage ccu on cc.constraint_name = ccu.constraint_name
  where ccu.table_schema = 'public' and ccu.table_name = 'behavior_logs' and ccu.column_name = 'intensity';
  insert into _test_results values ('T2-checks', 'intensity_check', 'behavior_logs.intensity CHECK(1-10)', _count >= 1);

  select count(*) into _count
  from information_schema.check_constraints cc
  join information_schema.constraint_column_usage ccu on cc.constraint_name = ccu.constraint_name
  where ccu.table_schema = 'public' and ccu.table_name = 'dog_env' and ccu.column_name = 'behavior_severity';
  insert into _test_results values ('T2-checks', 'severity_check', 'dog_env.behavior_severity CHECK', _count >= 1);

  select count(*) into _count
  from information_schema.check_constraints cc
  join information_schema.constraint_column_usage ccu on cc.constraint_name = ccu.constraint_name
  where ccu.table_schema = 'public' and ccu.table_name = 'dog_env' and ccu.column_name = 'living_type';
  insert into _test_results values ('T2-checks', 'living_check', 'dog_env.living_type CHECK', _count >= 1);

  select count(*) into _count
  from information_schema.check_constraints cc
  join information_schema.constraint_column_usage ccu on cc.constraint_name = ccu.constraint_name
  where ccu.table_schema = 'public' and ccu.table_name = 'dog_env' and ccu.column_name = 'energy_level';
  insert into _test_results values ('T2-checks', 'energy_check', 'dog_env.energy_level CHECK', _count >= 1);

  select count(*) into _count
  from information_schema.check_constraints cc
  join information_schema.constraint_column_usage ccu on cc.constraint_name = ccu.constraint_name
  where ccu.table_schema = 'public' and ccu.table_name = 'reports' and ccu.column_name = 'report_type';
  insert into _test_results values ('T2-checks', 'report_type_check', 'reports.report_type CHECK', _count >= 1);

  -- NOT NULL
  select is_nullable into _text from information_schema.columns
  where table_schema='public' and table_name='profiles' and column_name='onboarding_completed';
  insert into _test_results values ('T2-notnull', 'onboarding_nn', 'profiles.onboarding_completed NOT NULL', _text = 'NO');

  select is_nullable into _text from information_schema.columns
  where table_schema='public' and table_name='dog_memberships' and column_name='role';
  insert into _test_results values ('T2-notnull', 'dm_role_nn', 'dog_memberships.role NOT NULL', _text = 'NO');

  select is_nullable into _text from information_schema.columns
  where table_schema='public' and table_name='dog_memberships' and column_name='status';
  insert into _test_results values ('T2-notnull', 'dm_status_nn', 'dog_memberships.status NOT NULL', _text = 'NO');

  select is_nullable into _text from information_schema.columns
  where table_schema='public' and table_name='dogs' and column_name='name';
  insert into _test_results values ('T2-notnull', 'dogs_name_nn', 'dogs.name NOT NULL', _text = 'NO');

  select is_nullable into _text from information_schema.columns
  where table_schema='public' and table_name='agent_commands' and column_name='idempotency_key';
  insert into _test_results values ('T2-notnull', 'ac_idem_nn', 'agent_commands.idempotency_key NOT NULL', _text = 'NO');

  -- ===== T3: Enum 타입 =====
  foreach _t in array _enums loop
    select count(*) into _count
    from pg_type t join pg_namespace n on t.typnamespace = n.oid
    where n.nspname = 'public' and t.typname = _t and t.typtype = 'e';
    insert into _test_results values ('T3-enums', _t, 'enum ' || _t || ' 존재', _count = 1);
  end loop;

  -- enum 값 수
  select count(*) into _count from pg_enum e join pg_type t on e.enumtypid = t.oid
  join pg_namespace n on t.typnamespace = n.oid where n.nspname = 'public' and t.typname = 'guardian_role';
  insert into _test_results values ('T3-values', 'guardian_role_vals', 'guardian_role 값 3개', _count = 3);

  select count(*) into _count from pg_enum e join pg_type t on e.enumtypid = t.oid
  join pg_namespace n on t.typnamespace = n.oid where n.nspname = 'public' and t.typname = 'membership_status';
  insert into _test_results values ('T3-values', 'membership_status_vals', 'membership_status 값 4개', _count = 4);

  select count(*) into _count from pg_enum e join pg_type t on e.enumtypid = t.oid
  join pg_namespace n on t.typnamespace = n.oid where n.nspname = 'public' and t.typname = 'agent_command_status';
  insert into _test_results values ('T3-values', 'cmd_status_vals', 'agent_command_status 값 7개', _count = 7);

  select count(*) into _count from pg_enum e join pg_type t on e.enumtypid = t.oid
  join pg_namespace n on t.typnamespace = n.oid where n.nspname = 'public' and t.typname = 'approval_status';
  insert into _test_results values ('T3-values', 'approval_status_vals', 'approval_status 값 5개', _count = 5);

  select count(*) into _count from pg_enum e join pg_type t on e.enumtypid = t.oid
  join pg_namespace n on t.typnamespace = n.oid where n.nspname = 'public' and t.typname = 'dog_sex';
  insert into _test_results values ('T3-values', 'dog_sex_vals', 'dog_sex 값 4개', _count = 4);

  -- ===== T4: 인덱스 =====
  foreach _t in array _indexes loop
    select count(*) into _count from pg_indexes where indexname = _t;
    insert into _test_results values ('T4-indexes', _t, '인덱스 ' || _t, _count >= 1);
  end loop;

  -- one_active_primary UNIQUE partial
  select count(*) into _count from pg_indexes
  where indexname = 'idx_dog_memberships_one_active_primary'
    and indexdef like '%UNIQUE%' and indexdef like '%WHERE%';
  insert into _test_results values ('T4-indexes', 'primary_partial', 'one_active_primary UNIQUE partial', _count = 1);

  -- ===== T5: 트리거 =====
  foreach _t in array _triggers loop
    select count(*) into _count from information_schema.triggers where trigger_name = _t;
    insert into _test_results values ('T5-triggers', _t, '트리거 ' || _t, _count >= 1);
  end loop;

  -- ===== T6: 함수 =====
  foreach _t in array _funcs loop
    select count(*) into _count from pg_proc p
    join pg_namespace n on p.pronamespace = n.oid
    where n.nspname = 'private' and p.proname = _t;
    insert into _test_results values ('T6-functions', 'priv.' || _t, 'private.' || _t || ' 존재', _count >= 1);
  end loop;

  -- handle_new_user
  select count(*) into _count from pg_proc p
  join pg_namespace n on p.pronamespace = n.oid
  where n.nspname = 'public' and p.proname = 'handle_new_user';
  insert into _test_results values ('T6-functions', 'handle_new_user', 'public.handle_new_user 존재', _count >= 1);

  -- security definer
  select count(*) into _count from pg_proc p
  join pg_namespace n on p.pronamespace = n.oid
  where n.nspname = 'private'
    and p.proname in ('is_active_dog_member', 'has_dog_role')
    and p.prosecdef = true;
  insert into _test_results values ('T6-functions', 'secdef', 'RLS 헬퍼 security definer', _count = 2);

  -- ===== R1: RLS 활성화 =====
  foreach _t in array _pub_tables loop
    select relrowsecurity into _text
    from pg_class c join pg_namespace n on c.relnamespace = n.oid
    where n.nspname = 'public' and c.relname = _t;
    insert into _test_results values ('R1-rls', 'rls.' || _t, _t || ' RLS 활성', _text::boolean);
  end loop;

  -- ===== R2: FORCE RLS =====
  declare
    _force_tables text[] := array['dogs','dog_memberships','dog_invites','agent_commands','agent_approvals'];
    _forced boolean;
  begin
    foreach _t in array _force_tables loop
      select relforcerowsecurity into _forced
      from pg_class c join pg_namespace n on c.relnamespace = n.oid
      where n.nspname = 'public' and c.relname = _t;
      insert into _test_results values ('R2-force', 'force.' || _t, _t || ' FORCE RLS', _forced);
    end loop;
  end;

  -- ===== R3: 정책 수 =====
  declare
    _policy_counts int[][] := null;
    _pc record;
    _expected int;
    _tname text;
    _policy_map text[] := array[
      'profiles:3','dogs:3','dog_env:3','dog_memberships:4','user_settings:3',
      'behavior_logs:3','pose_sessions:1','pose_keypoints:1','muscle_analysis:1',
      'behavior_analysis:1','reports:1','dog_invites:2','dog_notification_settings:3',
      'agent_notifications:1','agent_commands:0','agent_approvals:2','audit_logs:1',
      'agent_runs:1'
    ];
    _pm text;
    _parts text[];
  begin
    foreach _pm in array _policy_map loop
      _parts := string_to_array(_pm, ':');
      _tname := _parts[1];
      _expected := _parts[2]::int;
      select count(*) into _count
      from pg_policies where schemaname = 'public' and tablename = _tname;
      insert into _test_results values (
        'R3-policies', 'pol.' || _tname,
        _tname || ' 정책 ' || _expected || '개 (got ' || _count || ')',
        _count = _expected
      );
    end loop;
  end;

  -- ===== R4: anon 접근 차단 =====
  select count(*) into _count from pg_policies
  where schemaname = 'public' and roles::text like '%anon%';
  insert into _test_results values ('R4-access', 'no_anon', 'anon role 바인딩 정책 0개', _count = 0);

  -- ===== R5: private 스키마 접근 =====
  select count(*) into _count from information_schema.role_usage_grants
  where grantee = 'anon' and object_schema = 'private';
  insert into _test_results values ('R5-private', 'anon_private', 'anon → private 차단', _count = 0);

  -- ===== R6: GRANT 확인 =====
  select count(*) into _count from information_schema.routine_privileges
  where grantee = 'authenticated' and routine_schema = 'private'
    and routine_name in ('is_active_dog_member', 'has_dog_role')
    and privilege_type = 'EXECUTE';
  insert into _test_results values ('R6-grants', 'helper_exec', 'RLS 헬퍼 EXECUTE → authenticated', _count = 2);

  select count(*) into _count from information_schema.role_table_grants
  where grantee = 'authenticated' and table_schema = 'api'
    and table_name = 'my_dogs' and privilege_type = 'SELECT';
  insert into _test_results values ('R6-grants', 'my_dogs_select', 'api.my_dogs SELECT → authenticated', _count >= 1);

  select count(*) into _count from information_schema.role_table_grants
  where grantee = 'authenticated' and table_schema = 'api'
    and table_name = 'agent_command_summaries' and privilege_type = 'SELECT';
  insert into _test_results values ('R6-grants', 'acs_select', 'api.agent_command_summaries SELECT → authenticated', _count >= 1);

  -- ===== D10: security_invoker =====
  select count(*) into _count from pg_class c
  join pg_namespace n on c.relnamespace = n.oid
  where n.nspname = 'api' and c.relname = 'my_dogs'
    and c.reloptions::text like '%security_invoker=true%';
  insert into _test_results values ('D10-views', 'my_dogs_invoker', 'api.my_dogs security_invoker', _count >= 1);

  select count(*) into _count from pg_class c
  join pg_namespace n on c.relnamespace = n.oid
  where n.nspname = 'api' and c.relname = 'agent_command_summaries'
    and c.reloptions::text like '%security_invoker=true%';
  insert into _test_results values ('D10-views', 'acs_invoker', 'agent_command_summaries security_invoker', _count >= 1);

end;
$$;

-- 결과 출력
select
  category,
  test_id,
  description,
  case when passed then '✅ PASS' else '❌ FAIL' end as result
from _test_results
order by category, test_id;

-- 요약
select
  count(*) filter (where passed) as total_pass,
  count(*) filter (where not passed) as total_fail,
  count(*) as total_tests
from _test_results;

drop table _test_results;
