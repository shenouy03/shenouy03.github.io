// The tree tips and grass use the same travelling gust as the lake shader.
// All coordinates refer to the 2048 × 1152 panorama, including its bleed.
(() => {
  'use strict';
  const {sin, cos, abs} = Math;
  const gust = t => .5 + .5*sin(1.57*t + .85*sin(.81*t));

  function branches(ctx, time, {canopy,branches}) {
    for (let i=0; i<branches.length; i++) {
      const [x,y,w,h,side,u,v] = branches[i];
      const phase = i*2.4;
      const t = time - x*.0072 - y*.0022 - .12*cos(phase);
      const wind = gust(t);
      // Each spray turns around its attachment to the parent branch. The
      // short, faster term accounts for the leaves settling after a gust.
      const bend = .106*(wind-.36) + .026*sin(2.47*t+phase)
                 + (.007+.009*wind)*sin(4.93*t+.8*phase);
      const pivotX = side*w*.43, pivotY = h*.88;
      ctx.save();
      ctx.translate(x+pivotX,y+pivotY);
      ctx.rotate(bend);
      ctx.drawImage(canopy,u,v,w*2,h*2,-w*.5-pivotX,-h*.5-pivotY,w,h);
      ctx.restore();
    }
  }

  // Root, height, spread, natural lean and local palette. Reeds are tall and
  // pliant, while the exposed cliff has shorter, stiffer tufts.
  const roots = [
    [1105,864,53,43, .06,0], [1143,873,45,51, .15,0], [1089,897,43,40, .11,0],
    [1131,939,50,39, .17,0], [1150,975,22,23, .10,0], [1189,843,20,32, .16,1],
    [1264,826,18,28, .12,1], [1364,785,55,52,-.10,0], [1363,748,37,39, .09,0],
    [1447,781,36,49,-.18,1], [1450,833,53,41,-.14,0], [1451,918,37,29,-.06,0],
    [1428,993,49,49,-.18,0], [1420,496,27,35, .09,2], [1583,462,23,32,-.15,2],
    [1527,540,22,25, .11,1], [1513,821,25,32,-.09,2], [1553,836,24,30, .14,1],
    [880,696,36,44, .03,1], [963,780,30,37,-.14,2]
  ];
  const colors = [
    ['#1c2811','#394417','#6c7421','#a69c43','#dacc77'],
    ['#30330f','#565321','#767438','#a39553','#cabb73'],
    ['#564322','#766234','#968041','#b29b5b','#dbc283']
  ];

  // Stable spacing and rest angles, independent of frame rate and pausing.
  let seed = 71;
  function random() {
    seed = (Math.imul(seed,1664525)+1013904223) >>> 0;
    return seed/4294967296;
  }
  const grasses = roots.map(([x,y,h,w,lean,palette]) => {
    const blades = [];
    const tilt = lean+.25*(random()-.5);
    const height = h*(.84+.23*random());
    for (let i=0;i<w*.79;i++) {
      const fan = 2*random()-1;
      const light = Math.floor(random()**1.4*5);
      blades.push({
        x: x+fan*w*.18, y: y-height*.17*random(),
        length: height*(.54+.51*random()-.12*abs(fan)),
        foot: fan*.14 + tilt*.54,
        curve: fan*(.36+w/h*.57) + tilt + (random()-.5)*.55,
        width: (.4+.53*random())*(.5+.01*h),
        phase: random()*6.28, light
      });
    }
    blades.sort((a,b)=>a.light-b.light);
    const shades = [];
    function shade(ctx,level) {
      if (!shades[level]) {
        const color = colors[palette][level];
        const tint = ctx.createLinearGradient(x,y,x,y-height);
        tint.addColorStop(0,color+'24');
        tint.addColorStop(.22,color+'9c');
        tint.addColorStop(.58,color);
        tint.addColorStop(1,color);
        shades[level] = tint;
      }
      return shades[level];
    }
    return {delay:x*.0072+y*.0022,blades,shade};
  });

  function grass(ctx, time) {
    // Four segments of constant length. Bending accumulates up the blade,
    // so its foot stays planted and the tip drops as it leans into the wind.
    const xs = new Float32Array(5), ys = new Float32Array(5);
    for (const {delay,blades,shade} of grasses) {
      const t = time-delay;
      const wind = gust(t);
      const force = .35*(wind-.32) + .063*sin(t*2.95+delay*8);
      let last = -1;
      for (const blade of blades) {
        if (last!==blade.light) {
          if (last!==-1) ctx.fill();
          last = blade.light;
          ctx.beginPath();
          ctx.fillStyle = shade(ctx,last);
          ctx.globalAlpha = last===4 ? .52+.19*wind : .78;
        }
        const flex = force + .046*sin(4.4*t+blade.phase)
                   + wind*.044*sin(6.2*t+blade.phase*2);
        xs[0]=blade.x;
        ys[0]=blade.y;
        for(let j=1;j<=4;j++) {
          const u = (j-.5)*.25;
          const angle = blade.foot + u*blade.curve + flex*u*(2-u);
          xs[j]=xs[j-1]+.25*blade.length*sin(angle);
          ys[j]=ys[j-1]-.25*blade.length*cos(angle);
        }
        const r = blade.width;
        ctx.moveTo(xs[0]-r,ys[0]);
        ctx.quadraticCurveTo(xs[1]-r,ys[1],xs[2]-.6*r,ys[2]);
        ctx.quadraticCurveTo(xs[3]-.37*r,ys[3],xs[4],ys[4]);
        ctx.quadraticCurveTo(xs[3]+.37*r,ys[3],xs[2]+.6*r,ys[2]);
        ctx.quadraticCurveTo(xs[1]+r,ys[1],xs[0]+r,ys[0]);
        ctx.closePath();
      }
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  window.paintBreeze = (ctx, time, scenery) => {
    branches(ctx, time, scenery);
    grass(ctx, time);
  };
})();
