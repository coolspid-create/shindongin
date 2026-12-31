const ico = (n, size = 20) =>
  '<i data-lucide="' + n + '" width="' + size + '" height="' + size + '"></i>';
const projects = {
  0: {
    title: "고요정원",
    desc: "집중한 시간이 쌓일수록 나만의 정원이 자랍니다.",
    image: "garden-still.jpg",
    clip: "garden",
  },
  2: {
    title: "그냥쉴게요",
    desc: "음악과 자연음을 골라 잠시 쉬어가는 휴식 앱.",
    image: "rest-still.jpg",
    clip: "rest",
  },
  3: {
    title: "가족일정",
    desc: "온 가족의 일정과 교육비를 한곳에서 관리하는 앱.",
    image: "family-still.jpg",
    clip: "family",
  },
  4: {
    title: "THIRTY FLOORS",
    desc: "30층에 남은 딸을 찾아 올라가는 잠입 생존 게임.",
    image: "floors-still.jpg",
    clip: "floors",
  },
  6: {
    title: "OTT FAIR",
    desc: "한국어와 영어로 전하는 OTT 뉴스와 리뷰.",
    image: "ott.jpg",
    clip: "ott",
  },
  5: {
    title: "Insight Briefing",
    desc: "하루의 주요 뉴스를 추려 전하는 아침 브리핑.",
    image: "brief.jpg",
    clip: "brief",
  },
  7: {
    title: "오늘의 공공리포트",
    desc: "매일 만나는 공공 부문 리포트.",
    image: "report.jpg",
    clip: "report",
  },
  8: {
    title: "Now KC",
    desc: "KC 인증 현황을 한눈에 보는 데이터 서비스.",
    image: "kc.jpg",
    clip: "kc",
  },
  11: {
    title: "WRECKLING",
    desc: "도시를 부수며 전진하는 3D 액션 게임.",
    image: "wreck-v4-still.jpg",
    clip: "wreck-v4",
  },
  1: {
    title: "DEADFALL MOON",
    desc: "달이 깨진 뒤 살아남은 사람들의 이야기를 담은 액션 게임.",
    image: "dead.jpg",
    clip: "dead",
  },
  12: {
    title: "픽셀 틸트로터",
    desc: "틸트로터를 조종하고 지상 분대를 지휘하는 게임.",
    image: "tilt-v2-still.jpg",
    clip: "tilt-v2",
  },
  13: {
    title: "알쓸여지도",
    desc: "지역별 여행 정보와 혜택을 모은 지도.",
    image: "map-still.jpg",
    clip: "map",
  },
  14: {
    title: "포켓몬 태그스타",
    desc: "태그스타 1탄의 상성 및 능력치 추천 도구.",
    image: "pocket.jpg",
  },
  16: {
    title: "Dancing With Zombies",
    desc: "17번 국도에서 보급품을 찾고 거점을 지키는 생존 게임.",
    image: "38b.jpg",
  },
  17: {
    title: "RESCUE",
    desc: "딸의 무전을 따라 건물을 한 층씩 오르는 잠입 구조 게임.",
    image: "42f9.jpg",
    clip: "rescue",
  },
  18: {
    title: "동네콕",
    desc: "다시 가고 싶은 곳을 모아두는 장소 다이어리.",
    image: "5list.jpg",
  },
  19: {
    title: "RunningPass",
    desc: "러너가 직접 달려 본 길을 공유하는 지도.",
    image: "6list.jpg",
  },
  20: {
    title: "사진책갈피",
    desc: "가족사진을 엮어 인쇄용 앨범을 만드는 앱.",
    image: "7.png",
  },
  21: {
    title: "청소해요",
    desc: "사진으로 청소할 곳을 진단하고 오염과 재질에 맞는 청소법을 찾는 앱.",
    image: "clean-still.jpg",
    clip: "clean",
  },
  22: {
    title: "태양광 안전 저널",
    desc: "태양광 정책과 안전 기준을 다루는 저널.",
    image: "13a.jpg",
  },
  24: {
    title: "AutoShorts",
    desc: "쇼츠 기획부터 영상 제작까지 이어지는 자동화 도구.",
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
const drawIcons = () => lucide.createIcons();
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
  return `<div class="frame video ${portrait.has(i) ? "portrait" : ""}"><video aria-label="${title}" muted playsinline loop controls poster="media/${clip}-still.jpg" src="media/${clip}.mp4"></video></div>`;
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
let source,
  closing = false;
function expand() {
  const { top, left, right, bottom } = source.getBoundingClientRect();
  const clip =
    "inset(" +
    [top, innerWidth - right, innerHeight - bottom, left]
      .map((x) => Math.max(0, x) + "px")
      .join(" ") +
    " round 6px)";
  return dlg.animate(
    [{ clipPath: clip }, { clipPath: "inset(0px round 0px)" }],
    {
      duration: reduced.matches ? 0 : 470,
      easing: "cubic-bezier(.65,0,.19,1)",
    },
  );
}
function stopDetail() {
  $("#detail video")?.pause();
}
function show(i) {
  const group = groups.find(g => g.ids.includes(i) || g.archive.includes(i));
  const archived = group.archive.includes(i);
  const ids = archived ? group.archive : group.ids;
  const status = archived ? "아카이브" : developing.has(i) ? "개발 중" : "";
  const next = ids[(ids.indexOf(i) + 1) % ids.length];
  if (closing) return;
  const visual = detailMedia(i);
  const link = links[i]
    ? `<a class="visit" href="${links[i]}" target="_blank" rel="noopener">${i === 4 ? "네이버 블로그" : i < 4 ? "Google Play" : "사이트 방문"} ${arrow}</a>`
    : "";
  stopDetail();
  dlg.dataset.type = group.id;
  $("#detail").innerHTML =
    `<div class="detailTop">ShinDI &nbsp; / &nbsp; ${group.title} &nbsp; / &nbsp; ${String(ids.indexOf(i) + 1).padStart(2, "0")}</div>
 <article>${visual}<div>${status ? `<small>${status}</small>` : ""}<h2 id="project" tabindex="-1">${projects[i].title}</h2><p>${projects[i].desc}</p>${link}</div></article>
 <button id="more">다음 작품 <b>${projects[next].title}</b> ${ico("arrow-right")}</button>`;
  drawIcons();
  if (!dlg.open) {
    window.scrollTo({ top: scrollY, behavior: "instant" });
    document.documentElement.classList.add("locked");
    dlg.showModal();
    expand();
  } else {
    if (!reduced.matches)
      $("#detail").animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 250,
        easing: "ease-out",
      });
    $("#project").focus({ preventScroll: true });
  }
  dlg.scrollTop = 0;
  $("#more").onclick = () => show(next);
  $("#detail video")?.play().catch(() => {});
}
async function dismiss() {
  if (closing) return;
  closing = true;
  const fade = dlg.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: reduced.matches ? 0 : 185,
    easing: "ease-out",
    fill: "forwards",
  });
  await fade.finished;
  stopDetail();
  dlg.close();
  fade.cancel();
  dlg.getAnimations().forEach((a) => a.cancel());
  $("#detail").replaceChildren();
  source.focus({ preventScroll: true });
  document.documentElement.classList.remove("locked");
  closing = false;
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
const layers = [...document.querySelectorAll("canvas")].map((el) =>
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
  old = -100,
  frameId;
let pointer = null;
const plates = [...document.querySelectorAll(".index .row")];
const appFrames = [...document.querySelectorAll("#Apps .rows .frame")];
function build() {
  seed = 2027;
  w = home.clientWidth;
  small = w <= 740;
  h = home.clientHeight;
  H = stage.clientHeight;
  for (let ctx of layers) {
    const scale = Math.min(1.6, devicePixelRatio);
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
  pts.forEach((point, i) => point.push(...targets[i]));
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
  for (const [a, b, c, d, e, f, sign, shade, gx, gy, color] of pts) {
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
    let radius = (0.58 + d ** 4 * 1.86) * (small ? 0.71 : 1);
    if (sky) {
      const distance = a + 0.067 * Math.sin(drift * (0.7 + d) + e * 6.28);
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
              Math.sin(distance * 3.45 - 0.35 + 0.23 * Math.sin(drift)) +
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
      radius = (0.64 + d ** 6 * 1.95) * (small ? 0.79 : 1);
    }
    if (portal) {
      const spread = smooth(0, 0.66, p);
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
          flash = pulse * (1 - smooth(0.01, 0.27, p));
        }
        pull = gather * (1 - scatter) * (1 - smooth(0.01, 0.27, p));
        useLetterColor = pull > 0.08 + 0.54 * a;
        const arc = Math.sin(scatter * Math.PI);
        const turn = (x < w / 2 ? 1 : -1) * arc * (1 - smooth(0.04, 0.26, p));
        y += turn * height * (0.18 + 0.1 * Math.sin(b * 5 + scatter * 4));
        x += turn * w * (b - 0.5) * 0.1;
        density -=
          0.76 * smooth(0, 700, elapsed) * (1 - smooth(0.04, 0.6, scatter));
        density *= 1 - 0.16 * pull * (0.5 + 0.5 * Math.sin(phase * 6 + e * 19));
      }
      x += (gx - x) * pull;
      y += (gy - y) * pull;
      opacity =
        (opacity + (0.96 - opacity) * pull) *
        density *
        (1 - smooth(0.12, 0.76, p));
      radius += (small ? 0.45 : 1.1) * pull * density;
      if (ctx === layers[2]) {
        opacity *= 0.75;
        y += Math.sin(a * 8 + t * 0.001) * height * 0.05;
      }
      if (hovering) {
        const dist = Math.hypot(x - mouseX, y - mouseY),
          push = clamp(1 - dist / 145) ** 2 * (1 - pull);
        x += (x - mouseX) * push * 2;
        y += (y - mouseY) * push * 2;
      }
    }
    if (opacity < 0.02 && flash < 0.02) continue;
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
function transition(t, p) {
  const ctx = layers[1];
  desk.style.opacity = 1;
  wave(ctx, H, t, p, true);
  const phase = smooth(0.01, 0.9, p);
  desk
    .querySelectorAll(".topline,.bottomline")
    .forEach((el) => (el.style.opacity = smooth(0.82, 0.97, p)));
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
  dcopy.style.opacity = enter;
  dcopy.style.transform = "translateY(" + (1 - enter) * 45 + "px)";
  desk.inert = p < 0.55;
  $(".room").style.transform =
    "translateY(-50%) scale(" + (1 + (1 - enter) * 0.18) + ")";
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
  const active = end.top < vh || y < h || (box.top < vh && box.bottom > 0);
  if (dirty || (active && t - old >= 32)) {
    if (end.top < vh) wave(layers[2], end.height, t, 0, false);
    if (y < h) {
      wave(layers[0], h, t, u, false, opening);
      const reveal = opening === null ? 1 : smooth(0, 990, opening - releaseAt);
      intro.style.opacity =
        Math.max(reveal, smooth(0.01, 0.27, u)) * (1 - smooth(0.12, 0.64, u));
    }
    if (box.top < vh && box.bottom > 0) transition(t, p);
    old = t;
  }
  if (dirty) {
    intro.style.transform =
      "translateY(" + (y * 0.22 - 10) + "px) scale(" + (1 - u * 0.26) + ")";
    rail.style.transform =
      "scaleX(" + clamp(y / (document.documentElement.scrollHeight - vh)) + ")";
    const reveal = smooth(0, h * 0.67, y);
    appFrames.forEach((frame, i) => {
      const tilt = (1 - reveal) * (i - 1) * 3;
      frame.style.transform = small || reveal === 1 ? "" : `rotate(${tilt}deg) rotateX(${(1 - reveal) * 6}deg)`;
    });
    const rects = plates.map(
      (el) => el.getBoundingClientRect().top - el.offsetShift,
    );
    plates.forEach((el, i) => {
      const isArchive = el.closest(".archive");
      const enter = smooth(vh + 10, vh * 0.78, rects[i]);
      const dy = (1 - enter) * (isArchive ? 40 : 16);
      el.offsetShift = dy;
      el.style.transform = "translateY(" + dy + "px)";
      el.style.opacity = 0.12 + 0.88 * enter;
      if (isArchive)
        el.querySelector(".frame").style.clipPath =
          "inset(0 0 " + (1 - enter) * 70 + "% 0)";
    });
    dirty = false;
  }
  frameId = active ? requestAnimationFrame(draw) : 0;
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
    wave(layers[2], footer.clientHeight, 0, 0, false);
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
window.addEventListener("resize", setup);
reduced.onchange = () => location.reload();
Promise.allSettled([document.fonts.ready, document.fonts.load("16px P")]).then(
  () => {
    replayPending = !reduced.matches && scrollY <= 1;
    setup();
  },
);
