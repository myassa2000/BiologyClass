/* 게임·자료·시뮬레이션 페이지 왼쪽 아래에 '쨉쌤의 과학 수업'으로 돌아가는 단추를 띄운다.
   페이지 자체의 디자인은 건드리지 않도록 Shadow DOM 안에 그린다.
   <script src="js/backlink.js" data-compact>처럼 data-compact를 붙이면
   화면을 덜 가리도록 '← 홈'만 작게 보인다(시뮬레이션 페이지용). */
(function () {
  if (window.top !== window.self) return; // 다른 페이지 안에 끼워 넣었을 때는 숨김
  const me = document.currentScript;
  const compact = !!(me && me.hasAttribute("data-compact"));
  const host = document.createElement("div");
  host.style.cssText = "position:fixed;left:max(12px,env(safe-area-inset-left,0px));bottom:max(12px,env(safe-area-inset-bottom,0px));z-index:2147483000";
  const root = host.attachShadow({ mode: "open" });
  const back = /\/(games|materials)\//.test(location.pathname) ? (location.pathname.includes("/games/") ? "../games.html" : "../materials.html") : "index.html#sims";
  const label = compact ? "홈" : "쨉쌤의 과학 수업";
  root.innerHTML = `
    <style>
      a{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 14px 0 10px;border-radius:999px;
        background:rgba(30,35,33,.82);color:#fff;font:600 13.5px/1 "Pretendard","Apple SD Gothic Neo","Malgun Gothic",sans-serif;
        text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.25);backdrop-filter:blur(6px);opacity:.78;transition:opacity .15s}
      a:hover,a:focus-visible{opacity:1}
      a:focus-visible{outline:3px solid #9cc0ff;outline-offset:2px}
      svg{width:16px;height:16px}
      a.compact{min-height:36px;padding:0 12px 0 8px;font-size:13px}
      @media print{a{display:none}}
    </style>
    <a href="${back}"${compact ? ' class="compact"' : ""} title="쨉쌤의 과학 수업으로 돌아가기" aria-label="쨉쌤의 과학 수업으로 돌아가기"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>${label}</a>`;
  const add = () => document.body.appendChild(host);
  document.body ? add() : document.addEventListener("DOMContentLoaded", add);
})();
