// 첫 화면과 Contact는 동시에 보이지 않으므로 입자 전용 버퍼 하나를 공유합니다.
function createParticleBatch(surface) {
  const canvas = surface || document.createElement("canvas");
  if (!surface) canvas.setAttribute("aria-hidden", "true");
  const gl = canvas.getContext("webgl2", {
    alpha: true, antialias: false, depth: false, stencil: false,
  });
  if (!gl) return null;
  const program = gl.createProgram();
  function attach(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  attach(gl.VERTEX_SHADER, `#version 300 es
    layout(location=0) in vec4 point;
    layout(location=1) in vec4 tint;
    uniform vec3 screen;
    out vec4 color;
    out vec2 shape;
    void main() {
      gl_Position = vec4(point.xy / screen.xy * vec2(2.,-2.) + vec2(-1.,1.), 0., 1.);
      float radius = point.w < 0. ? point.z : point.z * screen.z;
      gl_PointSize = ceil(radius * 2.) + 2.;
      shape = vec2(radius, point.w);
      color = tint;
    }`);
  attach(gl.FRAGMENT_SHADER, `#version 300 es
    precision highp float;
    in vec4 color;
    in vec2 shape;
    out vec4 pixel;
    void main() {
      if (shape.y < 0.) {
        pixel = vec4(color.rgb, color.a * clamp(.5 - abs(shape.x) - shape.y, 0., 1.));
        return;
      }
      vec2 p = abs(gl_PointCoord - .5) * (ceil(shape.x * 2.) + 2.);
      float d = shape.y > .5 ? max(p.x,p.y) : length(p);
      float coverage = clamp(shape.x + .5 - d, 0., 1.);
      pixel = vec4(color.rgb, color.a * coverage);
    }`);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  const screen = gl.getUniformLocation(program, "screen");
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  for (let i = 0; i < 2; i++) {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, i * 16);
  }
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const palette = new Map();
  let data, used = 0, scale;
  canvas.addEventListener("webglcontextlost", () => {
    if (!surface) canvas.remove();
  });
  return {
    resize(count) {
      data = new Float32Array(Math.max(count, 32 * 120 * 6) * 8);
      gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
    },
    begin(ctx, width, height) {
      if (gl.isContextLost()) return false;
      const base = ctx.canvas;
      if (!surface && canvas.previousElementSibling !== base) base.after(canvas);
      if (canvas.width !== base.width || canvas.height !== base.height) {
        canvas.width = base.width;
        canvas.height = base.height;
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
      scale = canvas.width / width;
      gl.uniform3f(screen, width, height, scale);
      gl.clear(gl.COLOR_BUFFER_BIT);
      used = 0;
      return true;
    },
    push(x, y, radius, color, alpha, square = false) {
      let rgb = palette.get(color);
      if (!rgb) {
        const channels = color.startsWith("#")
          ? color.slice(1).match(/../g).map(hex => parseInt(hex, 16))
          : color.match(/\d+/g).map(Number);
        rgb = channels.map(c => c / 255);
        palette.set(color, rgb);
      }
      data[used++] = x;
      data[used++] = y;
      data[used++] = radius;
      data[used++] = square ? 1 : 0;
      data[used++] = rgb[0];
      data[used++] = rgb[1];
      data[used++] = rgb[2];
      data[used++] = alpha;
    },
    // 선분의 양쪽에 한 픽셀 여유를 두고 경계의 불투명도를 보간합니다.
    orbit(points, color, alpha) {
      const half = scale * .5;
      const edge = half + .5;
      let prev = points.at(-1);
      for (const point of points) {
        const dx = point.px - prev.px, dy = point.py - prev.py;
        const size = edge / (scale * Math.hypot(dx, dy) || 1);
        const x = dy * size, y = -dx * size;
        this.push(prev.px+x, prev.py+y, edge, color, alpha, -half);
        this.push(prev.px-x, prev.py-y, -edge, color, alpha, -half);
        this.push(point.px+x, point.py+y, edge, color, alpha, -half);
        this.push(point.px+x, point.py+y, edge, color, alpha, -half);
        this.push(prev.px-x, prev.py-y, -edge, color, alpha, -half);
        this.push(point.px-x, point.py-y, -edge, color, alpha, -half);
        prev = point;
      }
    },
    flush(lines = false) {
      if (!used) return;
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, used);
      if (lines) gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE);
      gl.drawArrays(lines ? gl.TRIANGLES : gl.POINTS, 0, used / 8);
      if (lines) gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      used = 0;
    },
  };
}
