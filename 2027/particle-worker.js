importScripts("particles.js", "particle-scene.js");

let scene, ctx, state, next, last = -Infinity;
const offset = performance.timeOrigin;

// 메인 스레드의 프레임 응답을 기다리지 않고 가장 최근 입력을 사용합니다.
function render() {
  const t = performance.now() + (offset - state.origin);
  if (t - last >= 10) {
    last = t;
    const opening = state.openingStart === null ? null : t - state.openingStart;
    scene.paint(ctx, {...state, t, opening: opening >= state.duration ? null : opening});
  }
  next = requestAnimationFrame(render);
}
self.onmessage = ({data}) => {
  if (data.surface) {
    ctx = data.overlay.getContext("2d");
    const batch = createParticleBatch(data.surface);
    if (!batch || !ctx || !self.requestAnimationFrame) throw Error("캔버스를 초기화하지 못했습니다.");
    data.surface.addEventListener("webglcontextlost", () => postMessage("lost"));
    scene = createParticleScene(batch);
  } else if (data.pts || data.stop) {
    if (next) cancelAnimationFrame(next);
    next = null;
    if (data.pts) scene.configure(data);
  } else {
    const {widthPx, heightPx, width} = data;
    if (ctx.canvas.width !== widthPx || ctx.canvas.height !== heightPx) {
      ctx.canvas.width = widthPx;
      ctx.canvas.height = heightPx;
      const scale = widthPx / width;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
    }
    state = data;
    if (!next) next = requestAnimationFrame(render);
  }
};
