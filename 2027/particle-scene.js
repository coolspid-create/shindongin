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
function createParticleScene(batch) {
  const tau = 2 * Math.PI;
  let w, small, pts, stars, releaseAt;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  function smooth(a, b, t) {
    let u = clamp((t - a) / (b - a));
    return u * u * (3 - 2 * u);
  }
  const ring = Array.from({length: 120}, (_, i) => {
    const a = tau*i/120;
    return {x: Math.cos(a), y: Math.sin(a), sin3: Math.sin(3*a), cos3: Math.cos(3*a), a};
  });
  function finale(ctx, frame) {
    const {t, height, k, tint, pointer, bottom, bursts} = frame;
    const phase = t * .00027 * 1.2;
    const mobile = w <= 600 && height > w;
    const batched = batch?.begin(ctx, w, height);
    ctx.clearRect(0, 0, w, height);
    if (!k && !bursts.length) return;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.translate(w/2,height/2);
    const rx = w*(mobile?.57:.46), ry = height*.39;
    for (const p of ring) p.base = 1 + .046*Math.cos(5*p.a-phase*3);
    for (let j=0; j<32; j++) {
      const offset = j/31, angle = phase*2+offset*3;
      const sin = .096*Math.sin(angle), cos = .096*Math.cos(angle);
      const stroke = j<6 ? "#bf77ff" : tint;
      const alpha = (.11+.14*Math.sin(offset*Math.PI))*k;
      if (!batched) ctx.beginPath();
      for (const p of ring) {
        const r = (p.base+p.sin3*cos+p.cos3*sin+.17*(offset-.5))*k;
        if (batched) {
          p.px = w/2 + p.x*rx*r;
          p.py = height/2 + p.y*ry*r;
        } else ctx.lineTo(p.x*rx*r, p.y*ry*r);
      }
      if (batched) {
        batch.orbit(ring, stroke, alpha);
        continue;
      }
      ctx.closePath();
      ctx.strokeStyle = stroke;
      ctx.globalAlpha = alpha;
      ctx.stroke();
    }
    if (batched) batch.flush(true);
    ctx.restore();
    const hover = !!pointer;
    let color;
    for (const star of stars) {
      const {a,b,e} = star;
      const angle = a*tau + phase*(.3+.09*b);
      const r = star.base + .095*Math.sin(angle*3+phase+b*1.7);
      const scale = k + (1-k)*(.1 + b*.6);
      let y = height/2 + Math.sin(angle)*r*height*.48*scale + (1-k)*(e-.5)*height;
      if (!hover && (y < -8 || y > bottom)) continue;
      let x = w/2 + Math.cos(angle)*r*w*(mobile?.64:.54)*scale + (1-k)*(b-.5)*w;
      if (hover) {
        const dx=x-pointer.x, dy=y-pointer.y;
        const dist2 = dx*dx+dy*dy;
        if (dist2 < 16900) {
          const push=2*(1-Math.sqrt(dist2)/130)**2;
          x+=dx*push;
          y+=dy*push;
        }
      }
      if (x < -8 || x > w+8 || y < -8 || y > bottom) continue;
      const light = .5+.5*Math.sin(a*113+phase*9);
      const alpha = (.32+.68*light)*smooth(.48,.84,r)*k;
      const size = star.radius*(mobile?.74:1);
      if (batched && !star.bright) {
        batch.push(x, y, size < 1 ? size*.886 : size, star.color, alpha, size < 1);
        continue;
      }
      if (color !== star.color) ctx.fillStyle = color = star.color;
      ctx.globalAlpha = alpha;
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
    if (batched) batch.flush();
    drawBursts(ctx, t, bursts);
  }
  function drawBursts(ctx, t, bursts, home = false) {
    while (bursts.length && t-bursts[0].start>1250) bursts.shift();
    for (const {x,y,start} of bursts) {
      const age=clamp((t-start)/1250);
      for (let i=0; i<105; i++) {
        const [a,b,c,d] = pts[i];
        const angle=tau*a+age*.38;
        const r=(20+b*210)*(1-(1-age)**4);
        ctx.fillStyle = home
          ? (c>.66 ? "#121725" : c>.3 ? "#144bff" : "#72acff")
          : (c>.66 ? "#ffbd88" : c>.3 ? "#62b6ff" : "#fff");
        ctx.globalAlpha=(1-age)**2;
        sparkle(ctx,x+Math.cos(angle)*r,y+Math.sin(angle)*r+age*age*40,1+d**3*7);
      }
    }
    ctx.globalAlpha=1;
  }
  function wave(ctx, height, t, p, portal, opening = null, visibleHeight = height, pointer = null) {
    ctx.clearRect(0, 0, w, height);
    const phase = t * 0.00038;
    const sky = !portal;
    const batched = sky && batch?.begin(ctx, w, height);
    const hovering = pointer && p < .19;
    const mouseX = pointer?.x, mouseY = pointer?.y;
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
      if (x < -16 || x > w+16 || y < top || y > visibleHeight+16) continue;
      const tint = useLetterColor || flash > 0.02 ? color :
        portal && p > 0.5 && e > 0.5 ? "#ffa644" : shade;
      if (batched && flash <= .02) {
        batch.push(x, y, radius, tint, opacity);
        continue;
      }
      ctx.fillStyle = tint;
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
    if (batched) batch.flush();
    ctx.globalAlpha = 1;
  }

  function configure(config) {
    ({w, small, pts, releaseAt} = config);
    batch?.resize(pts.length);
    stars = pts.map(([a,b,c,d,e,f]) => ({
      a,b,e, base: .84+(c+d+e-1.5)*(.08+.24*f**4),
      radius: .6+1.45*d**5, bright: d>.989,
      color: e>.94 ? "#ffb673" : c>.61 ? "#b2e4ff" : "#477fff",
    })).sort((x,y) => x.color.localeCompare(y.color));
  }
  function paint(ctx, frame) {
    if (frame.contact) return finale(ctx, frame);
    const {height, t, u, opening, pointer, bursts} = frame;
    wave(ctx, height, t, u, false, opening, height, pointer);
    drawBursts(ctx, t, bursts, true);
  }
  return {configure, paint, wave};
}
