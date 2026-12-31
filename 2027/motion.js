const ico = (n, size = 20) =>
  '<i data-lucide="' + n + '" width="' + size + '" height="' + size + '"></i>';
const projects = {
  0: {
    title: "고요정원",
    desc: "집중한 시간이 쌓일수록 나만의 정원이 자랍니다.",
    story: "집중한 시간을 숫자로만 남기기 아쉬워서 정원을 키우는 타이머를 만들었습니다. 책을 읽거나 일에 몰입한 시간이 쌓이면 정원에 변화가 생깁니다.",
    image: "garden-still.jpg",
    clip: "garden",
  },
  2: {
    title: "그냥쉴게요",
    desc: "음악과 자연음을 골라 잠시 쉬어가는 휴식 앱.",
    story: "잠깐 쉬는 동안에도 화면에서 눈을 떼기 어려울 때가 있습니다. 그냥쉴게요에서는 음악과 자연음을 고른 뒤 화면을 내려놓고 귀로만 쉴 수 있습니다.",
    image: "rest-still.jpg",
    clip: "rest",
  },
  3: {
    title: "가족일정",
    desc: "온 가족의 일정과 교육비를 한곳에서 관리하는 앱.",
    story: "아이 학원 시간은 달력에, 교육비는 가계부에 따로 적다 보면 가족끼리 같은 내용을 여러 번 확인하게 됩니다. 가족일정은 온 가족의 일정과 교육비를 한곳에 모아 함께 보는 앱입니다.",
    image: "family-still.jpg",
    clip: "family",
  },
  4: {
    title: "THIRTY FLOORS",
    desc: "30층에 남은 딸을 찾아 올라가는 잠입 생존 게임.",
    story: "30층에 남은 딸 하은이를 찾아 어두운 빌딩을 오르는 탑다운 잠입 공포 게임입니다. 한 번만 물려도 끝나는 상황에서, 헤드랜턴에 의지해 다음 계단을 찾습니다. 필요한 물건을 더 찾을지, 들키기 전에 떠날지 매 층에서 망설이게 만들고 싶었습니다.",
    image: "floors-still.jpg",
    clip: "floors",
  },
  6: {
    title: "OTT FAIR",
    desc: "한국어와 영어로 전하는 OTT 뉴스와 리뷰.",
    story: "여러 OTT를 오가며 볼 작품을 고르는 시간을 줄이려고 만들었습니다. OTT FAIR는 신작 소식과 작품별 리뷰를 한국어와 영어로 전합니다.",
    image: "ott.jpg",
    clip: "ott",
  },
  5: {
    title: "Insight Briefing",
    desc: "하루의 주요 뉴스를 추려 전하는 아침 브리핑.",
    story: "매일 여러 매체를 돌며 업계 뉴스를 찾는 시간을 줄이고 싶었습니다. 매일 오전 9시, AI가 지난 24시간 동안 나온 5개 산업의 주요 뉴스를 선별해 요약합니다. ‘브리핑 구독하기’에서 관심 업종을 고르면 텔레그램으로도 받아볼 수 있습니다.",
    image: "brief.jpg",
    clip: "brief",
  },
  7: {
    title: "오늘의 공공리포트",
    desc: "매일 만나는 공공 부문 리포트.",
    story: "기관마다 흩어진 정책 자료를 한곳에서 읽으려고 만들었습니다. 정부·국회·공공 연구기관의 보고서와 보도자료를 주제별로 살펴보고, 지난 발행본도 날짜별로 찾아볼 수 있습니다. 매일 발행되는 리포트는 텔레그램으로도 받아볼 수 있습니다.",
    image: "report.jpg",
    clip: "report",
  },
  8: {
    title: "Now KC",
    desc: "KC 인증 현황을 한눈에 보는 데이터 서비스.",
    story: "KC 인증 현황을 파악하려고 여러 자료에서 숫자를 옮겨 적는 수고를 줄이고 싶었습니다. Now KC는 제품안전과 태양광 분야의 데이터를 모아 통계로 보여주는 서비스입니다.",
    image: "kc.jpg",
    clip: "kc",
  },
  11: {
    title: "WRECKLING",
    desc: "도시를 부수며 전진하는 3D 액션 게임.",
    story: "건물이 길을 막으면 돌아가는 대신 통째로 부수며 전진할 수 있는 액션을 만들고 싶었습니다. 변신한 레클링으로 외계 병력을 뚫고 나가며 서로 다른 분파의 기술을 연달아 쓰고, 적이 몰려들면 칼날 필살기로 길을 엽니다.",
    image: "wreck-v4-still.jpg",
    clip: "wreck-v4",
  },
  1: {
    title: "DEADFALL MOON",
    desc: "달이 깨진 뒤 살아남은 사람들의 이야기를 담은 액션 게임.",
    story: "달이 깨진 뒤, 오언은 빨간 목도리를 두른 목양견과 함께 감염자 사이를 헤쳐 나갑니다. 동료가 적의 시선을 끄는 짧은 순간을 어떻게 쓸지가 중요합니다. 조용히 지나갈지, 장작도끼를 들고 맞설지 직접 결정합니다.",
    image: "dead.jpg",
    clip: "dead",
  },
  12: {
    title: "픽셀 틸트로터",
    desc: "틸트로터를 조종하고 지상 분대를 지휘하는 게임.",
    story: "하늘에서 내려다본 전황과 땅 위 분대의 위기를 한 화면에서 느끼도록 만든 픽셀 액션 게임입니다. 틸트로터를 직접 몰며 지상 분대를 지휘하고, 몰려오는 적의 방향을 읽어 폭격할 지점과 타이밍을 고릅니다.",
    image: "tilt-v2-still.jpg",
    clip: "tilt-v2",
  },
  13: {
    title: "알쓸여지도",
    desc: "지역별 여행 정보와 혜택을 모은 지도.",
    story: "여행 계획을 세울 때 주변 혜택까지 미리 챙길 수 있도록 만들었습니다. 알쓸여지도는 가고 싶은 지역의 여행 정보와 혜택을 지도에서 함께 찾아보는 서비스입니다.",
    image: "map-still.jpg",
    clip: "map",
  },
  14: {
    title: "포켓몬 태그스타",
    desc: "태그스타 1탄의 상성 및 능력치 추천 도구.",
    story: "보스가 나타났을 때 가진 카드 중 어떤 카드가 유리한지 바로 알고 싶었습니다. 태그스타 1탄 73장 중 보유 카드를 등록하고 상대를 지정하면 타입 상성과 능력치를 비교해 추천 순위와 이유를 보여줍니다.",
    image: "tagstar-v2-still.jpg",
    clip: "tagstar-v2",
  },
  16: {
    title: "Dancing With Zombies",
    desc: "17번 국도에서 보급품을 찾고 거점을 지키는 생존 게임.",
    story: "17번 국도를 따라 보급품을 찾고 거점을 지키는 생존 게임입니다. 더 멀리 나가면 필요한 물자를 찾을 기회가 늘지만, 그만큼 돌아올 길도 길어집니다. 언제 수색을 멈추고 돌아설지가 중요한 선택입니다.",
    image: "38b.jpg",
  },
  17: {
    title: "RESCUE",
    desc: "딸의 무전을 따라 건물을 한 층씩 오르는 잠입 구조 게임.",
    story: "무전기 너머 딸의 목소리를 따라 건물을 수색하는 구조 게임입니다. 복도에서 들리는 발소리와 유리 깨지는 소리로 위험을 가늠하고, 숨어 지나갈지 직접 싸울지 결정합니다. 소리만으로도 다음 방을 열기 전 긴장감을 느끼도록 만들었습니다.",
    image: "42f9.jpg",
    clip: "rescue",
  },
  18: {
    title: "동네콕",
    desc: "다시 가고 싶은 곳을 모아두는 장소 다이어리.",
    story: "마음에 들었던 가게를 다시 찾으려고 사진첩과 대화 기록을 뒤질 필요가 없도록 만들었습니다. 다시 찾고 싶은 장소를 모아두는 나만의 장소 다이어리입니다.",
    image: "5list.jpg",
  },
  19: {
    title: "RunningPass",
    desc: "러너가 직접 달려 본 길을 공유하는 지도.",
    story: "지도만 보고는 처음 가는 길이 달리기 좋은지 알기 어렵습니다. 러너들이 직접 달려 본 길을 지도에 공유해 다른 사람의 경험을 바탕으로 코스를 고를 수 있게 했습니다.",
    image: "6list.jpg",
  },
  20: {
    title: "사진책갈피",
    desc: "가족사진을 엮어 인쇄용 앨범을 만드는 앱.",
    story: "휴대폰에 쌓여만 가는 가족사진을 함께 펼쳐 보고 싶었습니다. 사진책갈피는 간직하고 싶은 사진을 골라 인쇄용 앨범으로 엮는 앱입니다.",
    image: "7.png",
  },
  21: {
    title: "청소해요",
    desc: "사진으로 청소할 곳을 진단하고 오염과 재질에 맞는 청소법을 찾는 앱.",
    story: "같은 얼룩도 바닥에 생겼을 때와 옷에 묻었을 때 청소법이 다릅니다. 어디서부터 찾아볼지 막막할 때 사진으로 오염과 재질을 살펴보고 알맞은 청소법을 찾도록 만들었습니다.",
    image: "clean-still.jpg",
    clip: "clean",
  },
  22: {
    title: "태양광 안전 저널",
    desc: "태양광 정책과 안전 기준을 다루는 저널.",
    story: "태양광 정책과 안전 기준을 따로 찾아봐야 하는 번거로움을 줄이기 위해 두 주제를 한곳에서 다루는 저널을 만들었습니다.",
    image: "13a.jpg",
  },
  24: {
    title: "AutoShorts",
    desc: "쇼츠 기획부터 영상 제작까지 이어지는 자동화 도구.",
    story: "짧은 영상 하나에도 기획부터 제작까지 여러 도구가 필요합니다. AutoShorts는 쇼츠 기획에서 영상 제작까지의 작업을 연결해 반복 단계를 자동화하는 도구입니다.",
    image: "15a.jpg",
  },
};
const groups = [
  { id: "Apps", title: "Apps", ids: [0, 2, 3], archive: [21, 18, 19, 20] },
  { id: "Web", title: "Web", ids: [6, 5, 7, 8, 13, 14], archive: [22, 24] },
  { id: "Lab", title: "Games", ids: [11, 1, 12, 4], archive: [16, 17] },
];
const developing = new Set([11, 1, 12, 13, 14]);
function media(i) {
  const { title, image, clip } = projects[i];
  const layout = portrait.has(i) ? "portrait" : "";
  return `<div class="frame img${i} ${layout}" data-clip="${clip || ""}"><img alt="${title}" src="media/${image}"></div>`;
}
const arrow = ico("arrow-up-right");

const $ = (s) => document.querySelector(s);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
if (reduced.matches) $(".foot a").href = "#Apps";
const drawIcons = (root = document) => lucide.createIcons({root});
$(".mark").innerHTML = Array.from(
  { length: 6 },
  (_, i) => '<i style="transform:rotate(' + i * 30 + 'deg)"></i>',
).join("");

const storePage = "https://play.google.com/store/apps/details?id=";
const links = {
  0: storePage + "dev.chagok.garden",
  2: storePage + "dev.takearest.app",
  3: storePage + "com.coolspid.familyxscheduler",
  5: "https://www.ibrief.kr",
  6: "https://www.ottfair.com",
  7: "https://daily-report-web-silk.vercel.app",
  8: "https://now-kc.vercel.app",
  4: "https://blog.naver.com/coolspid/224534498641",
  14: "https://pocket-ivory.vercel.app",
};
const portrait = new Set([0, 2, 3, 21]);
function detailMedia(i) {
  const { title, clip } = projects[i];
  if (!clip) return media(i);
  return `<div class="frame video ${portrait.has(i) ? "portrait" : ""}"><video aria-label="${title}" muted playsinline loop preload="auto" poster="media/${clip}-still.jpg" data-src="media/${clip}.mp4"></video></div>`;
}
function row(i, archived = false) {
  const { title, desc, clip } = projects[i];
  const status = developing.has(i) ? '<small>개발 중</small>' : "";
  const content = archived
    ? `${media(i)}<b>${title}</b><p>${desc}</p>`
    : `${media(i)}<span class="meta"><b>${title}</b>${status}${clip ? ico("circle-play", 21) : arrow}</span>`;
  return `<button class="row" data-id="${i}">${content}</button>`;
}
groups.forEach(({ id, title, ids, archive }) => {
  const section = $("#" + id);
  section.innerHTML = `
    <h2>${title} <sup>${ids.length}</sup></h2>
    <div class="rows">${ids.map(i => row(i)).join("")}</div>
    <details class="archive">
      <summary>Archive <sup>${archive.length}</sup>${ico("chevron-down", 20)}</summary>
      <div class="saved">${archive.map(i => row(i, true)).join("")}</div>
    </details>`;
  if (id === "Lab") $("#game-count").textContent = String(ids.length).padStart(2, "0");
  section.querySelector("details").addEventListener("toggle", queue);
});
const chapters = ["Apps", "Web"].map((name, index) => {
  const target = $("#" + name);
  const covers = [...target.querySelectorAll(".rows img")].slice(0, 3);
  const scene = document.createElement("div");
  scene.className = "chapter " + name.toLowerCase();
  scene.id = name + "-intro";
  scene.innerHTML = `
    <a class="scene" href="#${name}" aria-label="${name} 작품 보기">
      <canvas aria-hidden="true"></canvas>
      <div class="topline"><span>ShinDI</span><span>0${index + 1} / ${name.toUpperCase()}</span></div>
      <strong>${name}</strong>
      <div class="spread" aria-hidden="true">
        ${covers.map(img => `<div><img src="${img.src}" alt=""></div>`).join("")}
      </div>
      <i data-lucide="arrow-down"></i>
    </a>`;
  target.before(scene);
  const state = {
    scene, title: scene.querySelector("strong"), panes: scene.querySelectorAll(".spread > div"),
    ctx: scene.querySelector("canvas").getContext("2d", {willReadFrequently: name === "Apps"}),
    x: 0, y: 0, tx: 0, ty: 0,
  };
  scene.onpointermove = e => {
    const rect = state.ctx.canvas.getBoundingClientRect();
    state.tx = (e.clientX - rect.left) / rect.width - .5;
    state.ty = (e.clientY - rect.top) / rect.height - .5;
  };
  scene.onpointerleave = scene.onpointercancel = () => { state.tx = state.ty = 0; };
  return state;
});
// 회전 중에 둥근 테두리와 흐린 그림자를 매번 합성하지 않도록 크기별로 한 번 그립니다.
function cacheCover(pane) {
  const web = pane.closest(".web") !== null;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d", { willReadFrequently: !web });
  if (!ctx?.roundRect) return;
  canvas.setAttribute("aria-hidden", "true");
  const image = pane.querySelector("img");
  pane.prepend(canvas);
  const resize = () => {
    const width = pane.offsetWidth, height = pane.offsetHeight;
    if (!image.naturalWidth || width <= 32 || height <= 32) return;
    const scale = Math.min(2, devicePixelRatio);
    const pad = 100;
    canvas.width = (width + pad*2)*scale;
    canvas.height = (height + pad*2)*scale;
    ctx.scale(scale, scale);
    ctx.translate(pad, pad);
    const rx = web ? 8 : width*.07, ry = web ? 8 : height*.04;
    ctx.beginPath();
    ctx.roundRect(0, 0, width, height, {x:rx, y:ry});
    ctx.save();
    ctx.shadowOffsetY = 20*scale;
    ctx.shadowBlur = 50*scale;
    ctx.shadowColor = "#05153b38";
    if (web) ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.restore();
    if (web) {
      ctx.clip();
      ctx.drawImage(image, 0, 20, width, height-20);
      ["#ef715f", "#ffc552", "#44b983"].forEach((color, i) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(12.5 + i*9, 10.5, 2.5, 0, Math.PI*2);
        ctx.fill();
      });
      pane.classList.add("cached-frame");
      return;
    }
    ctx.globalCompositeOperation = "destination-out";
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
    ctx.beginPath();
    ctx.roundRect(1, 1, width-2, height-2, {x:rx-1, y:ry-1});
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#ffffffa6";
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(2, 2, width-4, height-4, {x:rx-2, y:ry-2});
    ctx.clip();
    ctx.drawImage(image, 2, 2, width-4, height-4);
    pane.classList.add("cached-frame");
  };
  image.decode().then(() => {
    // 첫 관찰 때도 콜백이 실행되므로 디코딩 직후 별도로 그리지 않습니다.
    new ResizeObserver(resize).observe(pane);
  }).catch(() => canvas.remove());
}
if (!reduced.matches) {
  chapters[0].panes.forEach(cacheCover);
  const web = chapters[1];
  const prepareWeb = new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    // 큰 이미지를 같은 프레임에 세 장 모두 합성하지 않습니다.
    const pending = Array.from(web.panes);
    function paintNext() {
      cacheCover(pending.shift());
      if (pending.length) requestAnimationFrame(paintNext);
    }
    requestAnimationFrame(paintNext);
  }, {rootMargin: "0px 0px 160px"});
  prepareWeb.observe(web.scene);
}
const appStrip = $("#Apps .rows");
const appSlides = [...appStrip.children];
appStrip.id = "app-strip";
appStrip.setAttribute("role", "group");
appStrip.setAttribute("aria-label", "앱 목록");
appStrip.insertAdjacentHTML("beforebegin", `
  <div class="app-nav">
    <button type="button" aria-label="이전 앱" title="이전 앱" aria-controls="app-strip">${ico("arrow-left")}</button>
    <button type="button" aria-label="다음 앱" title="다음 앱" aria-controls="app-strip">${ico("arrow-right")}</button>
  </div>`);
const [prevApp, nextApp] = document.querySelectorAll(".app-nav button");
function updateApps() {
  const middle = appStrip.scrollLeft + appStrip.clientWidth / 2;
  const distance = el => Math.abs(el.offsetLeft + el.offsetWidth / 2 - middle);
  const current = appSlides.reduce((a, b) => distance(a) <= distance(b) ? a : b);
  prevApp.disabled = !current.previousElementSibling;
  nextApp.disabled = !current.nextElementSibling;
  appSlides.forEach(el => el.classList.toggle("current", el === current));
}
function moveApp(step) {
  const index = appSlides.indexOf(appStrip.querySelector(".current"));
  const target = appSlides[index + step];
  if (!target) return;
  appStrip.scrollTo({
    left: target.offsetLeft + (target.offsetWidth - appStrip.clientWidth) / 2,
    behavior: reduced.matches ? "instant" : "smooth",
  });
}
prevApp.onclick = () => moveApp(-1);
nextApp.onclick = () => moveApp(1);
appStrip.addEventListener("scroll", updateApps, { passive: true });
new ResizeObserver(updateApps).observe(appStrip);
updateApps();
// 전환 중에는 카드 표지를 다시 그리지 않도록 보이는 목록만 순차적으로 합성합니다.
if (!reduced.matches) {
  const covers = appSlides.map(row => row.querySelector(".frame"));
  let timer;
  const layers = new IntersectionObserver(([entry]) => {
    clearTimeout(timer);
    if (!entry.isIntersecting) {
      for (const cover of covers) cover.style.removeProperty("will-change");
      return;
    }
    function promote(i) {
      if (dlg.open) return;
      covers[i].style.willChange = "transform";
      if (i + 1 < covers.length) timer = setTimeout(promote, 120, i + 1);
    }
    timer = setTimeout(promote, 160, 0);
  });
  layers.observe(appStrip);
}
drawIcons();

function menu(open) {
  $("header").classList.toggle("open", open);
  $("#menu").setAttribute("aria-expanded", String(open));
}
$("#menu").onclick = () => menu(!$("header").classList.contains("open"));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") menu(false);
});
const dlg = $("dialog");
// 기존 14px 모서리와 32px 그림자를 작은 타일에 한 번 그립니다.
function phoneShadow() {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 512;
  const ctx = tile.getContext("2d", {willReadFrequently:true});
  if (!ctx?.roundRect) return;
  ctx.scale(2,2);
  ctx.roundRect(64,64,128,128,14);
  ctx.shadowColor = "#09296430";
  ctx.shadowBlur = 64;
  ctx.shadowOffsetY = 24;
  ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.globalCompositeOperation = "destination-out";
  ctx.fill();
  dlg.style.setProperty("--phone-shadow", "url("+tile.toDataURL()+")");
}
phoneShadow();
let source,
  closing = false;
function expand(direction, start) {
  if (reduced.matches) return;
  const frame = $("article .frame");
  const rect = frame.getBoundingClientRect();
  const ease = "cubic-bezier(.19,.86,.22,1)";
  const enter = (el, from, duration, delay = 0) => {
    el.getAnimations().forEach(animation => animation.cancel());
    return el.animate([from, {opacity: 1, transform: "none"}],
      {duration, delay, easing: ease, fill: "backwards"});
  };
  if (!direction && dlg.dataset.type === "Apps") {
    // 전체 화면 마스크 대신 선택한 카드와 상세 내용을 독립적으로 펼칩니다.
    const dx = start.left + start.width/2 - rect.left - rect.width/2;
    const dy = start.top + start.height/2 - rect.top - rect.height/2;
    const scale = Math.min(1, start.height / rect.height);
    enter(dlg, {opacity:0}, 240);
    enter($(".copy"), {opacity:0, transform:"translateY(32px)"}, 320, 120);
    enter($(".pager"), {opacity:0, transform:"translateY(16px)"}, 250, 180);
    return enter(frame, {transform:`translate(${dx}px,${dy}px) scale(${scale})`}, 460);
  }
  if (!direction) {
    const x = Math.max(0, Math.min(innerWidth, start.left + start.width/2));
    const y = Math.max(0, Math.min(innerHeight, start.top + start.height/2));
    const opening = {
      Web: ["inset("+y+"px 0 "+(innerHeight-y)+"px)", "inset(0px 0 0px)"],
      Lab: ["polygon(0 100%,0 100%,100% 0,100% 0)", "polygon(0 0,0 200%,100% 100%,100% -100%)"],
    };
    dlg.animate({clipPath: opening[dlg.dataset.type]}, {duration: 610, easing: "cubic-bezier(.6,0,.12,1)"});
    const dx = x-rect.left-rect.width/2, dy = y-rect.top-rect.height/2;
    const zoom = Math.min(1,start.height/rect.height);
    enter(frame, {transform: "translate("+dx+"px,"+dy+"px) scale("+zoom+")"}, 670, 65);
  } else {
    enter(frame, {opacity:0, transform:"translateX("+direction*12+"%) scale(.86)"}, 490);
  }
  const delay = direction ? 0 : 220;
  enter($(".exhibit"), {opacity:0, transform:"scale(.91)"}, 530, 70);
  detail.querySelectorAll(".copy > :not([hidden]), #more").forEach((el,i) =>
    enter(el, {opacity:0, transform:"translateY(22px)"}, 450, delay+i*55));
}
let detailSession;
function appDust(host) {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  host.prepend(canvas);
  const ctx = canvas.getContext("2d");
  let frame, width, height, dust;
  function paint(t) {
    ctx.clearRect(0,0,width,height);
    const phase = t * .00026;
    for (const p of dust) {
      const a = p.angle + phase*p.speed;
      const r = p.radius + .065*Math.sin(3*a + phase + p.band);
      const x = width*(.5 + .5*r*Math.cos(a));
      const y = height*(.5 + .5*r*Math.sin(a));
      // 타원 마스크와 같은 반경으로 가장자리의 투명도만 계산합니다.
      const fade = clamp((1-r)/.24);
      ctx.globalAlpha = fade*p.alpha*(.73 + .27*Math.sin(p.angle*9 + phase*6));
      if (p.flare) sparkle(ctx,x,y,p.size*2.7);
      else ctx.fillRect(x,y,p.size,p.size);
    }
    if (!reduced.matches) frame = requestAnimationFrame(paint);
  }
  function resize() {
    cancelAnimationFrame(frame);
    width = host.clientWidth;
    height = host.clientHeight;
    const scale = Math.min(devicePixelRatio,1.5);
    canvas.width = width*scale;
    canvas.height = height*scale;
    ctx.scale(scale,scale);
    ctx.fillStyle = "#255cff";
    const count = Math.min(2100, Math.round(width*height/190));
    dust = Array.from({length:count}, (_,i) => ({
      angle:Math.random()*tau, band:i%3*2,
      radius:.46 + i%3*.135 + (Math.random()+Math.random()-1)*.28,
      alpha:.28 + Math.random()*.62, speed:.55 + Math.random()*.66,
      size:1.1 + Math.random()**3*(width<460 ? 1.45 : 2), flare:i%49===0,
    }));
    paint(performance.now());
  }
  const observer = new ResizeObserver(resize);
  // 전시 영역이 투명한 첫 70ms에는 전체 화면 마스크 합성을 먼저 처리합니다.
  const start = setTimeout(() => observer.observe(host), reduced.matches ? 0 : 65);
  reduced.addEventListener("change",resize);
  return () => {
    clearTimeout(start);
    observer.disconnect();
    reduced.removeEventListener("change",resize);
    cancelAnimationFrame(frame);
  };
}
function stopDetail() {
  detailSession?.abort();
  detailSession = null;
  $("#detail video")?.pause();
}
// 대화상자의 공통 구조와 아이콘은 유지하고 작품별 정보만 교체합니다.
const detail = $("#detail");
detail.innerHTML = `
  <div class="detailTop">
    <strong>${$(".mark").outerHTML}ShinDI</strong><span class="sectionName"></span>
    <span class="position"></span>
  </div>
  <article>
    <div class="exhibit"></div>
    <div class="copy">
      <small></small><h2 id="project" tabindex="-1"></h2><p></p>
      <a class="visit" target="_blank" rel="noopener"><span></span>${arrow}</a>
    </div>
  </article>
  <div class="pager">
    <button id="previous" aria-label="이전 작품" title="이전 작품">${ico("arrow-left")}</button>
    <button id="more">다음 작품 <b></b> ${ico("arrow-right")}</button>
  </div>`;
drawIcons(detail);
const exhibit = $(".exhibit");
const formatPosition = n => String(n).padStart(2,"0");
let preparedId = null;
function prepareDetail(i) {
  if (preparedId === i) return;
  const project = projects[i];
  const group = groups.find(g => g.ids.includes(i) || g.archive.includes(i));
  const archived = group.archive.includes(i);
  const ids = archived ? group.archive : group.ids;
  const position = ids.indexOf(i);
  const next = ids[(position + 1) % ids.length];
  const previous = ids[(position + ids.length - 1) % ids.length];
  dlg.dataset.type = group.id;
  $(".detailTop").style.setProperty("--progress", 100*(position+1)/ids.length+"%");
  $(".detailTop .sectionName").textContent = "/ " + group.title;
  $(".detailTop .position").textContent = formatPosition(position+1)+" / "+formatPosition(ids.length);
  const status = $(".copy small");
  status.textContent = archived ? "아카이브" : developing.has(i) ? "개발 중" : "";
  status.hidden = !status.textContent;
  $("#project").textContent = project.title;
  $(".copy p").textContent = project.story || project.desc;
  const link = $(".copy .visit");
  link.hidden = !links[i];
  if (links[i]) {
    link.href = links[i];
    link.querySelector("span").textContent = i === 4 ? "네이버 블로그" : i < 4 ? "Google Play" : "사이트 방문";
  } else link.removeAttribute("href");
  $("#more b").textContent = projects[next].title;
  $("#previous").onclick = () => show(previous, -1);
  $("#more").onclick = () => show(next, 1);
  exhibit.innerHTML = detailMedia(i);
  preparedId = i;
}

function prepareFromEvent(e) {
  const row = e.target.closest(".row[data-id]");
  if (!row || dlg.open || closing || row.contains(e.relatedTarget)) return;
  prepareDetail(+row.dataset.id);
}
document.addEventListener("pointerover", prepareFromEvent);
document.addEventListener("focusin", prepareFromEvent);

function playDetail(video, signal, opening) {
  // 표지가 펼쳐지는 동안 파일을 받아 두고 디코더와 화면 합성의 시작을 분리합니다.
  const enable = () => { if (!signal.aborted) video.controls = true; };
  const play = () => {
    if (!signal.aborted) video.play().catch(enable);
  };
  if (reduced.matches) {
    video.src = video.dataset.src;
    enable();
    play();
    return;
  }
  video.tabIndex = 0;
  for (const event of ["pointermove", "pointerdown", "focus", "error", "pause"])
    video.addEventListener(event, enable, { once: true, signal });
  if (opening) {
    // 카드 이동 중에는 표지만 유지하고 실제 전환이 끝난 뒤 플레이어를 시작합니다.
    const start = () => {
      if (signal.aborted || video.hasAttribute("src")) return;
      video.src = video.dataset.src;
      play();
    };
    opening.addEventListener("finish", start, {once:true, signal});
    video.addEventListener("pointerdown", start, {once:true, signal});
    video.addEventListener("focus", start, {once:true, signal});
    return;
  }
  // src 지정만으로도 영상 처리가 시작되므로 첫 합성이 끝날 시간을 둡니다.
  const loadTimer = setTimeout(() => { video.src = video.dataset.src; }, 160);
  const playTimer = setTimeout(play, 300);
  video.addEventListener("play", () => clearTimeout(playTimer), {once:true, signal});
  signal.addEventListener("abort", () => {
    clearTimeout(loadTimer);
    clearTimeout(playTimer);
  }, {once:true});
}

function show(i, direction = 0) {
  if (closing) return;
  const origin = direction ? null : source.querySelector(".frame").getBoundingClientRect();
  stopDetail();
  prepareDetail(i);
  detailSession = new AbortController();
  const {signal} = detailSession;
  const video = exhibit.querySelector("video");
  if (!dlg.open) {
    window.scrollTo({ top: scrollY, behavior: "instant" });
    document.documentElement.classList.add("locked");
    dlg.showModal();
  } else {
    $("#project").focus({ preventScroll: true });
  }
  dlg.scrollTop = 0;
  if (dlg.dataset.type === "Apps")
    signal.addEventListener("abort", appDust(exhibit), {once:true});
  if (direction || reduced.matches) {
    expand(direction, origin);
    if (video) playDetail(video, signal);
  } else {
    // 모달의 포커스와 레이아웃이 반영된 뒤 첫 합성을 시작합니다.
    dlg.style.opacity = "0";
    const opening = requestAnimationFrame(() => {
      dlg.style.opacity = "";
      const transition = expand(0, origin);
      if (video) playDetail(video, signal, transition);
    });
    signal.addEventListener("abort", () => {
      cancelAnimationFrame(opening);
      dlg.style.opacity = "";
    }, {once:true});
  }
}
async function dismiss() {
  if (closing || !dlg.open) return;
  closing = true;
  const unopened = dlg.style.opacity === "0";
  detailSession?.abort();
  // 빠르게 닫을 때 진입 모션과 닫기 모션이 겹치지 않게 현재 화면을 유지합니다.
  dlg.getAnimations({subtree:true}).forEach(animation => animation.pause());
  const fade = dlg.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: reduced.matches || unopened ? 0 : 185,
    easing: "ease-out",
    fill: "forwards",
  });
  await fade.finished;
  dlg.close();
  stopDetail();
  fade.cancel();
  dlg.getAnimations({subtree:true}).forEach((a) => a.cancel());
  exhibit.replaceChildren();
  preparedId = null;
  source.focus({ preventScroll: true });
  document.documentElement.classList.remove("locked");
  closing = false;
  queue();
}
dlg.oncancel = (e) => {
  e.preventDefault();
  dismiss();
};
$("#close").onclick = dismiss;
document.addEventListener("click", (e) => {
  if (!e.target.closest("#menu")) menu(false);
  const btn = e.target.closest("[data-id]");
  if (btn) {
    source = btn;
    show(+btn.dataset.id);
  }
});
if ($("time")) {
  const clock = () => {
    $("time").textContent = new Date().toLocaleTimeString("en-GB", {
      timeZone: "Asia/Seoul",
      hour: "2-digit",
      minute: "2-digit",
    });
  };
  clock();
  setInterval(clock, 15000);
}

const home = $("#home"),
  stage = $("#stage"),
  cross = $("#cross"),
  desk = $(".desk"),
  dcopy = $(".dcopy"),
  intro = $(".intro"),
  rail = $("#Rail");
let openingStart = null;
const releaseAt = 3050;
const openingDuration = releaseAt + 3000;
let replayPending = false;
if (!reduced.matches) {
  if (!scrollY) intro.style.opacity = 0;
  document.querySelectorAll('a[href="#home"]').forEach((link) => {
    link.addEventListener("click", () => {
      replayPending = true;
      queue();
    });
  });
}
$('nav a[href="#cross"]').onclick = (e) => {
  e.preventDefault();
  window.scrollTo({
    top: cross.offsetTop + cross.offsetHeight - stage.offsetHeight,
    behavior: reduced.matches ? "instant" : "smooth",
  });
};
const clamp = (v) => Math.min(1, Math.max(0, v));
function smooth(a, b, t) {
  let u = clamp((t - a) / (b - a));
  return u * u * (3 - 2 * u);
}
const footer = $("footer");
let seed = 4812;
function rnd() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
const layers = [...document.querySelectorAll("#home canvas, #stage canvas, footer canvas")].map((el) =>
  el.getContext("2d"),
);
let glyph,
  w,
  h,
  H,
  pts,
  tiles,
  small,
  step,
  dirty = true,
  lastDraw = 0,
  frameId;
let pointer = null;
let skyCleared = false;
let platesAtStart = false;
const plates = [...document.querySelectorAll(".index .row")];
function revealChapters(vh, t) {
  // 기존 30fps 기준의 포인터 반응 속도를 주사율과 무관하게 유지합니다.
  const follow = 1 - .88 ** (Math.min(100, t-lastDraw)*.03);
  let visible = false;
  chapters.forEach(state => {
    const { scene, title, panes, ctx } = state;
    const idx = scene.classList.contains("web");
    const box = scene.getBoundingClientRect();
    if (box.top >= vh || box.bottom <= 0) return;
    visible = true;
    state.x += (state.tx-state.x)*follow;
    state.y += (state.ty-state.y)*follow;
    const { x, y } = state;
    const progress = smooth(vh * .72, 0, box.top);
    const travel = smooth(0, box.height - vh, -box.top);
    const stacked = small && vh > w;
    const exit = smooth(vh, 0, box.bottom);
    const height = ctx.canvas.clientHeight;
    ctx.save();
    ctx.clearRect(0, 0, w, height);
    ctx.translate(w*(.5+x*.09),height*(.57+y*.08));
    const time = t/1000;
    const depth = progress*.65 + travel + exit;
    if (idx) tunnel(ctx, height, time, depth);
    else orbits(ctx, height, time, depth, vh-box.top-height*(.57+y*.08));
    ctx.restore();
    title.style.transform = `translate(${-x*28}px,${(1-progress)*80 - exit*55}%) scale(${1.32-progress*.32})`;
    panes.forEach((pane, i) => {
      const side = i - 1;
      const k = smooth(.1 + (idx ? i : Math.abs(side)) * .1, 1, progress);
      const spread = k * (.73 + .27 * travel + exit * 1.5);
      pane.style.opacity = smooth(0, .25, k);
      const lift = Math.sin(time*1.6+i*2)*height*.009;
      const parallax = `translate(${x*(i+1)*16}px,${lift+y*(i+1)*12}px) rotateY(${x*19}deg) rotateX(${-y*14}deg) `;
      pane.style.transform = parallax + (idx
        ? `translate(${side*spread*(stacked?12:54)}%,${(1-k)*65+(stacked?side*57:Math.abs(side)*17)*spread}%) rotateY(${-side*(1-travel*.65)*24}deg) rotateX(${(1-k)*74}deg) scale(${(.32+.68*k)*(1-.18*Math.abs(side))+exit*2})`
        : `translate(${side*spread*82}%,${(1-k)*85+Math.abs(side)*spread*11}%) rotate(${side*spread*13+(1-k)*-65}deg) rotateY(${(1-k)*142}deg) scale(${.48+k*.52})`);
    });
  });
  return visible;
}
const tau = 2 * Math.PI;
function orbits(ctx, height, time, depth, visibleBottom = height) {
  const unit = Math.min(w, height);
  ctx.globalCompositeOperation = "lighter";
  const bottom = visibleBottom + 8;
  for (let j=0; j<5; j++) {
    const rotation = (j-2)*.29 + Math.sin(time*.4)*.13 + (depth-1)*.65;
    const rx = unit*(.62+j*.078), ry = unit*(.15+j*.061);
    const sin = Math.sin(rotation), cos = Math.cos(rotation);
    if (bottom < -Math.hypot((rx+18)*sin,(ry+12)*cos)-16) continue;
    ctx.save();
    ctx.rotate(rotation);
    ctx.strokeStyle = j%2 ? "#9bcfff" : "#ffb580";
    for (let n=0; n<7; n++) {
      ctx.globalAlpha = n===0 ? .54 : .11;
      ctx.beginPath();
      ctx.ellipse(0,0,rx+n*3,ry+n*2,0,0,tau);
      ctx.stroke();
    }
    const start = j*2.1+time*(.42+j*.08)+depth*2;
    for (let n=0; n<45; n++) {
      const angle = start-n*.019;
      if (rx*Math.cos(angle)*sin + ry*Math.sin(angle)*cos > bottom+rx*.022) continue;
      ctx.globalAlpha = .92*(1-n/45)**2;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(0,0,rx,ry,0,angle-.021,angle);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#fff";
    sparkle(ctx,Math.cos(start)*rx,Math.sin(start)*ry,small?9:15);
    ctx.restore();
  }
  for(let i=0;i<(small?360:1000);i++) {
    const [a,b,c,d] = pts[i];
    const r = (b+time*.038+depth*.43)%1;
    const y = Math.sin(a*tau)*r*height;
    if (y > bottom) continue;
    ctx.fillStyle = c>.75 ? "#ffd875" : "#e7ffff";
    ctx.globalAlpha = Math.sin(r*Math.PI)*.85;
    sparkle(ctx,Math.cos(a*tau)*r*w,y,.8+d**8*4);
  }
}
function tunnel(ctx, height, time, depth) {
  const u=w*.52, v=height*.54;
  ctx.rotate(.07*Math.sin(time*.45)+(1-depth)*.12);
  ctx.strokeStyle="#007b64";
  ctx.lineWidth=.9;
  ctx.globalAlpha=.21;
  ctx.beginPath();
  for(let j=-6;j<=6;j++) {
    for(const s of [-1,1]) {
      ctx.moveTo(j*u*.055,s*v*.33);
      ctx.lineTo(j*u/3,s*v*2);
      ctx.moveTo(s*u*.33,j*v*.055);
      ctx.lineTo(s*u*2,j*v/3);
    }
  }
  ctx.stroke();
  for(let i=0;i<18;i++){
    const z=(i/18+time*.065+depth*.61)%1;
    const r=.3+z**3*1.45;
    ctx.globalAlpha = Math.sin(z*Math.PI)*.35;
    ctx.strokeRect(-u*r,-v*r,2*u*r,2*v*r);
    for (let j=0;j<4;j++) {
      const x = (j%2?1:-1)*u*r, y = (j<2?1:-1)*v*r;
      ctx.fillStyle = i%3 ? "#00826c" : "#074aff";
      ctx.globalAlpha = Math.sin(z*Math.PI);
      ctx.fillRect(x-2,y-2,4,4);
      ctx.fillRect(x*.5-2,y-2,4,4);
    }
  }
}
function build() {
  seed = 2027;
  w = home.clientWidth;
  small = w <= 740;
  h = home.clientHeight;
  H = stage.clientHeight;
  gameProgress = undefined;
  for (const ctx of [...layers, ...chapters.map(s => s.ctx)]) {
    // 모든 장면에서 논리 좌표와 입자 수는 유지하고 내부 픽셀 수만 제한합니다.
    const area = Math.max(1, w * ctx.canvas.clientHeight);
    const budget = ctx === chapters[0].ctx ? 900000 : 2000000;
    const scale = Math.min(devicePixelRatio, area > 1500000 ? 1 : 1.6, Math.sqrt(budget / area));
    ctx.canvas.width = w * scale;
    ctx.canvas.height = ctx.canvas.clientHeight * scale;
    ctx.scale(scale, scale);
  }
  step = small ? 14 : 23;
  const mask = document.createElement("canvas");
  mask.width = w;
  mask.height = h;
  const ink = mask.getContext("2d");
  tiles = [];
  for (let y = 0; y < H; y += step)
    for (let x = 0; x < w; x += step) {
      const dx = x / w - (small ? 0.46 : 0.58),
        dy = y / H - (small ? 0.64 : 0.5);
      tiles.push([x, y, Math.hypot(dx, dy) * 0.91 + rnd() * 0.085]);
    }
  const title = $("h1");
  const fontSize = parseFloat(getComputedStyle(title).fontSize);
  ink.font = "720 " + fontSize + "px G";
  ink.textAlign = "center";
  const metrics = ink.measureText("ShinDI");
  const center =
    intro.offsetTop + title.offsetTop + title.offsetHeight / 2 - 10;
  const baseline =
    center +
    (metrics.fontBoundingBoxAscent === undefined
      ? metrics.actualBoundingBoxAscent
      : metrics.fontBoundingBoxAscent - metrics.fontBoundingBoxDescent) /
      2;
  ink.fillText("ShinDI", w / 2, baseline);
  const di = title.querySelector(".di");
  const split = w / 2 - title.offsetWidth / 2 + di.offsetLeft;
  const inkColor = getComputedStyle(title).color;
  const blue = getComputedStyle(di).color;
  const pixels = ink.getImageData(0, 0, w, h).data;
  glyph = [];
  const interval = Math.max(2, Math.round(fontSize / 36));
  for (let y = 0; y < h; y += interval)
    for (let x = 0; x < w; x += interval)
      if (pixels[(w * y + x) * 4 + 3] > 100)
        glyph.push([x, y, x < split ? inkColor : blue]);
  if (!glyph.length) glyph.push([w / 2, h / 2, inkColor]);
  // 은하수의 위치와 색은 고정하고 글자에 모일 때의 좌표만 섞습니다.
  pts = Array.from({ length: small ? 2400 : 6250 }, (_, i) => {
    const [a,b,c,d,e,f] = [rnd(),rnd(),rnd(),rnd(),rnd(),rnd()];
    const sign = glyph[i % glyph.length][0] + (f - 0.5) * w * 0.12 < w / 2 ? -1 : 1;
    const shade = e > 0.91 ? "#091c5a" : f > 0.64 ? "#6299ff" : "#074aff";
    return [a,b,c,d,e,f,sign,shade];
  });
  const targets = Array.from(pts, (_, i) => glyph[i % glyph.length]);
  for (let i = targets.length - 1; i >= 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [targets[i], targets[j]] = [targets[j], targets[i]];
  }
  pts.forEach((point, i) => {
    const d = point[3];
    point.push(...targets[i], (0.64 + d ** 6 * 1.95) * (small ? .79 : 1),
      (0.58 + d ** 4 * 1.86) * (small ? .71 : 1));
  });
  stars = pts.map(([a,b,c,d,e,f]) => ({
    a,b,e, base: .84+(c+d+e-1.5)*(.08+.24*f**4),
    radius: .6+1.45*d**5, bright: d>.989,
    color: e>.94 ? "#ffb673" : c>.61 ? "#b2e4ff" : "#477fff",
  })).sort((x,y) => x.color.localeCompare(y.color));
  dirty = true;
}
function sparkle(ctx, x, y, r) {
  const edge = r * 0.16;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.lineTo(x + edge, y - edge);
  ctx.lineTo(x + r * 0.8, y);
  ctx.lineTo(x + edge, y + edge);
  ctx.lineTo(x, y + r);
  ctx.lineTo(x - edge, y + edge);
  ctx.lineTo(x - r * 0.8, y);
  ctx.lineTo(x - edge, y - edge);
  ctx.closePath();
  ctx.fill();
}
const homeBursts = [], contactBursts = [];
home.addEventListener("pointerdown", e => {
  if (e.button !== 0 || e.target.closest("a, button")) return;
  const box = layers[0].canvas.getBoundingClientRect();
  burst(e.clientX - box.left, e.clientY - box.top, homeBursts);
});
function burst(x, y, bursts = contactBursts) {
  if (reduced.matches) return;
  bursts.push({x, y, start: performance.now()});
  if (bursts.length > 5) bursts.shift();
}
footer.addEventListener("pointerdown", e => {
  const box = footer.getBoundingClientRect();
  burst(e.clientX - box.left, e.clientY - box.top);
});
for (const link of footer.querySelectorAll(".routes a")) {
  const glow = () => {
    const rect = link.getBoundingClientRect();
    burst(rect.left + 12, rect.top - footer.getBoundingClientRect().top + rect.height / 2);
  };
  link.addEventListener("pointerenter", glow);
  link.addEventListener("focus", glow);
}
let stars, lastEnter;
const ring = Array.from({length: 120}, (_, i) => {
  const a = tau*i/120;
  return {x: Math.cos(a), y: Math.sin(a), sin3: Math.sin(3*a), cos3: Math.cos(3*a), a};
});
function finale(t, box) {
  const ctx = layers[2], height = box.height;
  const k = reduced.matches ? 1 : smooth(innerHeight * .86, 0, box.top);
  const phase = t * .00027 * 1.2;
  const mobile = w <= 600 && height > w;
  ctx.clearRect(0, 0, w, height);
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.translate(w/2,height/2);
  const tint = footer.querySelector(".routes a:last-child:is(:hover,:focus-visible)") ? "#ff9356" : "#3f8fff";
  const rx = w*(mobile?.57:.46), ry = height*.39;
  for (const p of ring) p.base = 1 + .046*Math.cos(5*p.a-phase*3);
  for (let j=0; j<32; j++) {
    const offset = j/31, angle = phase*2+offset*3;
    const sin = .096*Math.sin(angle), cos = .096*Math.cos(angle);
    ctx.beginPath();
    for (const p of ring) {
      const r = (p.base+p.sin3*cos+p.cos3*sin+.17*(offset-.5))*k;
      ctx.lineTo(p.x*rx*r, p.y*ry*r);
    }
    ctx.closePath();
    ctx.strokeStyle = j<6 ? "#bf77ff" : tint;
    ctx.globalAlpha = (.11+.14*Math.sin(offset*Math.PI))*k;
    ctx.stroke();
  }
  ctx.restore();
  const hover = pointer?.section === footer;
  let color;
  for (const star of stars) {
    const {a,b,e} = star;
    const angle = a*tau + phase*(.3+.09*b);
    const r = star.base + .095*Math.sin(angle*3+phase+b*1.7);
    const scale = k + (1-k)*(.1 + b*.6);
    let x = w/2 + Math.cos(angle)*r*w*(mobile?.64:.54)*scale + (1-k)*(b-.5)*w;
    let y = height/2 + Math.sin(angle)*r*height*.48*scale + (1-k)*(e-.5)*height;
    if (hover) {
      const dx=x-pointer.x+box.left, dy=y-pointer.y+box.top;
      const dist2 = dx*dx+dy*dy;
      if (dist2 < 16900) {
        const push=2*(1-Math.sqrt(dist2)/130)**2;
        x+=dx*push;
        y+=dy*push;
      }
    }
    if (x < -8 || x > w+8 || y < -8 || y > height+8) continue;
    const light = .5+.5*Math.sin(a*113+phase*9);
    if (color !== star.color) ctx.fillStyle = color = star.color;
    ctx.globalAlpha = (.32+.68*light)*smooth(.48,.84,r)*k;
    const size = star.radius*(mobile?.74:1);
    if (star.bright) sparkle(ctx,x,y,2+light*5);
    else if (size < 1) {
      const half = size*.886;
      ctx.fillRect(x-half,y-half,2*half,2*half);
    } else {
      ctx.beginPath();
      ctx.arc(x,y,size,0,tau);
      ctx.fill();
    }
  }
  drawBursts(ctx, t, contactBursts);
  if (lastEnter !== k) footer.style.setProperty("--enter",lastEnter=k);
}
function drawBursts(ctx, t, bursts) {
  while (bursts.length && t-bursts[0].start>1250) bursts.shift();
  for (const {x,y,start} of bursts) {
    const age=clamp((t-start)/1250);
    for (let i=0; i<105; i++) {
      const [a,b,c,d] = pts[i];
      const angle=tau*a+age*.38;
      const r=(20+b*210)*(1-(1-age)**4);
      ctx.fillStyle = bursts === homeBursts
        ? (c>.66 ? "#121725" : c>.3 ? "#144bff" : "#72acff")
        : (c>.66 ? "#ffbd88" : c>.3 ? "#62b6ff" : "#fff");
      ctx.globalAlpha=(1-age)**2;
      sparkle(ctx,x+Math.cos(angle)*r,y+Math.sin(angle)*r+age*age*40,1+d**3*7);
    }
  }
  ctx.globalAlpha=1;
}
function wave(ctx, height, t, p, portal, opening = null) {
  ctx.clearRect(0, 0, w, height);
  const phase = t * 0.00038;
  const sky = ctx === layers[0];
  const hovering = pointer?.section === ctx.canvas.parentElement && p < 0.19;
  const bounds = hovering ? ctx.canvas.getBoundingClientRect() : null;
  const mouseX = hovering ? pointer.x - bounds.left : 0;
  const mouseY = hovering ? pointer.y - bounds.top : 0;
  const elapsed = opening === null ? null : opening - releaseAt;
  const drift = phase * 0.65;
  const top = sky ? p*height - 16 : -16;
  const portalSpread = portal ? smooth(0, .66, p) : 0;
  const skyFade = 1 - smooth(.12, .76, p);
  if (portal ? portalSpread === 1 : skyFade === 0) return;
  const bend = Math.sin(drift)*.23;
  const pullFade = 1 - smooth(.01, .27, p);
  const turnFade = 1 - smooth(.04, .26, p);
  const thinning = .76 * smooth(0, 700, elapsed);
  for (const [a, b, c, d, e, f, sign, shade, gx, gy, color, skyRadius, portalRadius] of pts) {
    let flash = 0;
    let useLetterColor = false;
    let x = a * w,
      y = b * height;
    const side = Math.min(a, 1 - a),
      q = a * 6.283,
      cloud = b > 0.945;
    if (!cloud && !sky) {
      const amp = small ? 0.139 : 0.172;
      y =
        height *
        (0.49 +
          amp *
            (1.22 * Math.sin(q - 0.65 + Math.sin(phase) * 0.18) +
              Math.cos(q * 1.51 + 0.77 + Math.cos(phase) * 0.24) *
                (b - 0.47) *
                1.48 +
              Math.sin(q * 2.64 + b * 3 + phase) * 0.19) +
          (c + e + f - 1.5) * (0.016 + d * d * 0.107));
      x += 6 * Math.sin(phase + f * 7);
    }
    let opacity = (cloud ? 0.32 : 0.28 + 0.71 * e) * clamp((0.41 - side) * 5.6);
    if (small && y > height * 0.5 && y < height * 0.68)
      opacity *= clamp(1 - side * 8);
    let radius = portalRadius;
    if (sky) {
      const distance = a + 0.067 * Math.sin(drift * (0.7 + d) + e * 6.28);
      if (opening === null && distance <= (small ? .36 : .23)) continue;
      const angle = distance * 5.4 - drift + b * 0.55;
      const ripple = Math.sin(angle * 1.7 + drift * 0.5);
      const spread = (c + e + f - 1.5) * (0.024 + b ** 3 * 0.24);
      x =
        w * (0.5 + sign * (distance * 0.56 + 0.012 * Math.sin(angle + e * 6)));
      y =
        height *
        (0.46 -
          sign *
            ((small ? 0.2 : 0.18) *
              Math.sin(distance * 3.45 - 0.35 + bend) +
              0.052 * Math.sin(angle) +
              0.024 * ripple +
              spread +
              0.018 * Math.cos(phase * (1 + c) + f * 6)));
      if (cloud) y = height * (c + 0.045 * Math.sin(drift + a * 6));
      const twinkle = 0.73 + 0.27 * Math.sin(phase * (3 + 4 * e) + a * 70);
      opacity =
        (cloud ? 0.32 : 0.52 + 0.48 * e) *
        twinkle *
        smooth(small ? 0.36 : 0.23, small ? 0.78 : 0.56, distance);
      if (small && y > height * 0.5)
        opacity *=
          1 - smooth(0.5, 0.57, y / height) * (1 - smooth(0.7, 0.86, distance));
      radius = skyRadius;
    }
    if (portal) {
      const spread = portalSpread;
      x += (a - 0.5) * w * spread * 0.85;
      y += (b - 0.5) * height * spread * 0.84 + 16 * Math.sin(phase + e * 8);
      opacity *= 1 - spread;
      radius += spread * (small ? 1 : 2);
    } else {
      let pull = 0;
      let density = 1;
      if (opening !== null) {
        const gather = smooth(c * 230, 990 + d * 240, opening);
        const scatter = smooth(f * 660, 2050 + c * 950, elapsed);
        if (d > 0.943 && elapsed > 0) {
          const peak = 0.14 + 0.67 * e;
          const pulse = 1 - smooth(0, 0.135, Math.abs(scatter - peak));
          flash = pulse * pullFade;
        }
        pull = gather * (1 - scatter) * pullFade;
        useLetterColor = pull > 0.08 + 0.54 * a;
        const arc = Math.sin(scatter * Math.PI);
        const turn = (x < w / 2 ? 1 : -1) * arc * turnFade;
        y += turn * height * (0.18 + 0.1 * Math.sin(b * 5 + scatter * 4));
        x += turn * w * (b - 0.5) * 0.1;
        density -=
          thinning * (1 - smooth(0.04, 0.6, scatter));
        density *= 1 - 0.16 * pull * (0.5 + 0.5 * Math.sin(phase * 6 + e * 19));
      }
      x += (gx - x) * pull;
      y += (gy - y) * pull;
      opacity =
        (opacity + (0.96 - opacity) * pull) *
        density *
        skyFade;
      radius += (small ? 0.45 : 1.1) * pull * density;
      if (hovering) {
        const dx = x - mouseX, dy = y - mouseY;
        const squared = dx*dx + dy*dy;
        if (squared < 145*145) {
          const push = (1 - Math.sqrt(squared)/145) ** 2 * (1 - pull);
          x += dx * push * 2;
          y += dy * push * 2;
        }
      }
    }
    if (opacity < 0.02 && flash < 0.02) continue;
    if (x < -16 || x > w+16 || y < top || y > height+16) continue;
    ctx.fillStyle = portal && p > 0.5 && e > 0.5 ? "#ffa644" : shade;
    if (useLetterColor || flash > 0.02) ctx.fillStyle = color;
    ctx.globalAlpha = opacity;
    if (flash > 0.02) {
      ctx.globalAlpha = Math.max(opacity, flash);
      sparkle(ctx, x, y, radius + flash * (small ? 4.5 : 7.5));
    } else if (portal) ctx.fillRect(x, y, radius * 1.55, radius * 1.55);
    else {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
}
const room = desk.querySelector(".room");
// 작업실이 보이기 전에 이미지와 합성 레이어를 준비합니다.
const prepareRoom = new IntersectionObserver(([entry]) => {
  room.classList.toggle("nearby", entry.isIntersecting);
  if (entry.isIntersecting)
    room.querySelectorAll("img").forEach(img => img.decode().catch(() => {}));
}, {rootMargin:"100% 0px"});
prepareRoom.observe(cross);
const deskLines = desk.querySelectorAll(".topline,.bottomline");
let gameProgress;
function transition(t, p) {
  const ctx = layers[1];
  if (gameProgress === p && p >= .66 && p <= .82) return;
  wave(ctx, H, t, p, true);
  const phase = smooth(0.01, 0.9, p);
  if (phase < 1) {
    ctx.globalCompositeOperation = "destination-over";
    ctx.fillStyle = "#fafbfe";
    if (phase === 0) ctx.fillRect(0, 0, w, H);
    else
      for (const [x, y, v] of tiles) {
        const d = smooth(v, v + 0.085, phase),
          size = (step + 1) * (1 - d);
        if (size > 0)
          ctx.fillRect(x + (step * d) / 2, y + (step * d) / 2, size, size);
      }
    ctx.globalCompositeOperation = "source-over";
  }
  const enter = smooth(0.52, 0.92, p);
  if (gameProgress !== p) {
    gameProgress = p;
    desk.style.opacity = 1;
    deskLines.forEach(el => el.style.opacity = smooth(.82, .97, p));
    dcopy.style.opacity = enter;
    dcopy.style.transform = "translateY(" + (1 - enter) * 45 + "px)";
    desk.inert = p < .55;
    room.style.transform = "translateY(-50%) scale(" + (1 + (1 - enter) * .18) + ")";
  }
  if (p > 0.82) {
    for (let i = 0; i < 85; i++) {
      const [x, y, c, d] = pts[i];
      ctx.fillStyle = d > 0.64 ? "#ffba65" : "#94d0ff";
      ctx.globalAlpha = enter * (0.38 + 0.35 * Math.sin(t * 0.0016 + c * 40));
      ctx.fillRect(x * w, y * H + Math.cos(t * 0.0006 + c * 25) * 10, 2, 2);
    }
    ctx.globalAlpha = 1;
  }
}
function draw(t) {
  if (dlg.open) {
    frameId = 0;
    return;
  }
  const y = window.scrollY,
    vh = innerHeight,
    box = cross.getBoundingClientRect();
  const p = clamp(-box.top / Math.max(1, box.height - H));
  const end = footer.getBoundingClientRect();
  const u = clamp(y / h);
  if (replayPending && y <= 1) {
    openingStart = t;
    replayPending = false;
  }
  if (
    openingStart !== null &&
    (t - openingStart >= openingDuration || u >= 0.27)
  )
    openingStart = null;
  const opening = openingStart === null ? null : t - openingStart;
  // 애니메이션 스타일을 쓰기 전에 레이아웃을 한 번만 읽습니다.
  const listVisible = y >= h || !platesAtStart;
  const scrollRange = dirty ? document.documentElement.scrollHeight - vh : 0;
  const rects = dirty && listVisible ? plates.map(el =>
    el.getBoundingClientRect().top - el.offsetShift) : null;
  const chapterVisible = revealChapters(vh, t);
  const inIntro = y < h;
  const gameVisible = box.top < vh && box.bottom > 0;
  if (gameVisible !== room.classList.contains("playing"))
    room.classList.toggle("playing", gameVisible);
  const gameMoving = gameVisible && (p < .66 || p > .82);
  const active = end.top < vh || inIntro || chapterVisible || gameMoving;
  if (end.top < vh) finale(t, end);
  if (inIntro) {
    if (u < .76 || homeBursts.length || !skyCleared) {
      wave(layers[0], h, t, u, false, opening);
      skyCleared = u >= .76 && !homeBursts.length;
    }
    drawBursts(layers[0], t, homeBursts);
    const reveal = opening === null ? 1 : smooth(0, 990, opening - releaseAt);
    intro.style.opacity =
      Math.max(reveal, smooth(0.01, 0.27, u)) * (1 - smooth(0.12, 0.64, u));
  }
  if (gameVisible) transition(t, p);
  lastDraw = t;
  if (dirty) {
    intro.style.transform =
      "translateY(" + (y * 0.22 - 10) + "px) scale(" + (1 - u * 0.26) + ")";
    rail.style.transform =
      "scaleX(" + clamp(y / Math.max(1, scrollRange)) + ")";
    if (rects) updatePlates(vh, rects);
    platesAtStart = inIntro;
    dirty = false;
  }
  frameId = active ? requestAnimationFrame(draw) : 0;
}
function updatePlates(vh, rects) {
  plates.forEach((el, i) => {
    const enter = smooth(vh + 10, vh * 0.78, rects[i]);
    const isArchive = el.closest(".archive");
    const dy = (1 - enter) * (isArchive ? 40 : 16);
    if (el.offsetShift === dy && el.style.opacity) return;
    el.offsetShift = dy;
    el.style.transform = "translateY(" + dy + "px)";
    el.style.opacity = 0.12 + 0.88 * enter;
    if (isArchive)
      el.querySelector(".frame").style.clipPath =
        "inset(0 0 " + (1 - enter) * 70 + "% 0)";
  });
}
function queue() {
  dirty = true;
  if (pts && !frameId && !reduced.matches)
    frameId = requestAnimationFrame(draw);
}
function setup() {
  build();
  for (let el of plates) el.offsetShift ??= 0;
  if (reduced.matches) {
    wave(layers[0], h, 0, 0, false);
    finale(0, footer.getBoundingClientRect());
    return;
  }
  queue();
}
for (const section of [home, footer]) {
  section.onpointermove = (e) => {
    pointer = { section, x: e.clientX, y: e.clientY };
  };
  section.onpointerleave = section.onpointercancel = () => {
    pointer = null;
  };
}
window.addEventListener("scroll", queue, { passive: true });
let resizeFrame;
window.addEventListener("resize", () => {
  if (resizeFrame) return;
  resizeFrame = requestAnimationFrame(() => {
    resizeFrame = 0;
    setup();
  });
});
reduced.onchange = () => location.reload();
Promise.allSettled([document.fonts.ready, document.fonts.load("16px P")]).then(
  () => {
    replayPending = !reduced.matches && scrollY <= 1;
    setup();
  },
);
