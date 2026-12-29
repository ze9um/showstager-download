"use strict";
/* 공연 유형 탭. 고르면 그 유형의 실제 화면과 하는 일을 보여 준다. 주소 끝의 #concert 로 바로 열 수 있다. */
const KO = [
  ["stage", "연극 · 뮤지컬", ["대사 줄에 큐를 답니다", "막과 장을 「세트」로 묶습니다", "무대 뒤 모니터에 지금 큐와 다음 큐를 띄웁니다"], "진행 중인 연극 큐시트"],
  ["concert", "콘서트", ["가사 줄에 자막, 조명, 카메라 큐를 답니다", "종료 제한 시각까지 남은 시간과 초과를 계산합니다", "시간이 넘치면 줄일 곡을 고릅니다"], "진행 중인 콘서트 큐시트"],
  ["worship", "집회 · 예배", ["가사를 붙여넣으면 빈 줄마다 자막 큐가 생깁니다", "찬양과 예배 순서를 저장해 다음 주에 다시 씁니다", "배경 영상 위에 자막을 겹칩니다", "유형은 「기념식·행사」를 고릅니다"], "진행 중인 예배 큐시트"],
  ["event", "기념식 · 행사", ["내빈이 와야 시작하는 순서에 「도착 대기」를 켭니다", "야외 행사는 비 계획으로 한 번에 바꿉니다", "인사말이 길어지면 뒤 순서의 시간을 줄입니다"], "진행 중인 개교 기념식 큐시트"],
  ["award", "시상식", ["발표할 때 후보에서 수상자를 고르면 자막에 이름이 나갑니다", "수상 소감에 제한 시간을 겁니다", "팡파르와 드럼롤을 효과음 패널에 둡니다"], "진행 중인 시상식 큐시트"],
  ["sport", "스포츠", ["타임아웃은 예비 큐로 두고 「바로 시작」으로 띄웁니다", "버저와 응원 음악을 숫자 키로 냅니다", "선수 소개 영상과 입장곡을 함께 냅니다"], "진행 중인 배구 결승전 큐시트"],
  ["live", "생방송", ["발언자마다 제한 시간을 겁니다", "편성 종료까지 남은 시간을 표시합니다", "카메라마다 잡을 장면을 적습니다"], "진행 중인 대담 생방송 큐시트"]
];
const EN = [
  ["stage", "Theatre", ["Attach cues to lines of dialogue", "Group cues into scenes", "Show the current and next cue on a backstage monitor"], "Cue sheet of a play in progress"],
  ["concert", "Concerts", ["Attach caption, lighting and camera cues to lyrics", "See time left or over against your finish time", "Choose songs to shorten when you run over"], "Cue sheet of a concert in progress"],
  ["worship", "Worship", ["Paste lyrics and each blank line starts a caption cue", "Save songs and orders of service for next week", "Layer captions over background video", "Choose “Ceremonies and events” as the type"], "Cue sheet of a worship service in progress"],
  ["event", "Ceremonies", ["Turn on “Wait for arrival” for items that need a guest", "Switch an outdoor event to its rain plan in one step", "Shorten later items when a speech runs long"], "Cue sheet of a school anniversary in progress"],
  ["award", "Awards", ["Pick the winner from the nominees and the name goes to captions", "Set a time limit for acceptance speeches", "Keep fanfares and drum rolls on the sound pads"], "Cue sheet of an award show in progress"],
  ["sport", "Sports", ["Keep time-outs in reserve and play them with “Start at once”", "Play buzzers and crowd music from the number keys", "Play intro videos together with walk-on music"], "Cue sheet of a volleyball final in progress"],
  ["live", "Broadcast", ["Set a time limit for each speaker", "See time left until you go off air", "Note the shot for each camera"], "Cue sheet of a live talk show in progress"]
];
const EN_PAGE = document.documentElement.lang === "en", KINDS = EN_PAGE ? EN : KO;
const $ = s => document.querySelector(s), keys = $(".keys"), list = $(".screen ul"), shot = $(".screen img");
function show(i, moved) {
  const [id, , items, alt] = KINDS[i];
  [...keys.children].forEach((b, n) => { b.setAttribute("aria-selected", n === i); b.tabIndex = n === i ? 0 : -1; });
  const put = () => {
    list.replaceChildren(...items.map(t => Object.assign(document.createElement("li"), { textContent: t })));
    shot.src = `kind-${id}.webp`; shot.alt = alt; $("#panel").setAttribute("aria-labelledby", `key-${id}`);
  };
  if (!moved) return put();
  history.replaceState(null, "", `#${id}`); keys.children[i].scrollIntoView({ block: "nearest", inline: "center" });
  // 그림을 다 받은 뒤에 바꿔 빈 화면이 보이지 않게 한다
  const next = new Image(); next.src = `kind-${id}.webp`; const want = shot.dataset.want = id;
  next.decode().catch(() => {}).then(() => { if (shot.dataset.want !== want) return; document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches ? document.startViewTransition(put) : put(); });
}
keys.append(...KINDS.map(([id, name], i) => { const b = Object.assign(document.createElement("button"), { id: `key-${id}`, type: "button", textContent: name }); b.setAttribute("role", "tab"); b.setAttribute("aria-controls", "panel"); b.onclick = () => show(i, true); return b; }));
keys.onkeydown = e => { const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!by) return; e.preventDefault(); const i = (KINDS.findIndex(k => k[0] === document.activeElement.id.slice(4)) + by + KINDS.length) % KINDS.length; show(i, true); keys.children[i].focus(); };
show(Math.max(0, KINDS.findIndex(k => `#${k[0]}` === location.hash)));
if (!/Mac/.test(navigator.platform)) $("#other").hidden = false;
fetch("https://api.github.com/repos/ze9um/showstager-download/releases/latest").then(r => r.ok ? r.json() : null).then(r => { if (r) $("#version").textContent = `${EN_PAGE ? "Version" : "버전"} ${r.tag_name.replace(/^v/, "").replace(/^(\d+\.\d+\.\d+)\.0$/, "$1")}. `; }).catch(() => {});
// 받기를 누르면 처음 여는 방법이 보이게 한다. 막힌 뒤에는 앱이 알려 줄 수 없다
document.querySelectorAll('a[href$=".dmg"]').forEach(a => a.addEventListener("click", () => setTimeout(() => $(".steps").scrollIntoView({ block: "center" }), 300)));
