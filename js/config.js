/* =====================================================================
   사이트 설정
   Supabase 프로젝트를 만든 뒤 아래 두 값을 채우면 방명록·사진첩·자료실·
   반별 대항전이 모든 학생에게 공유됩니다. (설정 방법: SETUP.md)

   비워 두면 '데모 모드'로 동작합니다. 데모 모드에서는 글과 점수가
   지금 쓰는 기기의 브라우저에만 저장됩니다.

   anon 키는 공개해도 되는 키입니다. 데이터 보호는 supabase/schema.sql의
   행 수준 보안(RLS) 정책이 맡습니다. service_role 키는 절대 넣지 마세요.
   ===================================================================== */
window.SITE_CONFIG = {
  supabaseUrl: "https://fdmsyknvyimtvbfrzabh.supabase.co",
  supabaseAnonKey: "sb_publishable_uH5xAPHhJe7DkN17Opr4rw_xx9Nneqz",
  classes: 10,          // 반별 대항전: 2학년 1반 ~ 10반
  grade: 2
};
