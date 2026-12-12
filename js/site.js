/* 모든 허브 페이지의 윗줄 메뉴와 아랫줄을 그린다.
   페이지에는 <div id="site-nav"></div>와 <div id="site-foot"></div>만 두면 된다. */
(function () {
  const PAGES = [
    ["index.html#sims", "시뮬레이션"],
    ["games.html", "게임"],
    ["videos.html", "추천 영상"],
    ["materials.html", "자료실"],
    ["gallery.html", "사진첩"],
    ["guestbook.html", "방명록"],
    ["league.html", "반별 대항전"]
  ];
  const here = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const nav = document.getElementById("site-nav");
  if (nav) {
    nav.className = "sitebar";
    nav.innerHTML = `
      <div class="wrap sitebar-in">
        <a class="sitebrand" href="index.html">쨉쌤의 과학 수업</a>
        <button class="sitemenu" type="button" aria-expanded="false" aria-controls="sitelinks">메뉴</button>
        <nav id="sitelinks" class="sitelinks" aria-label="사이트 메뉴">
          ${PAGES.map(([h, t]) => `<a href="${h}"${h.split("#")[0] === here ? ' aria-current="page"' : ""}>${t}</a>`).join("")}
        </nav>
      </div>`;
    const btn = nav.querySelector(".sitemenu"), links = nav.querySelector(".sitelinks");
    btn.onclick = () => { const o = links.classList.toggle("open"); btn.setAttribute("aria-expanded", o); };
  }
  const foot = document.getElementById("site-foot");
  if (foot) {
    foot.innerHTML = `
      <div class="wrap foot">
        <span>ⓒ 이재빈, 광덕고등학교 · 도움: 용용</span>
        <span>시뮬레이션은 PC와 태블릿 화면에 맞춰 제작되었습니다. · <a href="admin.html">선생님 관리</a></span>
      </div>`;
  }
  /* 데모 모드 안내 (데이터를 쓰는 페이지에서만) */
  const demo = document.getElementById("demo-note");
  if (demo && window.DB && !window.DB.live) {
    demo.hidden = false;
    demo.innerHTML = "<b>데모 모드</b> 아직 온라인 저장소(Supabase)가 연결되지 않아 이 기기에만 저장됩니다. 연결 방법은 저장소의 <code>SETUP.md</code>를 보세요.";
  }
})();
