/* 첫 화면의 '지금 우리 수업' 카드: 대항전 상위 3반, 최근 방명록, 최근 사진
   내용이 있는 카드만 보이게 한다. 점수·글·사진이 하나도 없으면 칸 전체를 숨긴다. */
(function () {
  /* 시뮬레이션 수: 아래 목록의 슬라이드 개수를 세어 자동으로 맞춘다 */
  const sc = document.getElementById("simCount");
  if (sc) sc.textContent = document.querySelectorAll("main a.slide").length;

  if (!window.DB) return;
  const E = DB.esc, N = DB.config.classes || 10, G = DB.config.grade || 2;
  const $ = id => document.getElementById(id);
  const now = document.querySelector("section.now");
  const show = (id, html) => { const el = $(id); el.innerHTML = html; el.closest(".nowcard").hidden = false; };

  const league = DB.list("league_events", { order: "created_at.desc", limit: 5000 }).then(rows => {
    const tot = Array.from({ length: N }, (_, i) => ({ c: i + 1, s: 0 }));
    rows.forEach(r => { if (tot[r.class_no - 1]) tot[r.class_no - 1].s += +r.points || 0; });
    const top = tot.filter(t => t.s > 0).sort((a, b) => b.s - a.s || a.c - b.c).slice(0, 3);
    if (!top.length) return;
    let rank = 0, prev = null;
    show("homeLeague", top.map((t, i) => {
      if (t.s !== prev) { rank = i + 1; prev = t.s; }
      return `<li class="r${rank}"><span class="medal">${rank}</span><b>${G}학년 ${t.c}반</b><span class="pt">${t.s}<small>점</small></span></li>`;
    }).join(""));
  });

  const guest = DB.list("guestbook", { order: "created_at.desc", limit: 10 }).then(rows => {
    rows = rows.filter(r => !r.hidden).slice(0, 3);
    if (!rows.length) return;
    show("homeGuest", rows.map(r => `
      <li><p>${E(r.message)}</p><span>${E(r.name)}${r.class_no ? ` · ${G}-${r.class_no}` : ""} · ${E(DB.date(r.created_at))}</span></li>`).join(""));
  });

  const safe = u => /^(https:\/\/|data:image\/)/i.test(u || "") ? u : "";
  const photos = DB.list("photos", { order: "created_at.desc", limit: 4 }).then(rows => {
    rows = rows.filter(r => safe(r.url));
    if (!rows.length) return;
    show("homePhotos", rows.map(r => `
      <a href="gallery.html"><img src="${E(safe(r.url))}" alt="${E(r.caption || "수업 사진")}" loading="lazy"></a>`).join(""));
  });

  /* 불러오지 못한 카드는 그냥 숨겨 둔다. 보이는 카드 수에 맞춰 칸 너비를 정한다. */
  Promise.allSettled([league, guest, photos]).then(() => {
    if (!now) return;
    const n = now.querySelectorAll(".nowcard:not([hidden])").length;
    now.classList.add("n" + n);
    now.hidden = n === 0;
  });
})();
