# 쨉쌤의 과학 수업: 사이트 설정 안내

사이트는 두 부분으로 되어 있습니다.

| 부분 | 하는 일 | 필요한 것 |
|---|---|---|
| **GitHub Pages** | 시뮬레이션, 게임, 영상, 자료 페이지를 인터넷에 올림 | GitHub 저장소 (이미 있음) |
| **Supabase** (무료) | 방명록, 사진첩, 자료실 업로드, 반별 대항전 점수를 모든 학생이 함께 보게 저장 | Supabase 계정 |

Supabase를 연결하기 전에는 **데모 모드**로 동작합니다. 글과 점수가 지금 쓰는 기기에만 저장되므로, 기능을 미리 확인하는 용도로만 쓰세요.

---

## 1. GitHub Pages 켜기

1. GitHub 저장소 → **Settings** → **Pages**
2. **Source**: `Deploy from a branch`, **Branch**: `main` / `/ (root)` → **Save**
3. 1~2분 뒤 `https://<아이디>.github.io/<저장소 이름>/`에서 열립니다.

기존 시뮬레이션 주소(QR 코드)는 그대로 둡니다. 파일 위치를 바꾸지 않았습니다.

## 2. Supabase 프로젝트 만들기

1. <https://supabase.com>에 가입한 뒤 **New project**를 누릅니다.
2. 이름(예: `jjab-science`), 데이터베이스 비밀번호, 지역(**Northeast Asia (Seoul)**)을 정합니다.

## 3. 표와 보안 규칙 만들기

1. 왼쪽 메뉴 **SQL Editor** → **New query**
2. 저장소의 `supabase/schema.sql` 내용을 전부 붙여 넣고 **Run**을 누릅니다.

이 단계에서 다음이 만들어집니다.
- 표 다섯 개: 방명록, 반별 점수, 사진, 자료, 추천 영상
- 파일 저장소 두 개: `gallery`, `materials`
- 보안 규칙: 학생은 방명록에 글을 쓰고 모든 것을 읽을 수만 있습니다. 올리기와 지우기는 선생님만 할 수 있습니다.

## 4. 선생님 계정 만들기 + 가입 막기

1. **Authentication** → **Users** → **Add user** → **Create new user**에서 이메일과 비밀번호를 넣습니다. **Auto Confirm User**를 체크합니다.
2. **Authentication** → **Sign In / Providers**(또는 Settings)에서 **Allow new users to sign up**을 **끕니다**. 다른 사람이 계정을 만들지 못하게 하는 설정입니다.

## 5. 그 계정을 선생님으로 등록

SQL Editor에서 이메일을 바꿔 아래 한 줄을 실행합니다.

```sql
insert into public.teachers (user_id) select id from auth.users where email = '선생님 이메일';
```

## 6. 사이트에 연결

1. **Project Settings** → **API**(또는 **Data API**)에서 두 값을 복사합니다.
   - **Project URL** (예: `https://abcdefgh.supabase.co`)
   - **anon public** 키 (`eyJ...`로 시작)
2. 저장소의 `js/config.js`에 붙여 넣고 커밋합니다.

```js
supabaseUrl: "https://abcdefgh.supabase.co",
supabaseAnonKey: "eyJhbGciOi...",
```

> anon 키는 공개되어도 괜찮은 키입니다. 3단계의 보안 규칙이 데이터를 지킵니다.
> **service_role 키는 절대 넣지 마세요.** 모든 보안 규칙을 무시하는 관리자 키입니다.

## 7. 확인

- 사이트 아래쪽 **선생님 관리**에서 로그인 → 점수 주기, 사진·자료·영상 올리기를 해 봅니다.
- 다른 기기에서 방명록에 글을 써 보고, 내 기기에서 보이는지 확인합니다.
- 선생님으로 로그인한 기기에서 방명록을 열면 글마다 **숨기기 / 지우기** 단추가 보입니다.

---

## 알아 둘 점

- **무료 요금제의 일시 정지**: Supabase 무료 프로젝트는 7일 동안 아무도 쓰지 않으면 일시 정지됩니다. 방학 뒤에는 대시보드에서 **Restore**를 한 번 눌러 주세요. 데이터는 지워지지 않습니다.
- **무료 용량**: 데이터베이스 500MB, 파일 1GB입니다. 사진은 올릴 때 자동으로 줄여서(긴 쪽 1600px) 장당 수백 KB 정도입니다.
- **학생 사진**: 학교의 초상권·개인정보 수집 동의 범위 안에서 올려 주세요. 사진은 올릴 때 다시 그려서 저장하므로 위치 정보(EXIF GPS)는 남지 않습니다.
- **방명록 관리**: 학생은 30초에 한 번만 글을 쓸 수 있고, 300자까지 쓸 수 있습니다. 이름은 별명을 권합니다. 부적절한 글은 숨기거나 지우세요.
- **대항전 초기화**: 새 학기에 점수를 처음부터 다시 시작하려면 SQL Editor에서 `delete from public.league_events;`를 실행합니다. 되돌릴 수 없으니 필요하면 먼저 **Table Editor**에서 CSV로 내보내 두세요.
