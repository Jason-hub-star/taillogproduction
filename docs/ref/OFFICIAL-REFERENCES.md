# Taillog Official References

## 목적

이 문서는 구현자가 우선 참고해야 하는 공식 문서를 잠근다.

## 프론트

- Next.js docs
  - https://nextjs.org/docs
- React docs
  - https://react.dev
- MDN MediaRecorder
  - https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder
- MDN Canvas API
  - https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API

## 백엔드

- FastAPI docs
  - https://fastapi.tiangolo.com
- SQLAlchemy 2.0 docs
  - https://docs.sqlalchemy.org/en/20/
- FastAPI file uploads
  - https://fastapi.tiangolo.com/tutorial/request-files/

## DB/Auth/Storage

- Supabase Auth
  - https://supabase.com/docs/guides/auth
- Supabase Row Level Security
  - https://supabase.com/docs/guides/database/postgres/row-level-security
- Supabase Data API hardening
  - https://supabase.com/docs/guides/api/hardening-data-api
- Supabase Storage access control
  - https://supabase.com/docs/guides/storage/security/access-control

## PostgreSQL

- PostgreSQL Row Security Policies
  - https://www.postgresql.org/docs/current/ddl-rowsecurity.html

## 포즈/비전

- OpenCV docs
  - https://docs.opencv.org/4.x/
- Ultralytics pose docs
  - https://docs.ultralytics.com/tasks/pose/

## 사용 우선순위

1. 보안/권한: PostgreSQL + Supabase 공식문서
2. 인증/라우트: Next.js + Supabase + FastAPI 공식문서
3. 업로드/녹화/시각화: MDN + FastAPI 공식문서
4. 레거시 오픈소스는 공식문서 다음 참고

## 사용 규칙

- 공식문서가 있는 영역은 공식문서를 1차 기준으로 본다.
- 오픈소스 레거시 코드는 `패턴 참고`이고, 보안/인증/DB 권한은 공식문서를 우선한다.
