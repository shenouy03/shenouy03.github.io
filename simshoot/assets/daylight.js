(() => {
  'use strict';

  const cover = document.getElementById('studio-cover');
  const board = cover.querySelector('.world-artboard');
  let art;
  const modal = document.getElementById('studio-modal');
  const toggle = document.getElementById('scene-motion');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const touch = new Float32Array([0, 0, -10]);
  let seconds = 0, last = 0, frame = 0;
  let paused = false, mounting = false, mounted = false;
  let scenery, lakePixels, paintWater, water, air, ctx;

  function surface(className) {
    const canvas = document.createElement('canvas');
    canvas.className = className;
    canvas.hidden = true;
    canvas.setAttribute('aria-hidden', 'true');
    return canvas;
  }

  // A decoded, same-document image is safe for both WebGL and Canvas 2D
  // even in a sandbox. No image fetch is needed when landing on the paper.
  async function loadField() {
    const script = document.createElement('script');
    script.src = 'assets/coast-field.js?v=coast6';
    await new Promise((resolve, reject) => {
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
    const bundle = window.simShootCoastField;
    delete window.simShootCoastField;
    script.remove();
    await Promise.all(['field','lake','canopy'].map(async key => {
      const image = new Image();
      image.src = bundle[key];
      await image.decode();
      bundle[key] = image;
    }));
    return bundle;
  }

  function pixels(image, width, height) {
    const sample = document.createElement('canvas');
    sample.width = width;
    sample.height = height;
    const sampler = sample.getContext('2d');
    sampler.drawImage(image, 0, 0, width, height);
    return sampler.getImageData(0, 0, width, height).data;
  }

  // Small local reflection buffer for browsers without WebGL. Both the
  // sampling and the resulting opacity stay inside the lake's shoreline.
  function canvasLake() {
    const [left,top,w,h] = scenery.bounds;
    const tile = document.createElement('canvas');
    tile.width = w;
    tile.height = h;
    const local = tile.getContext('2d');
    const frame = new ImageData(w,h);
    const src = lakePixels, dst = frame.data;
    const stride = 4*w;
    return (light,t) => {
      const age = t-touch[2];
      for (let y=0; y<h; y++) {
        const v = y+top-875;
        const q = v*(2.45-.002*v);
        for (let x=0; x<w; x++) {
          const i = 4*(y*w+x);
          if (!src[i+3]) continue;
          const u = x+left-1280;
          const a = Math.sin(.038*u+.102*q-t*1.67);
          const b = Math.sin(-.069*u+.217*q+t*2.36+.74*a);
          let slope = .44*a+.42*b+.23*Math.sin(.091*u+.415*q-3.43*t+.9*b);
          if (age<3.1) {
            const d = Math.hypot(x+left-touch[0],2.45*(y+top-touch[1]))-32*age;
            if (Math.abs(d)<14) slope += Math.sin(.8*d+age)*(1-Math.abs(d)/14)*(1-age/3.1);
          }
          const alpha = src[i+3]/255;
          const sx = x+alpha*(1.5*a-1.9*b);
          const sy = Math.max(0,Math.min(h-1.01,y+alpha*2.7*slope));
          const j = 4*(Math.floor(sy)*w+Math.floor(sx));
          const dx = sx-Math.floor(sx), dy = sy-Math.floor(sy);
          for (let k=0; k<3; k++) {
            const s = j+k;
            const row1 = src[s]+dx*(src[s+4]-src[s]);
            const row2 = src[s+stride]+dx*(src[s+stride+4]-src[s+stride]);
            dst[i+k] = row1+dy*(row2-row1)-slope*19;
          }
          dst[i+3] = src[i+3];
        }
      }
      local.putImageData(frame,0,0);
      light.drawImage(tile,left,top);
    };
  }

  // Keep ripples, glints and moving subjects available on WebGL-disabled
  // webviews. Use the same wet-pixel mask to clip every mark at the shore.
  function canvasLight(canvas) {
    const light = canvas.getContext('2d');
    const pond = canvasLake();
    const fieldPixels = pixels(scenery.field,1024,576);
    const cutout = document.createElement('canvas');
    cutout.width = 1024;
    cutout.height = 576;
    const mask = new ImageData(1024, 576);
    const foam = [];
    for (let i=0; i<mask.data.length; i+=4) {
      mask.data[i+3] = fieldPixels[i];
      if (fieldPixels[i+1] > 57 && fieldPixels[i] > 160 && i/4 % 11 === 0)
        foam.push([i/2 % 2048, 2*Math.floor(i/4096), fieldPixels[i+1]/255]);
    }
    cutout.getContext('2d').putImageData(mask,0,0);
    const mark = (x,y,len,a) => {
      light.globalAlpha = Math.min(1, a);
      light.fillRect(x,y,len,1.2);
    };
    return t => {
      light.setTransform(canvas.width/2048,0,0,canvas.height/1152,0,0);
      light.clearRect(0,0,2048,1152);
      light.globalCompositeOperation='source-over';
      light.fillStyle='#fffcdf';
      for (let i=1; i<=1900; i++) {
        const peak = Math.sin(t*(2.4+i%7*.21) + i*3.91);
        if (peak<.4) continue;
        const x = (i*2129.41)%2048, y = (i*i*35.62)%1152;
        mark(x+5*Math.sin(i+t*.6),y+Math.cos(t*1.4+i),2+5*peak, .35*peak**5);
      }
      light.fillStyle='#f1ffff';
      for (const [x,y,coast] of foam) {
        const surge = .65+.19*Math.sin(t*1.41+x*.027+y*.042);
        const a = 1-Math.abs(surge-coast)*6;
        if (a>0) mark(x+2*Math.sin(t*2+y),y,5,a*.5);
      }
      light.globalCompositeOperation='destination-in';
      light.globalAlpha=1;
      light.drawImage(cutout,0,0,2048,1152);
      light.globalCompositeOperation='source-over';
      pond(light,t);
    };
  }

  function useCanvas() {
    const replacement = surface('living-print');
    water.replaceWith(replacement);
    water = replacement;
    paintWater = canvasLight(water);
    water.dataset.renderer = 'canvas';
    sync();
  }

  async function mount() {
    mounting = true;
    art = board.querySelector('.world-art-img');
    air = surface('coast-air');
    ctx = air.getContext('2d');
    water = surface('living-print');
    art.closest('picture').after(water, air);
    try {
      scenery = await loadField();
      lakePixels = pixels(scenery.lake,scenery.bounds[2],scenery.bounds[3]);
      paintWater = window.createCoastLight?.(water, scenery);
    } catch (error) {
      console.warn('Coast lighting unavailable', error);
    }
    if (paintWater) {
      water.dataset.renderer = 'webgl2';
      water.addEventListener('webglcontextlost', useCanvas, {once:true});
    } else if (lakePixels) {
      useCanvas();
    }
    if (lakePixels) {
      const [left,top,w,h] = scenery.bounds;
      const ripple = event => {
        if (paused || !active() || event.target.closest('button')) return;
        const down = event.type === 'pointerdown';
        if (!down && (seconds-touch[2]<1.85 || event.pointerType==='touch')) return;
        const rect = art.getBoundingClientRect();
        const x = (event.clientX-rect.left)*2048/rect.width;
        const y = (event.clientY-rect.top)*1152/rect.height;
        if (x<left || x>=left+w || y<top || y>=top+h) return;
        const i = Math.floor(y-top)*w+Math.floor(x-left);
        if (lakePixels[4*i+3]<220) return;
        if (!down && Math.hypot(x-touch[0],y-touch[1])<62) return;
        touch.set([x,y,seconds]);
      };
      board.parentElement.addEventListener('pointerdown', ripple, {passive:true});
      board.parentElement.addEventListener('pointermove', ripple, {passive:true});
    }
    mounted = true;
    mounting = false;
    sync();
  }

  const active = () => !cover.classList.contains('is-hidden') && !modal.open &&
    !document.hidden && !reduced.matches && !navigator.connection?.saveData &&
    board.classList.contains('is-art-ready');

  function render() {
    if (paintWater) {
      paintWater(seconds,touch);
      water.hidden = false;
    }
    ctx.setTransform(air.width/2048,0,0,air.height/1152,0,0);
    ctx.clearRect(0,0,2048,1152);
    if (scenery) window.paintBreeze?.(ctx,seconds,scenery);
    window.paintCoastAir(ctx, seconds);
    air.hidden = false;
    toggle.hidden = false;
  }

  function draw(now) {
    frame = 0;
    const interval = 1000 / (air.width < 1300 ? 24 : 30);
    if (!last || now - last >= interval - 1) {
      if (last && !paused) seconds += Math.min(.12, (now-last)/1000);
      last = now;
      render();
    }
    if (!paused) frame = requestAnimationFrame(draw);
  }

  function sync() {
    if (!active()) {
      cancelAnimationFrame(frame);
      last = frame = 0;
      if (water) water.hidden = air.hidden = true;
      toggle.hidden = true;
      return;
    }
    if (!mounted) {
      if (!mounting) mount();
      return;
    }
    const width = Math.min(2560, Math.ceil(art.clientWidth * devicePixelRatio));
    for (const canvas of [water, air]) {
      const size = canvas.dataset.renderer === 'canvas' ? Math.min(width,1536) : width;
      if (canvas.width !== size) {
        canvas.width = size;
        canvas.height = Math.round(size*9/16);
      }
    }
    if (!frame) frame = requestAnimationFrame(draw);
  }

  toggle.addEventListener('click', () => {
    paused = !paused;
    cancelAnimationFrame(frame);
    frame = last = 0;
    cover.classList.toggle('scenery-paused', paused);
    toggle.title = paused ? 'Resume scenery' : 'Pause scenery';
    toggle.setAttribute('aria-label', toggle.title);
    if (!paused) sync();
  });
  const watch = new MutationObserver(sync);
  for (const el of [cover,board,modal]) watch.observe(el, {attributes:true, attributeFilter:['class','open']});
  new ResizeObserver(sync).observe(board);
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',sync);
  navigator.connection?.addEventListener?.('change',sync);
  window.addEventListener('pageshow',sync);
  sync();
})();
