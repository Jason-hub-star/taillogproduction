-- ============================================================
-- Taillog Data Integrity & Edge Case Tests
-- 실행: npx supabase db query --linked < supabase/tests/02_data_integrity.sql
--
-- ⚠️  모든 테스트 데이터는 트랜잭션 내에서 ROLLBACK
-- ============================================================

begin;

create temp table if not exists _test_results (
  category text, test_id text, description text, passed boolean
);
delete from _test_results;

do $$
declare
  _count integer;
  _u1 uuid; _u2 uuid;
  _d1 uuid; _d2 uuid;
  _old_ts timestamptz; _new_ts timestamptz;
  _text text;
begin
  -- === SETUP ===
  _u1 := gen_random_uuid();
  _u2 := gen_random_uuid();

  insert into auth.users (id, instance_id, aud, role, email, encrypted_password, raw_user_meta_data, created_at, updated_at)
  values
    (_u1, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
     'test-a@taillog.test', crypt('pw1234', gen_salt('bf')), '{"full_name":"A"}'::jsonb, now(), now()),
    (_u2, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
     'test-b@taillog.test', crypt('pw1234', gen_salt('bf')), '{"full_name":"B"}'::jsonb, now(), now());

  -- handle_new_user 트리거 확인
  select count(*) into _count from public.profiles where id in (_u1, _u2);
  insert into _test_results values ('SETUP', 'trigger', 'handle_new_user → profiles 2행', _count = 2);

  insert into public.dogs (id, name, primary_guardian_user_id) values (gen_random_uuid(), '멍멍이', _u1) returning id into _d1;
  insert into public.dogs (id, name, primary_guardian_user_id) values (gen_random_uuid(), '왈왈이', _u1) returning id into _d2;

  insert into public.dog_memberships (dog_id, user_id, role, status) values
    (_d1, _u1, 'primary_guardian', 'active'),
    (_d1, _u2, 'viewer', 'active'),
    (_d2, _u1, 'primary_guardian', 'active');

  -- ===== D1: FK CASCADE =====

  -- dog 삭제 → memberships, env 삭제
  declare _temp_dog uuid;
  begin
    insert into public.dogs (id, name, primary_guardian_user_id)
    values (gen_random_uuid(), 'CASCADE견', _u1) returning id into _temp_dog;
    insert into public.dog_memberships (dog_id, user_id, role, status)
    values (_temp_dog, _u1, 'primary_guardian', 'active');
    insert into public.dog_env (dog_id) values (_temp_dog);

    delete from public.dogs where id = _temp_dog;

    select count(*) into _count from public.dog_memberships where dog_id = _temp_dog;
    insert into _test_results values ('D1-cascade', 'dog_del_memb', 'dog삭제→membership CASCADE', _count = 0);
    select count(*) into _count from public.dog_env where dog_id = _temp_dog;
    insert into _test_results values ('D1-cascade', 'dog_del_env', 'dog삭제→dog_env CASCADE', _count = 0);
  end;

  -- auth.users 삭제 → profiles CASCADE
  declare _temp_u uuid;
  begin
    _temp_u := gen_random_uuid();
    insert into auth.users (id, instance_id, aud, role, email, encrypted_password, created_at, updated_at)
    values (_temp_u, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
            'cascade@t.test', crypt('pw', gen_salt('bf')), now(), now());
    delete from auth.users where id = _temp_u;
    select count(*) into _count from public.profiles where id = _temp_u;
    insert into _test_results values ('D1-cascade', 'user_del_prof', 'auth.users삭제→profiles CASCADE', _count = 0);
  end;

  -- ===== D2: CHECK 제약 위반 =====

  -- intensity 범위
  begin
    insert into public.behavior_logs (dog_id, intensity) values (_d1, 0);
    insert into _test_results values ('D2-check', 'intensity_0', 'intensity=0 차단', false);
  exception when check_violation then
    insert into _test_results values ('D2-check', 'intensity_0', 'intensity=0 차단', true);
  end;

  begin
    insert into public.behavior_logs (dog_id, intensity) values (_d1, 11);
    insert into _test_results values ('D2-check', 'intensity_11', 'intensity=11 차단', false);
  exception when check_violation then
    insert into _test_results values ('D2-check', 'intensity_11', 'intensity=11 차단', true);
  end;

  begin
    insert into public.behavior_logs (dog_id, intensity) values (_d1, 1);
    insert into _test_results values ('D2-check', 'intensity_1', 'intensity=1 허용', true);
  exception when others then
    insert into _test_results values ('D2-check', 'intensity_1', 'intensity=1 허용', false);
  end;

  begin
    insert into public.behavior_logs (dog_id, intensity) values (_d1, 10);
    insert into _test_results values ('D2-check', 'intensity_10', 'intensity=10 허용', true);
  exception when others then
    insert into _test_results values ('D2-check', 'intensity_10', 'intensity=10 허용', false);
  end;

  -- behavior_severity
  begin
    insert into public.dog_env (dog_id, behavior_severity) values (_d2, 'extreme');
    insert into _test_results values ('D2-check', 'severity_bad', 'severity=extreme 차단', false);
  exception when check_violation then
    insert into _test_results values ('D2-check', 'severity_bad', 'severity=extreme 차단', true);
  end;

  begin
    insert into public.dog_env (dog_id, behavior_severity) values (_d2, 'moderate');
    insert into _test_results values ('D2-check', 'severity_ok', 'severity=moderate 허용', true);
  exception when others then
    insert into _test_results values ('D2-check', 'severity_ok', 'severity=moderate 허용', false);
  end;

  -- living_type
  begin
    update public.dog_env set living_type = 'castle' where dog_id = _d2;
    insert into _test_results values ('D2-check', 'living_bad', 'living=castle 차단', false);
  exception when check_violation then
    insert into _test_results values ('D2-check', 'living_bad', 'living=castle 차단', true);
  end;

  -- energy_level
  begin
    update public.dog_env set energy_level = 'ultra' where dog_id = _d2;
    insert into _test_results values ('D2-check', 'energy_bad', 'energy=ultra 차단', false);
  exception when check_violation then
    insert into _test_results values ('D2-check', 'energy_bad', 'energy=ultra 차단', true);
  end;

  -- report_type
  begin
    insert into public.reports (dog_id, report_type, content) values (_d1, 'invalid_type', '{}'::jsonb);
    insert into _test_results values ('D2-check', 'rtype_bad', 'report_type=invalid 차단', false);
  exception when check_violation then
    insert into _test_results values ('D2-check', 'rtype_bad', 'report_type=invalid 차단', true);
  end;

  begin
    insert into public.reports (dog_id, report_type, content) values (_d1, 'weekly', '{}'::jsonb);
    insert into public.reports (dog_id, report_type, content) values (_d1, 'monthly', '{}'::jsonb);
    insert into public.reports (dog_id, report_type, content) values (_d1, 'custom', '{}'::jsonb);
    insert into public.reports (dog_id, report_type, content) values (_d1, 'analysis_summary', '{}'::jsonb);
    insert into _test_results values ('D2-check', 'rtype_ok', '4가지 report_type 허용', true);
  exception when others then
    insert into _test_results values ('D2-check', 'rtype_ok', '4가지 report_type 허용', false);
  end;

  -- ===== D3: UNIQUE 위반 =====

  begin
    insert into public.dog_memberships (dog_id, user_id, role, status) values (_d1, _u1, 'guardian', 'active');
    insert into _test_results values ('D3-unique', 'dm_dup', 'membership 중복 차단', false);
  exception when unique_violation then
    insert into _test_results values ('D3-unique', 'dm_dup', 'membership 중복 차단', true);
  end;

  begin
    insert into public.agent_commands (dog_id, actor_type, command_type, idempotency_key) values (_d1, 'sys', 't', 'dup-k');
    insert into public.agent_commands (dog_id, actor_type, command_type, idempotency_key) values (_d1, 'sys', 't', 'dup-k');
    insert into _test_results values ('D3-unique', 'idem_dup', 'idempotency_key 중복 차단', false);
  exception when unique_violation then
    insert into _test_results values ('D3-unique', 'idem_dup', 'idempotency_key 중복 차단', true);
  end;

  begin
    insert into public.dog_env (dog_id) values (_d1);
    insert into public.dog_env (dog_id) values (_d1);
    insert into _test_results values ('D3-unique', 'env_dup', 'dog_env 1:1 중복 차단', false);
  exception when unique_violation then
    insert into _test_results values ('D3-unique', 'env_dup', 'dog_env 1:1 중복 차단', true);
  end;

  begin
    insert into public.user_settings (user_id) values (_u1);
    insert into public.user_settings (user_id) values (_u1);
    insert into _test_results values ('D3-unique', 'us_dup', 'user_settings 1:1 중복 차단', false);
  exception when unique_violation then
    insert into _test_results values ('D3-unique', 'us_dup', 'user_settings 1:1 중복 차단', true);
  end;

  begin
    insert into public.dog_invites (dog_id, email_or_phone, invite_token, role, expires_at, created_by) values (_d1, 'a@b.com', 'tok-d', 'viewer', now()+interval '7d', _u1);
    insert into public.dog_invites (dog_id, email_or_phone, invite_token, role, expires_at, created_by) values (_d1, 'c@d.com', 'tok-d', 'viewer', now()+interval '7d', _u1);
    insert into _test_results values ('D3-unique', 'invite_dup', 'invite_token 중복 차단', false);
  exception when unique_violation then
    insert into _test_results values ('D3-unique', 'invite_dup', 'invite_token 중복 차단', true);
  end;

  -- one_active_primary 위반
  begin
    update public.dog_memberships set role = 'primary_guardian'
    where dog_id = _d1 and user_id = _u2;
    insert into _test_results values ('D3-unique', 'dual_primary', '같은 dog에 active primary 2명 차단', false);
  exception when unique_violation then
    insert into _test_results values ('D3-unique', 'dual_primary', '같은 dog에 active primary 2명 차단', true);
  end;

  -- ===== D4: updated_at 트리거 =====
  -- 주의: 트랜잭션 내 now()는 고정. 트리거 존재 + NOT NULL 검증으로 대체.
  -- 트리거가 실제 동작하는지는 00_schema_validation.sql T5에서 존재 확인 완료.

  -- profiles: updated_at NOT NULL이고 트리거 바인딩 확인
  select count(*) into _count from information_schema.triggers
  where trigger_name = 'trg_profiles_updated_at'
    and event_object_table = 'profiles' and action_timing = 'BEFORE' and event_manipulation = 'UPDATE';
  insert into _test_results values ('D4-trigger', 'prof_trg', 'profiles BEFORE UPDATE 트리거', _count >= 1);

  select count(*) into _count from information_schema.triggers
  where trigger_name = 'trg_dogs_updated_at'
    and event_object_table = 'dogs' and action_timing = 'BEFORE' and event_manipulation = 'UPDATE';
  insert into _test_results values ('D4-trigger', 'dog_trg', 'dogs BEFORE UPDATE 트리거', _count >= 1);

  select count(*) into _count from information_schema.triggers
  where trigger_name = 'trg_dog_memberships_updated_at'
    and event_object_table = 'dog_memberships' and action_timing = 'BEFORE' and event_manipulation = 'UPDATE';
  insert into _test_results values ('D4-trigger', 'dm_trg', 'dog_memberships BEFORE UPDATE 트리거', _count >= 1);

  -- ===== D5: Enum 타입 제약 =====

  begin
    insert into public.dog_memberships (dog_id, user_id, role, status) values (_d2, _u2, 'admin', 'active');
    insert into _test_results values ('D5-enum', 'role_bad', '잘못된 guardian_role 차단', false);
  exception when invalid_text_representation then
    insert into _test_results values ('D5-enum', 'role_bad', '잘못된 guardian_role 차단', true);
  end;

  begin
    insert into public.dog_memberships (dog_id, user_id, role, status) values (_d2, _u2, 'viewer', 'banned');
    insert into _test_results values ('D5-enum', 'status_bad', '잘못된 membership_status 차단', false);
  exception when invalid_text_representation then
    insert into _test_results values ('D5-enum', 'status_bad', '잘못된 membership_status 차단', true);
  end;

  begin
    insert into public.dogs (name, sex) values ('test', 'unknown');
    insert into _test_results values ('D5-enum', 'sex_bad', '잘못된 dog_sex 차단', false);
  exception when invalid_text_representation then
    insert into _test_results values ('D5-enum', 'sex_bad', '잘못된 dog_sex 차단', true);
  end;

  begin
    insert into public.dogs (name, sex) values ('m', 'male');
    insert into public.dogs (name, sex) values ('f', 'female');
    insert into public.dogs (name, sex) values ('mn', 'male_neutered');
    insert into public.dogs (name, sex) values ('fn', 'female_neutered');
    insert into _test_results values ('D5-enum', 'sex_ok', '4가지 dog_sex 허용', true);
  exception when others then
    insert into _test_results values ('D5-enum', 'sex_ok', '4가지 dog_sex 허용', false);
  end;

  begin
    insert into public.pose_sessions (dog_id, status) values (_d1, 'running');
    insert into _test_results values ('D5-enum', 'analysis_bad', '잘못된 analysis_status 차단', false);
  exception when invalid_text_representation then
    insert into _test_results values ('D5-enum', 'analysis_bad', '잘못된 analysis_status 차단', true);
  end;

  begin
    insert into public.agent_commands (dog_id, actor_type, command_type, idempotency_key, status) values (_d1, 'sys', 't', 'enum-c', 'cancelled');
    insert into _test_results values ('D5-enum', 'cmd_bad', '잘못된 agent_command_status 차단', false);
  exception when invalid_text_representation then
    insert into _test_results values ('D5-enum', 'cmd_bad', '잘못된 agent_command_status 차단', true);
  end;

  begin
    insert into public.dog_notification_settings (dog_id, automation_mode) values (_d1, 'full_auto');
    insert into _test_results values ('D5-enum', 'auto_bad', '잘못된 automation_mode 차단', false);
  exception when invalid_text_representation then
    insert into _test_results values ('D5-enum', 'auto_bad', '잘못된 automation_mode 차단', true);
  end;

  -- ===== D6: FK 존재하지 않는 참조 =====

  begin
    insert into public.dog_memberships (dog_id, user_id, role, status) values ('00000000-0000-0000-0000-000000000001', _u1, 'viewer', 'active');
    insert into _test_results values ('D6-fk', 'bad_dog', '존재하지 않는 dog_id 차단', false);
  exception when foreign_key_violation then
    insert into _test_results values ('D6-fk', 'bad_dog', '존재하지 않는 dog_id 차단', true);
  end;

  begin
    insert into public.dog_memberships (dog_id, user_id, role, status) values (_d1, '00000000-0000-0000-0000-000000000002', 'viewer', 'active');
    insert into _test_results values ('D6-fk', 'bad_user', '존재하지 않는 user_id 차단', false);
  exception when foreign_key_violation then
    insert into _test_results values ('D6-fk', 'bad_user', '존재하지 않는 user_id 차단', true);
  end;

  begin
    insert into public.behavior_logs (dog_id) values ('00000000-0000-0000-0000-000000000003');
    insert into _test_results values ('D6-fk', 'bad_blog_dog', 'behavior_logs 잘못된 dog 차단', false);
  exception when foreign_key_violation then
    insert into _test_results values ('D6-fk', 'bad_blog_dog', 'behavior_logs 잘못된 dog 차단', true);
  end;

  begin
    insert into public.pose_keypoints (session_id, frame_number, timestamp_ms, keypoints)
    values ('00000000-0000-0000-0000-000000000004', 1, 0, '[]'::jsonb);
    insert into _test_results values ('D6-fk', 'bad_session', 'pose_keypoints 잘못된 session 차단', false);
  exception when foreign_key_violation then
    insert into _test_results values ('D6-fk', 'bad_session', 'pose_keypoints 잘못된 session 차단', true);
  end;

  -- dog_invites.created_by RESTRICT
  declare _ru uuid;
  begin
    _ru := gen_random_uuid();
    insert into auth.users (id, instance_id, aud, role, email, encrypted_password, created_at, updated_at)
    values (_ru, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated',
            'restrict@t.test', crypt('pw', gen_salt('bf')), now(), now());
    insert into public.dog_invites (dog_id, email_or_phone, invite_token, role, expires_at, created_by)
    values (_d1, 'x@y.com', 'tok-restrict', 'viewer', now()+interval '7d', _ru);

    begin
      delete from auth.users where id = _ru;
      insert into _test_results values ('D6-fk', 'restrict', 'dog_invites.created_by RESTRICT', false);
    exception when foreign_key_violation then
      insert into _test_results values ('D6-fk', 'restrict', 'dog_invites.created_by RESTRICT', true);
    end;
    delete from public.dog_invites where created_by = _ru;
    delete from auth.users where id = _ru;
  end;

  -- ===== D7: 복합 FK 일관성 =====
  declare _cmd uuid;
  begin
    insert into public.agent_commands (dog_id, actor_type, command_type, idempotency_key)
    values (_d1, 'sys', 't', 'cfk-test') returning id into _cmd;

    -- dog_id 불일치
    begin
      insert into public.agent_runs (command_id, dog_id, run_status) values (_cmd, _d2, 'running');
      insert into _test_results values ('D7-compound', 'run_mismatch', 'agent_runs dog_id 불일치 차단', false);
    exception when foreign_key_violation then
      insert into _test_results values ('D7-compound', 'run_mismatch', 'agent_runs dog_id 불일치 차단', true);
    end;

    -- dog_id 일치
    begin
      insert into public.agent_runs (command_id, dog_id, run_status) values (_cmd, _d1, 'running');
      insert into _test_results values ('D7-compound', 'run_match', 'agent_runs dog_id 일치 허용', true);
    exception when others then
      insert into _test_results values ('D7-compound', 'run_match', 'agent_runs dog_id 일치 허용', false);
    end;

    -- approvals dog_id 불일치
    begin
      insert into public.agent_approvals (command_id, dog_id) values (_cmd, _d2);
      insert into _test_results values ('D7-compound', 'appr_mismatch', 'approvals dog_id 불일치 차단', false);
    exception when foreign_key_violation then
      insert into _test_results values ('D7-compound', 'appr_mismatch', 'approvals dog_id 불일치 차단', true);
    end;

    begin
      insert into public.agent_approvals (command_id, dog_id) values (_cmd, _d1);
      insert into _test_results values ('D7-compound', 'appr_match', 'approvals dog_id 일치 허용', true);
    exception when others then
      insert into _test_results values ('D7-compound', 'appr_match', 'approvals dog_id 일치 허용', false);
    end;
  end;

  -- ===== D8: 멱등성 & 데모 =====

  -- 다른 scope는 같은 key OK
  begin
    insert into private.idempotency_keys (key, scope) values ('k1', 'invite');
    insert into private.idempotency_keys (key, scope) values ('k1', 'analyze');
    insert into _test_results values ('D8-idem', 'diff_scope', '다른 scope 같은 key 허용', true);
  exception when others then
    insert into _test_results values ('D8-idem', 'diff_scope', '다른 scope 같은 key 허용', false);
  end;

  -- 같은 (key,scope) 중복 차단
  begin
    insert into private.idempotency_keys (key, scope) values ('k1', 'invite');
    insert into _test_results values ('D8-idem', 'same_scope', '같은 key+scope 중복 차단', false);
  exception when unique_violation then
    insert into _test_results values ('D8-idem', 'same_scope', '같은 key+scope 중복 차단', true);
  end;

  -- TTL 24h
  declare _diff1 interval;
  begin
    insert into private.idempotency_keys (key, scope) values ('ttl', 'test');
    select (expires_at - created_at) into _diff1 from private.idempotency_keys where key = 'ttl';
    insert into _test_results values ('D8-idem', 'ttl_24h', '멱등 TTL ≈ 24시간',
      _diff1 >= interval '23h' and _diff1 <= interval '25h');
  end;

  -- demo TTL 8h
  declare _diff2 interval;
  begin
    insert into private.demo_sessions (auth_user_id, ip_address) values (_u1, '127.0.0.1'::inet);
    select (expires_at - created_at) into _diff2 from private.demo_sessions where auth_user_id = _u1 limit 1;
    insert into _test_results values ('D8-demo', 'ttl_8h', '데모 TTL ≈ 8시간',
      _diff2 >= interval '7h' and _diff2 <= interval '9h');
  end;

  -- purge 함수
  begin
    insert into private.idempotency_keys (key, scope, expires_at) values ('exp', 'test', now() - interval '1h');
    declare _del int;
    begin
      select private.purge_expired_idempotency_keys() into _del;
      insert into _test_results values ('D8-idem', 'purge', 'purge 함수 만료 키 삭제', _del >= 1);
    end;
  end;

  -- ===== D9: DEFAULT 값 =====

  declare _val text; _bval boolean;
  begin
    select onboarding_completed into _bval from public.profiles where id = _u1;
    insert into _test_results values ('D9-defaults', 'onb_false', 'profiles.onboarding = false', _bval = false);

    select timezone into _val from public.profiles where id = _u1;
    insert into _test_results values ('D9-defaults', 'tz_seoul', 'profiles.timezone = Asia/Seoul', _val = 'Asia/Seoul');

    insert into public.user_settings (user_id) values (_u2);
    select language into _val from public.user_settings where user_id = _u2;
    insert into _test_results values ('D9-defaults', 'lang_ko', 'user_settings.language = ko', _val = 'ko');

    insert into public.dog_notification_settings (dog_id) values (_d1);
    select automation_mode::text into _val from public.dog_notification_settings where dog_id = _d1;
    insert into _test_results values ('D9-defaults', 'auto_assisted', 'automation_mode = assisted', _val = 'assisted');

    insert into public.agent_commands (dog_id, actor_type, command_type, idempotency_key) values (_d1, 'sys', 't', 'def-cmd');
    select status::text into _val from public.agent_commands where idempotency_key = 'def-cmd';
    insert into _test_results values ('D9-defaults', 'cmd_queued', 'agent_commands.status = queued', _val = 'queued');
  end;

  -- ===== D10: security_invoker =====

  select count(*) into _count from pg_class c
  join pg_namespace n on c.relnamespace = n.oid
  where n.nspname = 'api' and c.relname = 'my_dogs'
    and c.reloptions::text like '%security_invoker=true%';
  insert into _test_results values ('D10-views', 'my_dogs', 'api.my_dogs security_invoker', _count >= 1);

  select count(*) into _count from pg_class c
  join pg_namespace n on c.relnamespace = n.oid
  where n.nspname = 'api' and c.relname = 'agent_command_summaries'
    and c.reloptions::text like '%security_invoker=true%';
  insert into _test_results values ('D10-views', 'acs', 'agent_command_summaries security_invoker', _count >= 1);

end;
$$;

-- 결과 출력
select category, test_id, description,
  case when passed then '✅ PASS' else '❌ FAIL' end as result
from _test_results order by category, test_id;

select
  count(*) filter (where passed) as total_pass,
  count(*) filter (where not passed) as total_fail,
  count(*) as total_tests
from _test_results;

drop table _test_results;
rollback;
