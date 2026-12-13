-- =====================================================================
-- 쨉쌤의 과학 수업: Supabase 데이터베이스 설정
-- Supabase 대시보드 > SQL Editor에 이 파일 전체를 붙여 넣고 Run을 누르세요.
-- 여러 번 실행해도 안전하도록 작성했습니다.
-- =====================================================================

-- ---------- 선생님 계정 목록 ----------
-- 로그인한 사람 중 이 표에 있는 사람만 점수·사진·자료를 올리고 지울 수 있습니다.
create table if not exists public.teachers (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.teachers enable row level security;
-- (정책을 만들지 않으므로 브라우저에서는 이 표를 읽거나 쓸 수 없습니다.)

create or replace function public.is_teacher()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.teachers where user_id = auth.uid());
$$;
grant execute on function public.is_teacher() to anon, authenticated;

-- ---------- 방명록 ----------
create table if not exists public.guestbook (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 20),
  class_no int check (class_no between 1 and 10),
  message text not null check (char_length(message) between 1 and 300),
  hidden boolean not null default false
);
alter table public.guestbook enable row level security;
drop policy if exists "guestbook read" on public.guestbook;
drop policy if exists "guestbook write" on public.guestbook;
drop policy if exists "guestbook teacher update" on public.guestbook;
drop policy if exists "guestbook teacher delete" on public.guestbook;
create policy "guestbook read" on public.guestbook for select using (hidden = false or public.is_teacher());
create policy "guestbook write" on public.guestbook for insert to anon, authenticated with check (hidden = false);
create policy "guestbook teacher update" on public.guestbook for update using (public.is_teacher());
create policy "guestbook teacher delete" on public.guestbook for delete using (public.is_teacher());

-- ---------- 반별 대항전 ----------
create table if not exists public.league_events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  class_no int not null check (class_no between 1 and 10),
  points int not null check (points between -100 and 100 and points <> 0),
  reason text check (char_length(reason) <= 60)
);

-- ---------- 사진첩 ----------
create table if not exists public.photos (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  path text,
  url text not null,
  caption text check (char_length(caption) <= 80),
  taken_on date,
  class_no int check (class_no between 1 and 10)
);

-- ---------- 자료실 ----------
create table if not exists public.materials (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  title text not null check (char_length(title) between 1 and 80),
  unit text not null default 'etc',
  description text check (char_length(description) <= 300),
  kind text not null default 'file' check (kind in ('file', 'link')),
  path text,
  url text not null,
  filename text
);

-- ---------- 선생님이 고른 영상 ----------
create table if not exists public.videos (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  title text not null check (char_length(title) between 1 and 100),
  url text not null check (url ~* '^https://(www\.|m\.)?(youtube\.com|youtu\.be)/'),
  unit text not null default 'etc',
  note text check (char_length(note) <= 120)
);

-- 위 네 표: 누구나 읽기, 선생님만 쓰기·지우기
do $$
declare t text;
begin
  foreach t in array array['league_events', 'photos', 'materials', 'videos'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "%s read" on public.%I', t, t);
    execute format('drop policy if exists "%s teacher write" on public.%I', t, t);
    execute format('create policy "%s read" on public.%I for select using (true)', t, t);
    execute format('create policy "%s teacher write" on public.%I for all using (public.is_teacher()) with check (public.is_teacher())', t, t);
  end loop;
end $$;

-- ---------- 브라우저(Data API) 접근 권한 ----------
-- 새 프로젝트에서 "Grant API access to new tables automatically"를 끈 경우에도 동작하도록
-- 필요한 권한을 직접 줍니다. 실제로 누가 무엇을 할 수 있는지는 위의 RLS 정책이 정합니다.
-- teachers 표에는 권한을 주지 않습니다.
grant usage on schema public to anon, authenticated;
grant select, insert on public.guestbook to anon;
grant select, insert, update, delete on public.guestbook to authenticated;
grant select on public.league_events, public.photos, public.materials, public.videos to anon;
grant select, insert, update, delete on public.league_events, public.photos, public.materials, public.videos to authenticated;

-- ---------- 파일 저장소 ----------
insert into storage.buckets (id, name, public) values ('gallery', 'gallery', true) on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('materials', 'materials', true) on conflict (id) do nothing;

drop policy if exists "teacher upload" on storage.objects;
drop policy if exists "teacher update" on storage.objects;
drop policy if exists "teacher delete" on storage.objects;
drop policy if exists "teacher read" on storage.objects;
create policy "teacher upload" on storage.objects for insert to authenticated
  with check (bucket_id in ('gallery', 'materials') and public.is_teacher());
create policy "teacher update" on storage.objects for update to authenticated
  using (bucket_id in ('gallery', 'materials') and public.is_teacher());
create policy "teacher delete" on storage.objects for delete to authenticated
  using (bucket_id in ('gallery', 'materials') and public.is_teacher());
-- 파일을 지우거나 바꾸려면 그 파일을 '볼' 권한도 있어야 하므로 선생님에게 읽기 정책을 줍니다.
create policy "teacher read" on storage.objects for select to authenticated
  using (bucket_id in ('gallery', 'materials') and public.is_teacher());
-- 공개 버킷이므로 학생은 주소만 있으면 사진·자료를 볼 수 있습니다.

-- =====================================================================
-- 마지막 단계 (SETUP.md 5단계): 선생님 계정을 만든 뒤 아래 한 줄을 실행하세요.
-- insert into public.teachers (user_id) select id from auth.users where email = '선생님 이메일';
-- =====================================================================
