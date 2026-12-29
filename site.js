"use strict";
/* 공연 유형 단추. 고르면 그 유형의 실제 화면과 할 수 있는 일을 보여 준다. 주소 끝의 #concert 로 바로 열 수 있다. */
const KINDS = [
  ["stage", "연극 · 뮤지컬", "대본이 기준입니다", "대사 줄마다 큐를 걸고 막과 장은 「세트」로 묶습니다.", ["장치가 바뀌는 큐에서는 무대 담당의 휴대폰에 들일 것과 뺄 것이 나옵니다", "무대 뒤 모니터에 지금 큐와 다음 큐를 띄웁니다"], "공연 중인 뮤지컬 큐시트. 지금 큐는 빨강, 다음 큐는 초록 선으로 보인다"],
  ["concert", "콘서트", "곡과 가사를 따라갑니다", "가사 한 줄이 큐 하나입니다. 자막, 조명, 카메라가 그 줄에 맞춰 넘어갑니다.", ["끝나야 하는 시각을 넣으면 여유와 초과가 바로 보입니다", "넘칠 것 같으면 줄일 곡을 고릅니다"], "공연 중인 콘서트 큐시트. 가사 줄마다 자막이 걸려 있다"],
  ["worship", "집회 · 예배", "찬양 가사를 자막으로 띄웁니다", "가사를 붙여넣으면 빈 줄마다 큐가 하나씩 생깁니다. 유형은 「기념식·행사」를 고르세요.", ["찬양 한 곡이나 예배 순서를 저장해 두고 다음 주에 다시 씁니다", "배경 영상 위에 자막을 겹칩니다"], "공연 중인 찬양 집회 큐시트. 후렴 가사가 자막으로 나가고 있다"],
  ["event", "기념식 · 행사", "식순대로 진행합니다", "내빈이 와야 시작하는 순서에는 「도착 대기」를 켜 둡니다.", ["야외 행사는 순서마다 비 계획을 적어 두었다가 비가 오면 단추 하나로 바꿉니다", "인사말이 길어지면 뒤 순서에서 시간을 줄입니다"], "공연 중인 기념식 큐시트. 점등 순서가 진행 중이다"],
  ["award", "시상식", "수상자를 그 자리에서 고릅니다", "후보를 적어 두고 발표할 때 고르면 자막에 이름이 나갑니다.", ["수상 소감에 제한 시간을 겁니다", "팡파르와 드럼롤은 효과음 판에서 바로 냅니다"], "공연 중인 시상식 큐시트. 아래에서 수상자를 고를 수 있다"],
  ["sport", "스포츠", "언제 올지 모르는 순서를 준비합니다", "타임아웃처럼 갑자기 오는 순서는 「바로 시작」으로 띄웁니다.", ["버저, 호루라기, 응원 음악을 숫자 키로 냅니다", "선수 소개 영상과 입장곡을 함께 내보냅니다"], "공연 중인 농구 경기 큐시트. 효과음 판에 버저와 호루라기가 있다"],
  ["live", "생방송", "발언과 편성 시간을 잽니다", "발언자마다 제한 시간을 걸고 편성이 끝날 때까지 얼마나 남았는지 봅니다.", ["제한 시간에 맞춰 울릴 종을 큐에 넣어 둡니다", "카메라마다 잡을 장면을 큐에 적습니다"], "공연 중인 토론 생방송 큐시트. 발언마다 제한 시간이 걸려 있다"]
];
const $ = s => document.querySelector(s), keys = $(".keys"), say = $(".say"), shot = $(".screen img");
function show(i, moved) {
  const [id, , title, text, list, alt] = KINDS[i];
  [...keys.children].forEach((b, n) => { b.setAttribute("aria-selected", n === i); b.tabIndex = n === i ? 0 : -1; });
  const put = () => {
    say.children[0].textContent = title; say.children[1].textContent = text;
    say.children[2].replaceChildren(...list.map(t => Object.assign(document.createElement("li"), { textContent: t })));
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
fetch("https://api.github.com/repos/ze9um/showstager-download/releases/latest").then(r => r.ok ? r.json() : null).then(r => { if (r) $("#version").textContent = ` ${r.tag_name.replace(/^v/, "")}`; }).catch(() => {});
