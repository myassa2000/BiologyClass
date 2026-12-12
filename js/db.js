/* =====================================================================
   데이터 저장소
   - Supabase가 설정되어 있으면 Supabase REST API를 씁니다.
   - 설정이 비어 있으면 localStorage를 쓰는 데모 모드로 동작합니다.
   모든 함수는 Promise를 돌려줍니다.
   ===================================================================== */
(function () {
  const C = window.SITE_CONFIG || {};
  const URL_ = (C.supabaseUrl || "").trim().replace(/\/+$/, "").replace(/\/rest\/v1$/, "");
  const KEY = (C.supabaseAnonKey || "").trim();
  const LIVE = !!(URL_ && KEY);
  const SKEY = "jjab-session";

  /* ---------- 세션 ---------- */
  function readSession() { try { return JSON.parse(localStorage.getItem(SKEY) || "null"); } catch (e) { return null; } }
  function writeSession(s) { try { s ? localStorage.setItem(SKEY, JSON.stringify(s)) : localStorage.removeItem(SKEY); } catch (e) {} }

  async function token() {
    const s = readSession();
    if (!LIVE || !s || !s.access_token) return null;
    if (s.expires_at && Date.now() / 1000 > s.expires_at - 60) {
      try {
        const r = await fetch(`${URL_}/auth/v1/token?grant_type=refresh_token`, {
          method: "POST", headers: { apikey: KEY, "Content-Type": "application/json" },
          body: JSON.stringify({ refresh_token: s.refresh_token })
        });
        if (!r.ok) throw new Error();
        const j = await r.json();
        const ns = { ...s, access_token: j.access_token, refresh_token: j.refresh_token, expires_at: Math.floor(Date.now() / 1000) + j.expires_in };
        writeSession(ns); return ns.access_token;
      } catch (e) { writeSession(null); return null; }
    }
    return s.access_token;
  }
  async function headers(extra) {
    const t = await token();
    // 새 형식 키(sb_publishable_...)는 JWT가 아니므로 Authorization에 넣지 않습니다.
    // 예전 anon 키(eyJ...)는 함께 보내도 됩니다. 로그인한 경우에는 로그인 토큰을 보냅니다.
    const bearer = t || (KEY.startsWith("eyJ") ? KEY : null);
    return bearer ? { apikey: KEY, Authorization: `Bearer ${bearer}`, ...extra } : { apikey: KEY, ...extra };
  }
  async function check(r) {
    if (r.ok) return r.status === 204 ? null : r.json().catch(() => null);
    let msg = `서버 오류 (${r.status})`;
    try { const j = await r.json(); msg = j.message || j.error_description || j.msg || j.error || msg; } catch (e) {}
    if (r.status === 401 || r.status === 403) msg = "권한이 없습니다. 선생님 로그인이 필요하거나 입력값이 규칙에 맞지 않습니다.";
    throw new Error(msg);
  }

  /* ---------- 데모 저장소 ---------- */
  const demoKey = t => "jjab-demo-" + t;
  const demoRead = t => { try { return JSON.parse(localStorage.getItem(demoKey(t)) || "[]"); } catch (e) { return []; } };
  const demoWrite = (t, rows) => {
    try { localStorage.setItem(demoKey(t), JSON.stringify(rows)); }
    catch (e) { throw new Error("이 기기의 저장 공간이 가득 찼습니다. 데모 모드에서는 작은 파일만 올릴 수 있어요."); }
  };
  const demoTeacher = () => !!(readSession() || {}).demo;

  /* ---------- 공개 API ---------- */
  const DB = {
    live: LIVE,
    config: C,

    async list(table, opt = {}) {
      const order = opt.order || "created_at.desc", limit = opt.limit || 200;
      if (!LIVE) {
        let rows = demoRead(table);
        if (opt.eq) rows = rows.filter(r => Object.entries(opt.eq).every(([k, v]) => String(r[k]) === String(v)));
        if (table === "guestbook" && !demoTeacher()) rows = rows.filter(r => !r.hidden);
        const [col, dir] = order.split(".");
        rows.sort((a, b) => (a[col] > b[col] ? 1 : a[col] < b[col] ? -1 : 0) * (dir === "desc" ? -1 : 1));
        return rows.slice(0, limit);
      }
      let q = `${URL_}/rest/v1/${table}?select=*&order=${order}&limit=${limit}`;
      if (opt.eq) for (const [k, v] of Object.entries(opt.eq)) q += `&${k}=eq.${encodeURIComponent(v)}`;
      return check(await fetch(q, { headers: await headers() }));
    },

    async insert(table, row) {
      if (!LIVE) {
        const rows = demoRead(table);
        const r = { id: Date.now() + Math.floor(Math.random() * 1000), created_at: new Date().toISOString(), ...row };
        rows.push(r); demoWrite(table, rows); return r;
      }
      const j = await check(await fetch(`${URL_}/rest/v1/${table}`, {
        method: "POST", headers: await headers({ "Content-Type": "application/json", Prefer: "return=representation" }),
        body: JSON.stringify(row)
      }));
      return j && j[0];
    },

    async update(table, id, patch) {
      if (!LIVE) {
        const rows = demoRead(table).map(r => (r.id === id ? { ...r, ...patch } : r));
        demoWrite(table, rows); return;
      }
      await check(await fetch(`${URL_}/rest/v1/${table}?id=eq.${id}`, {
        method: "PATCH", headers: await headers({ "Content-Type": "application/json" }), body: JSON.stringify(patch)
      }));
    },

    async remove(table, id) {
      if (!LIVE) { demoWrite(table, demoRead(table).filter(r => r.id !== id)); return; }
      await check(await fetch(`${URL_}/rest/v1/${table}?id=eq.${id}`, { method: "DELETE", headers: await headers() }));
    },

    /* 파일: 데모 모드에서는 data URL로 저장 (작은 파일만) */
    async upload(bucket, file) {
      const ext = (file.name.match(/\.[a-z0-9]+$/i) || [""])[0].toLowerCase();
      const path = `${new Date().toISOString().slice(0, 10)}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`;
      if (!LIVE) {
        if (file.size > 1.5 * 1024 * 1024) throw new Error("데모 모드에서는 1.5MB 이하 파일만 올릴 수 있어요. Supabase를 연결하면 큰 파일도 올릴 수 있습니다.");
        const url = await new Promise((ok, no) => { const fr = new FileReader(); fr.onload = () => ok(fr.result); fr.onerror = no; fr.readAsDataURL(file); });
        return { path, url };
      }
      await check(await fetch(`${URL_}/storage/v1/object/${bucket}/${path}`, {
        method: "POST", headers: await headers({ "Content-Type": file.type || "application/octet-stream", "x-upsert": "false" }), body: file
      }));
      return { path, url: DB.publicUrl(bucket, path) };
    },
    async removeFile(bucket, path) {
      if (!LIVE || !path) return;
      await check(await fetch(`${URL_}/storage/v1/object/${bucket}/${path}`, { method: "DELETE", headers: await headers() }));
    },
    publicUrl(bucket, path) { return `${URL_}/storage/v1/object/public/${bucket}/${path}`; },

    /* ---------- 선생님 로그인 ---------- */
    async signIn(email, password) {
      if (!LIVE) { writeSession({ demo: true, email: "데모" }); return; }
      const r = await fetch(`${URL_}/auth/v1/token?grant_type=password`, {
        method: "POST", headers: { apikey: KEY, "Content-Type": "application/json" }, body: JSON.stringify({ email, password })
      });
      if (!r.ok) throw new Error("이메일이나 비밀번호가 맞지 않습니다.");
      const j = await r.json();
      writeSession({ access_token: j.access_token, refresh_token: j.refresh_token, expires_at: Math.floor(Date.now() / 1000) + j.expires_in, email: j.user && j.user.email });
      if (!(await DB.isTeacher())) { writeSession(null); throw new Error("로그인은 되었지만 선생님 계정으로 등록되어 있지 않습니다. SETUP.md의 5단계를 확인하세요."); }
    },
    signOut() { writeSession(null); },
    signedIn() { return !!readSession(); },
    async isTeacher() {
      if (!LIVE) return demoTeacher();
      if (!(await token())) return false;
      try {
        const r = await fetch(`${URL_}/rest/v1/rpc/is_teacher`, { method: "POST", headers: await headers({ "Content-Type": "application/json" }), body: "{}" });
        return r.ok && (await r.json()) === true;
      } catch (e) { return false; }
    }
  };

  /* 화면에 넣을 글자 이스케이프 */
  DB.esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  DB.date = iso => { const d = new Date(iso); return isNaN(d) ? "" : `${d.getFullYear()}. ${d.getMonth() + 1}. ${d.getDate()}.`; };

  window.DB = DB;
})();
