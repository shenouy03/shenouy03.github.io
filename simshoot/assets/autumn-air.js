// A few small moving subjects in the space between the canopies, ground and sea.
// All anchors use the 2048 x 1152 coordinates of the extended panorama.
(() => {
  'use strict';

  const { sin, cos, PI } = Math;
  const clamp = x => Math.max(0, Math.min(1, x));
  const ease = x => clamp(x) ** 2 * (3 - 2 * clamp(x));

  function shape(ctx, fill, points) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    for (const [x, y] of points) ctx.lineTo(x, y);
    ctx.closePath();
    ctx.fill();
  }

  // Start, landing point, flight duration, rest interval, phase and size.
  const leaves = [
    [1134, 396, 1182, 536, 5.3, 6.8, 1.1, 4.6],
    [1086, 426, 1114, 520, 4.6, 9.1, 8.4, 3.9],
    [1322, 354, 1332, 480, 5.8, 9.4, 5.7, 4.3],
    [969, 424, 990, 509, 4.3, 11.2, 1.8, 3.7],
    [326, 592, 363, 780, 6.7, 8.1, 4.7, 4.8],
    [414, 717, 467, 835, 5.8, 10.6, 10.2, 4.9]
  ];
  function leaf(ctx, seconds, [x0, y0, x1, y1, flight, rest, phase, size]) {
    const t = (seconds + phase) % (flight + rest);
    if (t > flight + .95) return;
    const u = Math.min(t / flight, 1);
    // Short initial acceleration, terminal speed with lateral flutter, then settle.
    const travel = u - .048 * (1 - u) * (1 - Math.exp(-u * 18));
    const swing = u * PI * (4.7 + .45 * sin(phase));
    const gust = sin(swing + .45*sin(1.8*swing)) * sin(PI*u);
    const x = x0 + (x1-x0)*u + 13.5*gust;
    const y = y0 + (y1-y0)*travel + 3.2*sin(2*swing)*sin(PI*u);
    const height = (1-travel) * (y1-y0);
    const fade = ease(t/.48) * (1-ease((t-flight-.26)/.69));
    ctx.save();
    if (height < 36) {
      ctx.globalAlpha = fade * .23 * (1-height/36);
      ctx.fillStyle = '#321e0a';
      ctx.beginPath();
      ctx.ellipse(x+height*.32, y+height, size*.91, 1.3, 0, 0, 2*PI);
      ctx.fill();
    }
    ctx.translate(x, y);
    ctx.rotate(.55 + .58*gust + .9*cos(swing+phase));
    const tilt = sin(.83*swing+phase) * 1.36;
    ctx.scale(size, size * (.24 + .76*ease(height/19)));
    const project = (a, b) => [a, b*cos(tilt) - Math.abs(b)*.23*sin(tilt) + .06*a*a];
    ctx.globalAlpha = fade * .96;
    for (const side of [-1,1]) {
      const light = cos(tilt + .54*side);
      const tint = light > .74 ? '#ffcb58' : light > .28 ? '#ea8b25' : '#a85419';
      const half = [[-1,0],[-.54,.36],[-.23,.41],[-.19,.65],[.34,.48],
                    [.55,.48],[.51,.34],[1,0]].map(([a,b])=>project(a,b*side));
      shape(ctx, tint, half);
    }
    ctx.restore();
  }

  // A short pass out to sea, with intermittent wingbeats. Local x follows
  // the flight path. Wing elevations are projected onto the oblique view.
  function gull(ctx, seconds, following) {
    const t = (seconds + 7.55 - following*1.32) % 28;
    if (t > 15.5) return;
    const u = t / 15.5;
    const x = 2080 - 890*u + 79*sin(u*PI) + following*13;
    const y = 881 - 1030*u + 43*sin(2*PI*u) - following*58;
    const heading = Math.atan2(-1030+270*cos(2*PI*u), -890+248*cos(PI*u));
    const size = (1.12 - .52*u)*(following ? .78 : 1);
    const flight = Math.pow(Math.max(0, sin(t*1.67+following)), 2);
    const phase = t*(following ? 14.9 : 13.6);
    const bank = .28*sin(3*PI*u+following*.49);
    const nod = .12*Math.sin(t*2.28) + flight*1.05*sin(phase);
    const headingX = cos(heading), headingY = sin(heading);
    const project = (f, s, z) => [
      (f*headingX - s*headingY)*size,
      (f*headingY + s*headingX*.59 - z*.86)*size
    ];
    ctx.save();
    ctx.translate(x, y + nod);
    ctx.globalAlpha = .94;
    for (const side of [-1,1]) {
      const arm = .23 + bank*side + flight*.55*cos(phase);
      const tip = -.19 + bank*side + flight*.82*cos(phase-.87);
      const wing = (f, span) => {
        const inner = Math.min(8,span), outer = Math.max(0,span-8);
        return project(f, side*(inner*cos(arm)+outer*cos(tip)), inner*sin(arm)+outer*sin(tip));
      };
      shape(ctx, arm > .28 ? '#ffffed' : '#d5e0e0',
        [wing(2.4,0),wing(3.8,6),wing(3.4,9),wing(-1.9,16),wing(-3.3,14),
         wing(-1.5,8),wing(-3.3,4),wing(-2.5,0)]);
      shape(ctx, '#465964', [wing(.4,13),wing(-3.8,18),wing(-3.3,14),wing(-2.5,12)]);
    }
    shape(ctx, '#cbd6d8', [project(-3,0,0),project(-7,2,.5),project(-7,-2,.5)]);
    ctx.rotate(heading);
    ctx.fillStyle = '#fffdf0';
    ctx.beginPath();
    ctx.ellipse(0, 0, 5.6*size, 1.72*size, 0, 0, 2*PI);
    ctx.fill();
    shape(ctx, '#dc9433',[[4.8*size,-.66],[7*size,.12],[4.8*size,.54]]);
    ctx.restore();
  }

  window.paintCoastAir = (ctx, seconds) => {
    for (const path of leaves) leaf(ctx, seconds, path);
    gull(ctx, seconds, 0);
    gull(ctx, seconds, 1);
  };
})();
