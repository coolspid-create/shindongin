const $ = (s) => document.querySelector(s);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
if (reduced.matches) $(".foot a").href = "#Apps";
const drawIcons = (root = document) => lucide.createIcons({root});
$(".mark").innerHTML = Array.from(
  { length: 6 },
  (_, i) => '<i style="transform:rotate(' + i * 30 + 'deg)"></i>',
).join("");

function row(i, archived = false) {
  const { title, desc, clip } = projects[i];
  const status = developing.has(i) ? '<small>개발 중</small>' : "";
  const content = archived
    ? `${media(i)}<b>${title}</b><p>${desc}</p>`
    : `${media(i)}<span class="meta"><b>${title}</b>${status}${clip ? ico("circle-play", 21) : arrow}</span>`;
  return `<a href="${paths[i]}" class="row" data-id="${i}">${content}</a>`;
}
groups.forEach(({ id, title, ids, archive }) => {
  const section = $("#" + id);
  section.innerHTML = `
    <div class="index-heading">
      <h2>${title}</h2>
      <span class="count">${String(ids.length).padStart(2, "0")}</span>
    </div>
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
    scene, stage: scene.querySelector(".scene"),
    title: scene.querySelector("strong"), panes: scene.querySelectorAll(".spread > div"),
    ctx: scene.querySelector("canvas").getContext("2d", {willReadFrequently: true}),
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
async function cacheCover(pane) {
  const image = pane.querySelector("img");
  try {
    await image.decode();
  } catch {
    return;
  }
  const web = pane.closest(".web") !== null;
  const canvas = document.createElement("canvas");
  const output = canvas.getContext("bitmaprenderer");
  if (!output || !window.OffscreenCanvas) return;
  const surface = new OffscreenCanvas(1, 1);
  const ctx = surface.getContext("2d", { willReadFrequently: true });
  if (!ctx?.roundRect) return;
  canvas.setAttribute("aria-hidden", "true");
  pane.prepend(canvas);
  function publish() {
    const bitmap = surface.transferToImageBitmap();
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    output.transferFromImageBitmap(bitmap);
    pane.classList.add("cached-frame");
    surface.width = 1;
  }
  const resize = () => {
    const width = pane.offsetWidth, height = pane.offsetHeight;
    if (!image.naturalWidth || width <= 32 || height <= 32) return;
    const scale = Math.min(2, devicePixelRatio);
    const pad = 100;
    surface.width = (width + pad*2)*scale;
    surface.height = (height + pad*2)*scale;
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
      publish();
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
    publish();
  };
  // 첫 관찰 때도 콜백이 실행되므로 디코딩 직후 별도로 그리지 않습니다.
  new ResizeObserver(resize).observe(pane);
}
if (!reduced.matches) {
  // 표지 합성이 스크롤 진입과 겹치지 않도록 한 장씩 준비합니다.
  const pending = chapters.flatMap(chapter => [...chapter.panes]);
  async function prepareNext() {
    await cacheCover(pending.shift());
    if (pending.length) requestAnimationFrame(prepareNext);
  }
  requestAnimationFrame(prepareNext);
}
const appStrip = $("#Apps .rows");
const appSlides = [...appStrip.children];
// 목록 진입 전에 한 장씩 디코딩한 뒤 합성 레이어를 준비합니다.
const tablet = matchMedia("(min-width: 741px) and (max-width: 1440px) and (min-height: 700px) and (max-height: 1440px) and (min-resolution: 2dppx)");
// 목록의 첫 노출 시 원본 디코딩과 축소를 반복하지 않도록 표시 크기로 준비합니다.
async function preparePoster(image) {
  if (!window.createImageBitmap || !image.naturalWidth) return;
  const frame = image.parentElement;
  const width = frame.clientWidth, height = frame.clientHeight;
  if (!width || !height) return;
  const scale = Math.min(1, devicePixelRatio * Math.max(
    width / image.naturalWidth, height / image.naturalHeight));
  const target = Math.ceil(image.naturalWidth * scale);
  const canvas = frame.querySelector("canvas") || document.createElement("canvas");
  if (canvas.width === target && canvas.isConnected) return;
  const output = canvas.getContext("bitmaprenderer");
  if (!output) return;
  const bitmap = await createImageBitmap(image, {resizeWidth:target, resizeQuality:"high"});
  if (width !== frame.clientWidth || height !== frame.clientHeight) {
    bitmap.close();
    return;
  }
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  canvas.setAttribute("aria-hidden", "true");
  output.transferFromImageBitmap(bitmap);
  if (!canvas.isConnected) frame.append(canvas);
  frame.classList.add("ready-poster");
}
function prepareStrip(strip) {
  const slides = [...strip.children];
  let generation = 0;
  new IntersectionObserver(([entry]) => {
    const token = ++generation;
    if (!entry.isIntersecting) {
      slides.forEach(row => row.style.removeProperty("will-change"));
      return;
    }
    async function prepareSlides() {
      for (const slide of slides) {
        if (token !== generation) return;
        const image = slide.querySelector("img");
        await image.decode().catch(() => {});
        if (strip.closest("#Work")) await preparePoster(image).catch(() => {});
        if (token !== generation) return;
        slide.style.willChange = "transform, opacity";
        await new Promise(requestAnimationFrame);
      }
    }
    prepareSlides();
  }, {rootMargin: "150% 0px"}).observe(strip);
  if (strip.closest("#Work")) {
    new ResizeObserver(() => {
      for (const img of strip.querySelectorAll(".ready-poster img")) {
        preparePoster(img).catch(() => img.parentElement.classList.remove("ready-poster"));
      }
    }).observe(strip);
  }
}
if (!reduced.matches) {
  prepareStrip(appStrip);
  prepareStrip($("#Web .rows"));
  prepareStrip($("#Lab .rows"));
}
appStrip.id = "app-strip";
appStrip.setAttribute("role", "group");
appStrip.setAttribute("aria-label", "앱 목록");
$("#Apps .index-heading").insertAdjacentHTML("beforeend", `
  <div class="app-nav">
    <button type="button" aria-label="이전 앱" title="이전 앱" aria-controls="app-strip">${ico("arrow-left")}</button>
    <span aria-live="polite"></span>
    <button type="button" aria-label="다음 앱" title="다음 앱" aria-controls="app-strip">${ico("arrow-right")}</button>
  </div>`);
const [prevApp, nextApp] = document.querySelectorAll(".app-nav button");
const appPosition = $(".app-nav span");
function updateApps() {
  const middle = appStrip.scrollLeft + appStrip.clientWidth / 2;
  const distance = el => Math.abs(el.offsetLeft + el.offsetWidth / 2 - middle);
  const current = appSlides.reduce((a, b) => distance(a) <= distance(b) ? a : b);
  if (current.classList.contains("current")) return;
  appPosition.textContent = (appSlides.indexOf(current) + 1) + " / " + appSlides.length;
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
  $("#menu").title = open ? "메뉴 닫기" : "메뉴";
  $("#menu").setAttribute("aria-label", $("#menu").title);
}
$("#menu").onclick = () => menu(!$("header").classList.contains("open"));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") menu(false);
});

// 한 번에 한 작품만 준비합니다. 데이터 절약 모드에서는 탐색 전 요청하지 않습니다.
let candidate;
function prepareRoute(row) {
  if (!row || navigator.connection?.saveData || candidate?.href === row.href) return;
  const url = row.href;
  candidate?.hint.remove();
  let hint;
  if (HTMLScriptElement.supports?.("speculationrules")) {
    hint = document.createElement("script");
    hint.type = "speculationrules";
    hint.textContent = JSON.stringify({prerender:[{source:"list",urls:[url],eagerness:"immediate"}]});
  } else {
    hint = document.createElement("link");
    hint.rel = "prefetch";
    hint.as = "document";
    hint.href = url;
  }
  document.head.append(hint);
  candidate = {hint, href:url, row};
}
const visibleRows = new Set();
let prepareTimer, scrolling = false;
function prepareVisible() {
  scrolling = false;
  if (!visibleRows.size || visibleRows.has(candidate?.row)) return;
  prepareRoute(visibleRows.values().next().value);
}
function deferRoute() {
  clearTimeout(prepareTimer);
  prepareTimer = setTimeout(prepareVisible, 150);
}
// 스크롤로 스쳐 가는 작품의 상세 페이지는 실행하지 않습니다.
for (const target of [document, appStrip]) {
  const supportsEnd = "onscrollend" in target;
  target.addEventListener("scroll", () => {
    scrolling = true;
    if (!supportsEnd) deferRoute();
    else clearTimeout(prepareTimer);
  }, {passive:true});
  if (supportsEnd) target.addEventListener("scrollend", deferRoute);
}
document.addEventListener("pointerover", e => {
  if (!scrolling) prepareRoute(e.target.closest("a.row"));
});
for (const type of ["focusin","pointerdown"]) {
  document.addEventListener(type, e => prepareRoute(e.target.closest("a.row")));
}
const candidates = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.intersectionRatio >= .35) visibleRows.add(entry.target);
    else visibleRows.delete(entry.target);
    if (!entry.isIntersecting && entry.target === candidate?.row) {
      candidate.hint.remove();
      candidate = null;
    }
  }
  if (!scrolling) deferRoute();
}, {threshold:[0,.35]});
for (const row of document.querySelectorAll(".rows .row")) candidates.observe(row);

document.addEventListener("click", e => {
  if (!e.target.closest("#menu")) menu(false);
  const row = e.target.closest("a.row");
  if (!row || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.defaultPrevented) return;
  const box = row.querySelector(".frame").getBoundingClientRect();
  history.scrollRestoration = "manual";
  history.replaceState({...history.state, portfolio:{
    id:row.dataset.id, y:scrollY, left:appStrip.scrollLeft,
    archives:Array.from(document.querySelectorAll("details[open]"), el=>el.closest(".index").id)
  }}, "");
  try {
    sessionStorage.setItem("portfolio-entry", JSON.stringify({
      path:row.pathname, from:location.href, box:box.toJSON(), time:Date.now()
    }));
  } catch {}
});
window.addEventListener("pageshow", e => {
  const state = history.state?.portfolio;
  if (!state) return;
  history.replaceState({...history.state, portfolio:null}, "");
  history.scrollRestoration = "auto";
  for (const id of state.archives) document.querySelector("#"+id+" details").open = true;
  document.fonts.ready.then(() => requestAnimationFrame(() => {
    appStrip.scrollTo({left:state.left,behavior:"instant"});
    scrollTo({top:state.y,behavior:"instant"});
    document.querySelector('[data-id="'+state.id+'"]')?.focus({preventScroll:true});
  }));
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
const releaseAt = 2750;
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
const localScene = createParticleScene(null);
const workerLayers = [document.createElement("canvas"), document.createElement("canvas")];
let painter, currentLayer;
function pausePainter() {
  if (currentLayer) painter?.postMessage({stop:true});
  currentLayer = null;
}
function useLocalScene() {
  painter?.terminate();
  painter = currentLayer = null;
  workerLayers.forEach(el => el.remove());
  skyCleared = false;
  queue();
}
if (!reduced.matches && window.Worker && HTMLCanvasElement.prototype.transferControlToOffscreen) {
  try {
    painter = new Worker("particle-worker.js");
    painter.onerror = useLocalScene;
    painter.onmessage = ({data}) => {
      if (data === "lost") useLocalScene();
    };
    const [overlay, surface] = workerLayers.map(el => {
      el.setAttribute("aria-hidden", "true");
      return el.transferControlToOffscreen();
    });
    painter.postMessage({overlay, surface}, [overlay, surface]);
  } catch {
    painter?.terminate();
    painter = null;
  }
}
function paintParticles(frame) {
  const ctx = layers[frame.contact ? 2 : 0];
  if (!painter) return localScene.paint(ctx, frame);
  const base = ctx.canvas;
  if (currentLayer === base && !dirty) return;
  currentLayer = base;
  if (workerLayers[0].previousElementSibling !== base) base.after(...workerLayers);
  painter.postMessage({...frame, width:w, widthPx:base.width, heightPx:base.height,
    openingStart, duration:openingDuration, origin:performance.timeOrigin});
}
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
    const stacked = w <= 1024 && vh > w;
    const exit = smooth(vh, 0, box.bottom);
    // 목록이 올라오면 인트로 하단부터 같은 바탕색으로 이어 줍니다.
    const wash = smooth(.8, 1, box.bottom / vh);
    if (state.wash !== wash) {
      state.wash = wash;
      state.stage.style.setProperty("--wash", wash * 100 + "%");
    }
    const height = state.height;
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
  for (const chapter of chapters) chapter.height = chapter.ctx.canvas.clientHeight;
  for (const chapter of chapters) chapter.stage.style.setProperty("--wash-width", Math.ceil(w/2));
  for (const ctx of [...layers, ...chapters.map(s => s.ctx)]) {
    // 모든 장면에서 논리 좌표와 입자 수는 유지하고 내부 픽셀 수만 제한합니다.
    const area = Math.max(1, w * ctx.canvas.clientHeight);
    const budget = ctx === chapters[0].ctx ? 900000 : 2000000;
    const limit = tablet.matches && ctx !== layers[0] ? 1.2 : 1.6;
    const scale = Math.min(devicePixelRatio, area > 1500000 ? 1 : limit, Math.sqrt(budget / area));
    ctx.canvas.width = w * scale;
    ctx.canvas.height = ctx.canvas.clientHeight * scale;
    ctx.scale(scale, scale);
  }
  step = small ? 14 : 23;
  const mask = document.createElement("canvas");
  const title = $("h1");
  const fontSize = parseFloat(getComputedStyle(title).fontSize);
  const center = intro.offsetTop + title.offsetTop + title.offsetHeight / 2 - 10;
  const interval = Math.max(2, Math.round(fontSize / 36));
  // 전체 뷰포트 대신 글자 주변만 읽되 기존 입자 격자의 원점을 보존합니다.
  const left = Math.max(0, Math.floor(((w-title.offsetWidth)/2 - interval)/interval)*interval);
  const top = Math.max(0, Math.floor((center-fontSize)/interval)*interval);
  mask.width = w - 2*left;
  mask.height = Math.min(h-top, Math.ceil(center+fontSize-top));
  const ink = mask.getContext("2d", {willReadFrequently: true});
  tiles = [];
  for (let y = 0; y < H; y += step)
    for (let x = 0; x < w; x += step) {
      const dx = x / w - (small ? 0.46 : 0.58),
        dy = y / H - (small ? 0.64 : 0.5);
      tiles.push([x, y, Math.hypot(dx, dy) * 0.91 + rnd() * 0.085]);
    }
  ink.font = "720 " + fontSize + "px G";
  ink.textAlign = "center";
  const metrics = ink.measureText("ShinDI");
  const baseline =
    center +
    (metrics.fontBoundingBoxAscent === undefined
      ? metrics.actualBoundingBoxAscent
      : metrics.fontBoundingBoxAscent - metrics.fontBoundingBoxDescent) /
      2;
  ink.fillText("ShinDI", w / 2 - left, baseline - top);
  const di = title.querySelector(".di");
  const split = w / 2 - title.offsetWidth / 2 + di.offsetLeft;
  const inkColor = getComputedStyle(title).color;
  const blue = getComputedStyle(di).color;
  const pixels = ink.getImageData(0, 0, mask.width, mask.height).data;
  glyph = [];
  for (let y = 0; y < mask.height; y += interval)
    for (let x = 0; x < mask.width; x += interval)
      if (pixels[(mask.width * y + x) * 4 + 3] > 100)
        glyph.push([x + left, y + top, x + left < split ? inkColor : blue]);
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
  const config = {pts, w, small, releaseAt};
  localScene.configure(config);
  currentLayer = null;
  painter?.postMessage(config);
  dirty = true;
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
  queue();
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
let lastEnter;
function particleInput(section, box, bursts, t) {
  while (bursts.length && t - bursts[0].start > 1250) bursts.shift();
  const mouse = pointer?.section === section
    ? {x:pointer.x-box.left, y:pointer.y-box.top} : null;
  return {t, height:box.height, pointer:mouse, bursts};
}
function finale(t, box) {
  const k = reduced.matches ? 1 : smooth(innerHeight * .86, 0, box.top);
  if (lastEnter !== k) footer.style.setProperty("--enter",lastEnter=k);
  const tint = footer.querySelector(".routes a:last-child:is(:hover,:focus-visible)") ? "#ff9356" : "#3f8fff";
  paintParticles({...particleInput(footer, box, contactBursts, t), contact:true,
    k, tint, bottom:innerHeight - box.top + 8});
}
const room = desk.querySelector(".room");
const monitor = room.querySelector(".monitor");
const webBackground = getComputedStyle($("#Web")).backgroundColor;
// 작업실이 보이기 전에 이미지와 합성 레이어를 준비합니다.
const prepareRoom = new IntersectionObserver(([entry]) => {
  room.classList.toggle("nearby", entry.isIntersecting);
  if (!entry.isIntersecting) return;
  room.querySelectorAll("img").forEach(img => img.decode().catch(() => {}));
  if (!reduced.matches && !navigator.connection?.saveData && monitor.preload === "none")
    monitor.preload = "auto";
}, {rootMargin:"100% 0px"});
prepareRoom.observe(cross);
function syncMonitor() {
  if (document.hidden || $("#screen").open || !room.classList.contains("playing")) {
    monitor.pause();
    return;
  }
  monitor.play().catch(() => {
    // 자동 재생이 제한되면 다음 사용자 입력에서 다시 시도합니다.
    if (monitor.error || !room.classList.contains("playing")) return;
    document.addEventListener("pointerdown", syncMonitor, { once: true });
  });
}
if (!reduced.matches) {
  document.addEventListener("visibilitychange", syncMonitor);
  window.addEventListener("pageshow", syncMonitor);
  $("#screen").addEventListener("toggle", syncMonitor);
}
const deskLines = desk.querySelectorAll(".topline,.bottomline");
let gameProgress;
function transition(t, p, visibleHeight) {
  const ctx = layers[1];
  if (gameProgress === p && p >= .66 && p <= .82) return;
  localScene.wave(ctx, H, t, p, true, null, visibleHeight);
  const phase = smooth(0.01, 0.9, p);
  if (phase < 1) {
    ctx.globalCompositeOperation = "destination-over";
    ctx.fillStyle = webBackground;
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
  if (document.getElementById("screen").open) {
    pausePainter();
    frameId = 0;
    return;
  }
  // 고주사율에서도 프레임이 밀리지 않도록 캔버스 갱신 간격을 확보합니다.
  if (t - lastDraw < 9) {
    frameId = requestAnimationFrame(draw);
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
  if (gameVisible !== room.classList.contains("playing")) {
    room.classList.toggle("playing", gameVisible);
    syncMonitor();
  }
  const gameMoving = gameVisible && (p < .66 || p > .82);
  const active = (!painter && (end.top < vh || inIntro)) || opening !== null || chapterVisible || gameMoving;
  if (!inIntro && end.top >= vh) pausePainter();
  if (end.top < vh) finale(t, end);
  if (inIntro) {
    if (u < .76 || homeBursts.length || !skyCleared) {
      paintParticles({...particleInput(home, home.getBoundingClientRect(), homeBursts, t), u, opening});
      skyCleared = u >= .76 && !homeBursts.length;
    }
    const reveal = opening === null ? 1 : smooth(0, 990, opening - releaseAt);
    intro.style.opacity =
      Math.max(reveal, smooth(0.01, 0.27, u)) * (1 - smooth(0.12, 0.64, u));
  }
  if (gameVisible) transition(t, p, Math.min(H, vh - box.top));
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
    localScene.wave(layers[0], h, 0, 0, false);
    finale(0, footer.getBoundingClientRect());
    return;
  }
  queue();
}
for (const section of [home, footer]) {
  section.onpointermove = (e) => {
    pointer = { section, x: e.clientX, y: e.clientY };
    queue();
  };
  section.onpointerleave = section.onpointercancel = () => {
    pointer = null;
    queue();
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
