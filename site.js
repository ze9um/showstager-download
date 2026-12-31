"use strict";
/* 글과 그림은 모두 HTML에 있다. 여기서는 공연 유형을 탭으로 접고, 최신 버전을 적고, 받은 뒤 설치 방법을 보여 준다. */
const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)], EN = document.documentElement.lang === "en";

/* 공연 유형 탭. 주소 끝의 #concert 로 바로 열 수 있다. 스크립트가 꺼져 있으면 일곱 유형이 차례로 보인다. */
const tabs = all(".tabs a"), kinds = all(".kind"), id = a => a.hash.slice(1);
$(".tabs").setAttribute("role", "tablist");
tabs.forEach(a => { a.setAttribute("role", "tab"); a.id = `tab-${id(a)}`; a.setAttribute("aria-controls", id(a)); });
kinds.forEach(k => { k.setAttribute("role", "tabpanel"); k.setAttribute("aria-labelledby", `tab-${k.id}`); });
function show(want) {
  tabs.forEach(a => { const on = id(a) === want; a.setAttribute("aria-selected", on); a.tabIndex = on ? 0 : -1; });
  kinds.forEach(k => { k.hidden = k.id !== want; });
}
const pick = a => { show(id(a)); history.replaceState(null, "", a.hash); };
tabs.forEach((a, i) => {
  a.onclick = e => { e.preventDefault(); pick(a); };
  a.onkeydown = e => { const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key]; if (e.key === " ") { e.preventDefault(); pick(a); } if (to === undefined) return; e.preventDefault(); const b = tabs[(to + tabs.length) % tabs.length]; pick(b); b.focus({ preventScroll: true }); };
});
const fromHash = () => { const a = tabs.find(a => a.hash === location.hash); if (a) { show(id(a)); $(a.hash).scrollIntoView({ behavior: "instant" }); } return a; };
if (!fromHash()) show(id(tabs[0]));
addEventListener("hashchange", fromHash);

/* 작은 화면에서는 묻는 것을 접어 둔다. 스크립트가 꺼져 있으면 펼친 채로 보인다 */
if (matchMedia("(max-width: 700px)").matches) all(".qa details").forEach(d => { d.open = false; });

if (!/Mac/.test(navigator.platform)) $("#other").hidden = false;

/* 버전은 GitHub의 최신 릴리즈에서 읽는다. 못 읽으면 릴리즈로 가는 링크가 그대로 남는다 */
fetch("https://api.github.com/repos/ze9um/showstager-download/releases/latest").then(r => r.ok ? r.json() : null).then(r => {
  if (!r) return;
  const v = r.tag_name.replace(/^v/, "").replace(/^(\d+\.\d+\.\d+)\.0$/, "$1");
  $("#version").textContent = `${EN ? "Version" : "버전"} ${v}. `; $(".version a").textContent = v;
  const ld = $('script[type="application/ld+json"]'), j = JSON.parse(ld.textContent); j["@graph"][0].softwareVersion = v; j["@graph"][0].datePublished = r.published_at; ld.textContent = JSON.stringify(j);
}).catch(() => {});
/* 받은 별의 수. 500개를 넘으면 적는다 */
fetch("https://api.github.com/repos/ze9um/showstager-download").then(r => r.ok ? r.json() : null).then(r => { if (r?.stargazers_count > 500) { $("#stars").textContent = r.stargazers_count.toLocaleString(); $("#stars").hidden = false; } }).catch(() => {});
/* 휴대폰에서는 맥으로 주소를 보낸다: 공유 창, 없으면 복사, 둘 다 안 되면 주소를 글로 보인다 */
all(".send").forEach(b => b.addEventListener("click", async () => {
  const url = b.dataset.url, say = b.nextElementSibling;
  try {
    if (navigator.share) await navigator.share({ title: "Show Stager", url });
    else { await navigator.clipboard.writeText(url); say.textContent = b.dataset.sent; }
  } catch (e) { if (e.name !== "AbortError") say.nextElementSibling.style.display = "block"; }
}));
/* 받기를 누르면 처음 여는 방법이 보이게 한다. 막힌 뒤에는 앱이 알려 줄 수 없다 */
all('a[href$=".dmg"]').forEach(a => a.addEventListener("click", () => setTimeout(() => $(".steps").scrollIntoView({ block: "start" }), 300)));
