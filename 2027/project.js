const $ = (s) => document.querySelector(s);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const drawIcons = (root = document) => lucide.createIcons({root});
$(".mark").innerHTML = Array.from(
  { length: 6 },
  (_, i) => '<i style="transform:rotate(' + i * 30 + 'deg)"></i>',
).join("");

const clamp = (v) => Math.min(1, Math.max(0, v));
const tau = 2 * Math.PI;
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
const page = $(".project-page");
const detail = $("#detail");
const video = $("video");
const apps = page.dataset.type === "Apps";
drawIcons();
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
  page.style.setProperty("--phone-shadow", "url("+tile.toDataURL()+")");
}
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
  if (!direction && page.dataset.type === "Apps") {
    // 전체 화면 마스크 대신 선택한 카드와 상세 내용을 독립적으로 펼칩니다.
    const dx = start.left + start.width/2 - rect.left - rect.width/2;
    const dy = start.top + start.height/2 - rect.top - rect.height/2;
    const scale = Math.min(1, start.height / rect.height);
    enter(page, {opacity:0}, 240);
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
    page.animate({clipPath: opening[page.dataset.type]}, {duration: 610, easing: "cubic-bezier(.6,0,.12,1)"});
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
// 이전·다음은 기록을 교체해 닫기 한 번으로 목록에 돌아갑니다.
let entry = history.state?.entry;
try {
  const pending = JSON.parse(sessionStorage.getItem("portfolio-entry"));
  sessionStorage.removeItem("portfolio-entry");
  if (pending?.path === location.pathname && Date.now()-pending.time < 30000) {
    entry = pending;
    history.replaceState({entry},"");
  }
} catch {}
function follow(e) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  const link = e.currentTarget;
  try {
    sessionStorage.setItem("portfolio-entry",JSON.stringify({
      path:link.pathname, time:Date.now(), from:entry?.from,
      direction:link.id === "more" ? 1 : -1
    }));
  } catch {}
  location.replace(link.href);
}
$("#previous").onclick = $("#more").onclick = follow;
$("#close").onclick = e => {
  if (entry?.from && history.length > 1 && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
    e.preventDefault();
    history.back();
  }
};
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !document.fullscreenElement) $("#close").click();
});
const start = entry?.box || {left:0,top:0,width:innerWidth,height:innerHeight};
const transition = expand(entry?.direction || 0, start);
if (apps) appDust($(".exhibit"));
if (video) playDetail(video, new AbortController().signal, transition);
