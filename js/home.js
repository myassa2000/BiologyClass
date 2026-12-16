/* 첫 화면의 '지금 우리 수업' 카드: 대항전 상위 3반, 최근 방명록, 최근 사진 */
(function () {
  /* 시뮬레이션 수: 아래 목록의 슬라이드 개수를 세어 자동으로 맞춘다 */
  const sc = document.getElementById("simCount");
  if (sc) sc.textContent = document.querySelectorAll("main a.slide").length;

  if (!window.DB) return;
  const E = DB.esc, N = DB.config.classes || 10, G = DB.config.grade || 2;
  const $ = id => document.getElementById(id);
  const fail = (el, tag) => { el.innerHTML = `<${tag} class="loading">지금은 불러올 수 없어요.</${tag}>`; };

  DB.list("league_events", { order: "created_at.desc", limit: 5000 }).then(rows => {
    const tot = Array.from({ length: N }, (_, i) => ({ c: i + 1, s: 0 }));
    rows.forEach(r => { if (tot[r.class_no - 1]) tot[r.class_no - 1].s += +r.points || 0; });
    const top = tot.filter(t => t.s > 0).sort((a, b) => b.s - a.s || a.c - b.c).slice(0, 3);
    if (!top.length) { $("homeLeague").innerHTML = '<li class="loading">아직 점수가 없어요. 첫 점수의 주인공은?</li>'; return; }
    let rank = 0, prev = null;
    $("homeLeague").innerHTML = top.map((t, i) => {
      if (t.s !== prev) { rank = i + 1; prev = t.s; }
      return `<li class="r${rank}"><span class="medal">${rank}</span><b>${G}학년 ${t.c}반</b><span class="pt">${t.s}<small>점</small></span></li>`;
    }).join("");
  }).catch(() => fail($("homeLeague"), "li"));

  DB.list("guestbook", { order: "created_at.desc", limit: 10 }).then(rows => {
    rows = rows.filter(r => !r.hidden).slice(0, 3);
    $("homeGuest").innerHTML = rows.length ? rows.map(r => `
      <li><p>${E(r.message)}</p><span>${E(r.name)}${r.class_no ? ` · ${G}-${r.class_no}` : ""} · ${E(DB.date(r.created_at))}</span></li>`).join("")
      : '<li class="loading">첫 번째 글을 남겨 주세요!</li>';
  }).catch(() => fail($("homeGuest"), "li"));

  const safe = u => /^(https:\/\/|data:image\/)/i.test(u || "") ? u : "";
  DB.list("photos", { order: "created_at.desc", limit: 4 }).then(rows => {
    rows = rows.filter(r => safe(r.url));
    $("homePhotos").innerHTML = rows.length ? rows.map(r => `
      <a href="gallery.html"><img src="${E(safe(r.url))}" alt="${E(r.caption || "수업 사진")}" loading="lazy"></a>`).join("")
      : '<p class="loading">곧 수업 사진이 올라와요.</p>';
  }).catch(() => fail($("homePhotos"), "p"));
})();
