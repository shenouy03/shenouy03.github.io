'use strict';

/* ==========================================================================
   SimShoot Interactive Cover & Closed-Loop Studio Engine
   - Full-screen "Before-the-Shutter" interactive cover with SVG 3D camera frustums,
     orbital/zoom/aperture/lighting vectors, and animated callout leader lines
   - Instant hover Before/After wipe preview card + 8-scene filmstrip dock
   - Academic-Demo-Video (Act IV) Multi-Round Reshooting Studio Modal:
     7-LoRA Activation Strip + VLM Planner Typewriter + 39-Frame VDM Rollout +
     35mm Sprocket Coarse-to-Fine Selector + Finale Draggable Curtain Wipe
   - Seamless transition via "More · Full Paper & Page" to the full paper site
   ========================================================================== */

(function () {
  const ZONES = window.SIMSHOOT_STUDIO_ZONES || [];
  if (!ZONES.length) return;

  /* ---------- Official Figure-3 Vector Icons (1:1 from WorkflowIcons.tsx) ---------- */
  const SVG_PATHS = {
    planner: '<path d="M12.2 2.8C15.82 3.17 18.69 5.82 19.08 9.16L21.5 12.65L19.13 13.57V18.05H15.22V20.75H6.43V18.27C6.43 14.54 4.25 14.4 3.65 11.56M6.5 2.75L6.84 3.48C7.24 4.33 7.92 5.01 8.77 5.41L9.5 5.75L8.77 6.09C7.92 6.49 7.24 7.17 6.84 8.02L6.5 8.75L6.16 8.02C5.76 7.17 5.08 6.49 4.23 6.09L3.5 5.75L4.23 5.41C5.08 5.01 5.76 4.33 6.16 3.48L6.5 2.75Z"/>',
    simulator: '<path d="M11.53 4H4V20H20V12.47M15.5 12L9.5 15.5V8.5L15.5 12ZM18 3L18.34 3.73C18.74 4.58 19.42 5.26 20.27 5.66L21 6L20.27 6.34C19.42 6.74 18.74 7.42 18.34 8.27L18 9L17.66 8.27C17.26 7.42 16.58 6.74 15.73 6.34L15 6L15.73 5.66C16.58 5.26 17.26 4.58 17.66 3.73L18 3Z"/>',
    selector: '<path d="M4 9V4H9M20 9V4H15M4 15V20H9M20 15V20H15M13.6 13.6L15.75 15.75M14.75 11.25C14.75 12.91 13.41 14.25 11.75 14.25C10.09 14.25 8.75 12.91 8.75 11.25C8.75 9.59 10.09 8.25 11.75 8.25C13.41 8.25 14.75 9.59 14.75 11.25Z"/>',
    cam_orbit: '<path d="M12 3V14M12 20V21M16 7.42C19.53 8.19 22 9.95 22 12C22 14.76 17.52 17 12 17C6.48 17 2 14.76 2 12C2 9.95 4.47 8.19 8 7.42M5.55 6.01L8 7.42L6.59 9.87"/>',
    cam_translate: '<path d="M20.23 6L12 10.75M12 10.75V20.25M12 10.75L3.77 6M6.72 4.05L3.56 5.88V9.53M8.83 18.67L12 20.5L15.17 18.67M20.44 9.53V5.88L17.28 4.05"/>',
    cam_zoom: '<path d="M14 10L19.5 4.5M14 4.5H19.5V10M10 14L4.5 19.5M10 19.5H4.5V14"/>',
    cam_dof: '<path d="M14.31 8L19.5 16.98M9.69 8H20.06M7.38 12L12.57 3.02M9.69 16L4.5 7.02M14.31 16H3.94M16.62 12L11.43 20.98M21 12A9 9 0 1 1 3 12A9 9 0 0 1 21 12Z"/>',
    pose: '<path d="M21 5C21 5 20.44 11 12 11C5.25 11 3 13 3 13M14.39 10.82L16 21M9.56 11.1L8 21M14.5 5.5A2.5 2.5 0 1 1 9.5 5.5A2.5 2.5 0 0 1 14.5 5.5Z"/>',
    expression: '<path d="M16 12C16 14.21 14.21 16 12 16C9.79 16 8 14.21 8 12M21 12A9 9 0 1 1 3 12A9 9 0 0 1 21 12Z"/>',
    light: '<path d="M16 16.35C18.1 15.02 19.5 12.67 19.5 10A7.5 7.5 0 1 0 4.5 10C4.5 12.67 5.9 15.02 8 16.35M16 16.35V17.5A4 4 0 0 1 8 17.5V16.35M16 16.35H8M16 9A3 3 0 0 0 13 6"/>',
    stop: '<path d="M5 12.5L9.6 17L19 7.5"/>',
  };

  const LORA_ADAPTERS = [
    { id: 'cam_orbit', label: 'Orbit' },
    { id: 'cam_translate', label: 'Translate' },
    { id: 'cam_zoom', label: 'Zoom' },
    { id: 'cam_dof', label: 'DoF' },
    { id: 'pose', label: 'Pose' },
    { id: 'expression', label: 'Expr.' },
    { id: 'light', label: 'Light' },
  ];

  function iconHtml(name) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SVG_PATHS[name] || ''}</svg>`;
  }

  function inferAdapterId(rd) {
    if (!rd || rd.is_stop) return null;
    if (rd.adapter_id) return rd.adapter_id;
    const lbl = String(rd.adapter_label || '').toLowerCase();
    const act = String(rd.action_id || '').toLowerCase();
    if (lbl.includes('orbit') || act.startsWith('camera.orbit')) return 'cam_orbit';
    if (lbl.includes('translate') || act.startsWith('camera.reframe') || act.startsWith('camera.dolly')) return 'cam_translate';
    if (lbl.includes('zoom') || act.startsWith('camera.zoom')) return 'cam_zoom';
    if (lbl.includes('dof') || act.startsWith('camera.aperture')) return 'cam_dof';
    if (lbl.includes('pose') || act.startsWith('pose.')) return 'pose';
    if (lbl.includes('expression') || act.startsWith('expression.')) return 'expression';
    if (lbl.includes('light') || act.startsWith('light.')) return 'light';
    return null;
  }

  function adapterDisplayName(adId, fallback = 'Action LoRA') {
    const map = {
      cam_orbit: 'Camera Orbit LoRA',
      cam_translate: 'Camera Translate LoRA',
      cam_zoom: 'Camera Zoom LoRA',
      cam_dof: 'Optical Aperture LoRA',
      pose: 'Body Pose LoRA',
      expression: 'Expression LoRA',
      light: 'Studio Lighting LoRA',
    };
    return map[adId] || fallback;
  }

  function humanizeRoundAction(rd) {
    if (!rd) return '';
    const chip = String(rd.action_chip || rd.action_id || '');
    const quoted = chip.match(/"([^"]+)"/);
    if (quoted && quoted[1]) return quoted[1];
    const low = chip.toLowerCase();
    if (low.includes('orbit_azimuth')) return 'Orbit camera left to clear overhead fixture';
    if (low.includes('orbit_elevation') && low.includes('lower')) return 'Lower camera angle toward eye level to open sky';
    if (low.includes('reframe_y')) return 'Reframe camera upward to balance overhead space';
    if (low.includes('camera.zoom') && low.includes('in')) return 'Zoom lens inward to tighten portrait framing';
    if (low.includes('camera.zoom')) return 'Adjust focal zoom for balanced framing';
    if (low.includes('camera.aperture')) return 'Widen optical aperture for shallow background bokeh';
    if (low.includes('head_tilt')) return 'Tilt head gently toward left shoulder for natural poise';
    if (low.includes('closed_lip_smile')) return 'Soften expression into a warm closed-lip smile';
    if (low.includes('color_temperature')) return 'Warm foreground lighting to match golden bar ambiance';
    if (low.includes('light.fill') && low.includes('retry')) return 'Retry subtle fill light to lift eye-socket shadows';
    if (low.includes('light.fill')) return 'Add subtle fill light across shaded facial contour';
    return rd.step_short || 'Simulate isolated photographic action';
  }

  function h(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    if (tag === 'img') n.decoding = 'async';
    return n;
  }

  function toThumbSrc(src) {
    return String(src || '').replace(/^(assets\/media\/(?:studio|img))\/([^/?#]+\.webp)/, '$1/th/$2');
  }

  function setDslTokens(node, text) {
    const s = String(text || '');
    node.replaceChildren();
    s.split(/([(=,+ ])/).forEach(tok => {
      if (!tok) return;
      node.append(document.createTextNode(tok));
      if (tok === '(' || tok === '=' || tok === ',' || tok === '+') {
        node.append(document.createElement('wbr'));
      }
    });
  }

  /* ---------- DOM References ---------- */
  const coverEl = document.getElementById('studio-cover');
  const viewportEl = document.getElementById('world-viewport');
  const artboardEl = document.getElementById('world-artboard');
  const rigSvgEl = document.getElementById('world-rig-svg');
  const nodesEl = document.getElementById('world-nodes');
  const leaderSvgEl = document.getElementById('world-leader-svg');
  const dockEl = document.getElementById('world-dock');
  const previewCardEl = document.getElementById('world-preview-card');
  const modalEl = document.getElementById('studio-modal');
  if (!coverEl || !artboardEl || !rigSvgEl || !nodesEl || !modalEl) return;

  let activeFilter = 'all';
  let hoveredIdx = -1;
  let hoverCloseTimer = 0;
  let previewWipeAnim = 0;
  let previewManualScrub = false;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const coarsePointer = window.matchMedia('(pointer: coarse)');
  const isMobileSplit = () => window.innerWidth <= 900;

  let mobileVidLoadTimer = 0;
  let coverPrefetchScheduled = false;
  function scheduleIdleCoverPrefetch() {
    if (coverPrefetchScheduled) return;
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (conn && (conn.saveData || /^(slow-2g|2g|3g)$/i.test(conn.effectiveType || ''))) return;
    coverPrefetchScheduled = true;

    const runAfterLoad = () => {
      const prefetched = new Set();
      const queue = [];
      ZONES.forEach((z, zi) => {
        if (zi === hoveredIdx) return;
        const run = z && z.run;
        if (!run) return;
        const urls = [];
        const st0 = (run.states || [])[0];
        if (st0 && st0.src) urls.push(st0.src);
        (run.states || []).forEach(st => {
          if (st && st.src) urls.push(toThumbSrc(st.src));
        });
        const r1 = (run.rounds || []).find(r => !r.is_stop);
        if (r1) {
          (r1.coarse_frames || []).forEach(f => {
            if (f && f.src) urls.push(toThumbSrc(f.src));
          });
        }
        queue.push(urls);
      });

      let qi = 0;
      function step() {
        if (!document.body.classList.contains('in-studio-cover') || qi >= queue.length) return;
        for (const u of queue[qi++]) {
          if (!u || prefetched.has(u)) continue;
          prefetched.add(u);
          const img = new Image();
          img.decoding = 'async';
          img.src = u;
        }
        if (qi < queue.length) setTimeout(step, 220);
      }
      setTimeout(() => {
        if ('requestIdleCallback' in window) {
          window.requestIdleCallback(() => step(), { timeout: 1500 });
        } else {
          step();
        }
      }, 1400);
    };

    if (document.readyState === 'complete') {
      runAfterLoad();
    } else {
      window.addEventListener('load', runAfterLoad, { once: true });
    }
  }

  // Reveal 3D camera frustums & scene pins smoothly once the cover image paints (prevents floating wireframes on slow networks)
  const artImgEl = artboardEl.querySelector('.world-art-img');
  const markArtReady = () => {
    artboardEl.classList.add('is-art-ready');
    if (document.documentElement.classList.contains('in-studio-cover')) {
      scheduleIdleCoverPrefetch();
    }
  };
  if (artImgEl) {
    if (artImgEl.complete && artImgEl.naturalWidth > 0) {
      markArtReady();
    } else {
      artImgEl.addEventListener('load', markArtReady, { once: true });
    }
  } else {
    markArtReady();
  }

  /* ==========================================================================
     1. VIEW MODE SWITCHING (COVER MODE <-> ACADEMIC PROJECT PAGE)
     ========================================================================== */
  function isDeepPaperHash(hash) {
    if (!hash) return false;
    return hash === '#top' || hash === '#paper' || hash.startsWith('#sec-');
  }

  function enterCoverMode({ pushHistory = false } = {}) {
    if (modalEl.open) modalEl.close();
    const methodVid = document.getElementById('method-video');
    if (methodVid && !methodVid.paused) methodVid.pause();

    document.documentElement.classList.add('in-studio-cover');
    document.body.classList.add('in-studio-cover');
    coverEl.classList.remove('is-hidden');
    coverEl.removeAttribute('inert');
    if (pushHistory && window.location.hash && window.location.hash !== '#cover' && window.location.hash !== '#studio') {
      history.pushState(null, '', window.location.pathname + window.location.search);
    }
    centerViewportIfOverflow();
    if (isMobileSplit() && hoveredIdx < 0) {
      activateHoverZone(1);
    }
  }

  function enterPaperMode({ targetHash = '', pushHistory = true, selectRunCaseId = '' } = {}) {
    clearHoverPreview();
    if (modalEl.open) modalEl.close();

    coverEl.classList.add('is-hidden');
    coverEl.setAttribute('inert', '');
    document.documentElement.classList.remove('in-studio-cover');
    document.body.classList.remove('in-studio-cover');

    if (typeof window.activateAcademicPageLazyMount === 'function') {
      window.activateAcademicPageLazyMount(targetHash);
    }
    if (selectRunCaseId && typeof window.mountAcademicSection === 'function') {
      window.mountAcademicSection('runs');
    }

    // Trigger resize so existing academic walkthrough pill indicators measure cleanly
    requestAnimationFrame(() => {
      window.dispatchEvent(new Event('resize'));
      if (selectRunCaseId) {
        const tabs = Array.from(document.querySelectorAll('#runs-tabs button'));
        const matchingTab = tabs.find(b => b.textContent && b.textContent.includes(selectRunCaseId));
        if (matchingTab) matchingTab.click();
      }
      if (targetHash && targetHash !== '#paper' && targetHash !== '#top') {
        const target = document.querySelector(targetHash);
        if (target) {
          target.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth' });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    });

    if (pushHistory) {
      const nextHash = targetHash || '#paper';
      if (window.location.hash !== nextHash) {
        history.pushState(null, '', nextHash);
      }
    }
  }

  // Wire Cover "More" button & jump links
  document.getElementById('btn-enter-paper')?.addEventListener('click', () => {
    enterPaperMode({ targetHash: '#paper', pushHistory: true });
  });
  document.getElementById('btn-jump-video')?.addEventListener('click', e => {
    e.preventDefault();
    enterPaperMode({ targetHash: '#sec-video', pushHistory: true });
  });
  document.getElementById('btn-return-studio')?.addEventListener('click', e => {
    e.preventDefault();
    enterCoverMode({ pushHistory: true });
  });

  window.addEventListener('popstate', () => {
    if (isDeepPaperHash(window.location.hash)) {
      enterPaperMode({ targetHash: window.location.hash, pushHistory: false });
    } else {
      enterCoverMode({ pushHistory: false });
    }
  });

  /* ==========================================================================
     2. BUILD "BEFORE-THE-SHUTTER" VECTOR CAMERA FRUSTUMS & HOTSPOTS
     ========================================================================== */
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const rigGroups = [];
  const nodeEls = [];
  const dockEls = [];

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    return el;
  }

  function buildWorldScene() {
    rigSvgEl.replaceChildren();
    nodesEl.replaceChildren();
    dockEl?.replaceChildren();

    const defs = svgEl('defs');
    ZONES.forEach((z, idx) => {
      const grad = svgEl('radialGradient', { id: `spot-grad-${idx}`, cx: '50%', cy: '50%', r: '50%' });
      grad.append(
        svgEl('stop', { offset: '0%', 'stop-color': z.accent, 'stop-opacity': '0.36' }),
        svgEl('stop', { offset: '60%', 'stop-color': z.accent, 'stop-opacity': '0.10' }),
        svgEl('stop', { offset: '100%', 'stop-color': z.accent, 'stop-opacity': '0' })
      );
      defs.append(grad);
    });
    rigSvgEl.append(defs);

    ZONES.forEach((z, idx) => {
      const sx = (z.subj_x / 100) * 1600;
      const sy = (z.subj_y / 100) * 900;
      const cx = (z.cam_x / 100) * 1600;
      const cy = (z.cam_y / 100) * 900;

      const dx = sx - cx;
      const dy = sy - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const ux = dx / dist;
      const uy = dy / dist;
      const px = -uy;
      const py = ux;

      const g = svgEl('g', { class: 'rig-group', 'data-idx': idx });

      // 1. Soft key-light halo on subject
      g.append(svgEl('ellipse', {
        class: 'rig-spotlight',
        cx: sx.toFixed(1),
        cy: (sy + 14).toFixed(1),
        rx: '84',
        ry: '54',
        fill: `url(#spot-grad-${idx})`,
      }));

      // 2. Isometric 3D Camera Frustum Pyramid aiming from (cx, cy) -> (sx, sy)
      const nearDist = 20;
      const farDist = Math.min(dist * 0.78, 86);
      const nw = 11, nh = 8;
      const fw = 30, fh = 21;

      const nCx = cx + ux * nearDist;
      const nCy = cy + uy * nearDist;
      const fCx = cx + ux * farDist;
      const fCy = cy + uy * farDist;

      // Isometric quad helper around plane center
      const quadPts = (qCx, qCy, w, hgt) => [
        [qCx - px * w, qCy - py * w - hgt],
        [qCx + px * w, qCy + py * w - hgt * 0.7],
        [qCx + px * w, qCy + py * w + hgt],
        [qCx - px * w, qCy - py * w + hgt * 0.7],
      ];
      const nearQ = quadPts(nCx, nCy, nw, nh);
      const farQ = quadPts(fCx, fCy, fw, fh);

      // Translucent frustum beam fill + rays + camera cube inside .rig-cam-assembly so active round animates the 3D camera!
      const camAsm = svgEl('g', { class: 'rig-cam-assembly' });
      camAsm.append(svgEl('polygon', {
        class: 'rig-frustum-cone',
        points: `${cx.toFixed(1)},${cy.toFixed(1)} ${farQ[0][0].toFixed(1)},${farQ[0][1].toFixed(1)} ${farQ[2][0].toFixed(1)},${farQ[2][1].toFixed(1)}`,
        fill: z.accent,
        'fill-opacity': '0.13',
      }));

      // 4 Frustum pyramid rays from camera apex to far frame corners (with white halo under-stroke for high contrast over foliage/wood)
      farQ.forEach(pt => {
        camAsm.append(
          svgEl('line', {
            x1: cx.toFixed(1), y1: cy.toFixed(1),
            x2: pt[0].toFixed(1), y2: pt[1].toFixed(1),
            stroke: 'rgba(255, 255, 255, 0.72)',
            'stroke-width': '3.0',
            'stroke-linecap': 'round',
          }),
          svgEl('line', {
            x1: cx.toFixed(1), y1: cy.toFixed(1),
            x2: pt[0].toFixed(1), y2: pt[1].toFixed(1),
            stroke: z.accent,
            'stroke-width': '1.55',
            'stroke-opacity': '0.92',
            'stroke-linecap': 'round',
          })
        );
      });

      // Near image-plane quad & Far image-plane quad (like "Before the Shutter"!)
      camAsm.append(svgEl('polygon', {
        points: nearQ.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' '),
        fill: z.accent,
        'fill-opacity': '0.28',
        stroke: '#ffffff',
        'stroke-width': '1.5',
      }));
      const farPtsStr = farQ.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
      camAsm.append(
        svgEl('polygon', {
          points: farPtsStr,
          fill: 'none',
          stroke: 'rgba(255, 255, 255, 0.78)',
          'stroke-width': '3.4',
          'stroke-linejoin': 'round',
        }),
        svgEl('polygon', {
          points: farPtsStr,
          fill: z.accent,
          'fill-opacity': '0.10',
          stroke: z.accent,
          'stroke-width': '1.85',
          'stroke-linejoin': 'round',
        })
      );

      // Miniature isometric camera body cube behind apex
      const bx = cx - ux * 8;
      const by = cy - uy * 8;
      camAsm.append(svgEl('rect', {
        x: (bx - 8).toFixed(1),
        y: (by - 6).toFixed(1),
        width: '16',
        height: '12',
        rx: '3',
        fill: '#ffffff',
        stroke: '#161a21',
        'stroke-width': '1.65',
      }));
      camAsm.append(svgEl('circle', {
        cx: cx.toFixed(1),
        cy: cy.toFixed(1),
        r: '3.4',
        fill: z.accent,
      }));
      g.append(camAsm);

      // Live round-synced subject / DoF / lighting spatial overlays on cover
      const cueSubject = svgEl('g', { class: 'rig-live-cue cue-subject' });
      cueSubject.append(svgEl('circle', {
        cx: sx.toFixed(1), cy: (sy - 14).toFixed(1), r: '24',
        fill: 'none', stroke: '#ffffff', 'stroke-width': '3.2', 'stroke-opacity': '0.75',
      }));
      cueSubject.append(svgEl('circle', {
        cx: sx.toFixed(1), cy: (sy - 14).toFixed(1), r: '24',
        fill: 'none', stroke: '#2862c9', 'stroke-width': '1.8', 'stroke-dasharray': '5 4',
      }));
      const cueDof = svgEl('g', { class: 'rig-live-cue cue-dof' });
      cueDof.append(
        svgEl('circle', { cx: (sx + ux * 16).toFixed(1), cy: (sy - 10).toFixed(1), r: '28', fill: 'none', stroke: '#0a7c63', 'stroke-width': '2.0', 'stroke-dasharray': '4 4' }),
        svgEl('circle', { cx: (sx + ux * 26).toFixed(1), cy: (sy - 18).toFixed(1), r: '16', fill: '#0a7c63', 'fill-opacity': '0.20', stroke: '#ffffff', 'stroke-width': '1.4' })
      );
      const cueLight = svgEl('g', { class: 'rig-live-cue cue-light' });
      cueLight.append(
        svgEl('polygon', {
          points: `${(sx - 28).toFixed(1)},${(sy - 46).toFixed(1)} ${(sx - 16).toFixed(1)},${(sy + 8).toFixed(1)} ${(sx + 18).toFixed(1)},${(sy - 6).toFixed(1)}`,
          fill: '#f59e0b', 'fill-opacity': '0.26',
        }),
        svgEl('circle', { cx: (sx - 28).toFixed(1), cy: (sy - 46).toFixed(1), r: '6.5', fill: '#f59e0b', stroke: '#ffffff', 'stroke-width': '1.6' })
      );
      g.append(cueSubject, cueDof, cueLight);

      // 3. Action-specific "Before-the-Shutter" trajectory cue
      if (z.rig_kind === 'orbit' || z.rig_kind === 'orbit_low') {
        const arcStartX = cx - px * 26 + (z.rig_kind === 'orbit_low' ? 0 : -6);
        const arcStartY = cy - py * 26 - (z.rig_kind === 'orbit_low' ? 26 : 8);
        const arcEndX = cx + px * 26;
        const arcEndY = cy + py * 26 + (z.rig_kind === 'orbit_low' ? 12 : 6);
        const ctrlX = cx - ux * 22;
        const ctrlY = cy - uy * 18;
        g.append(svgEl('path', {
          class: 'rig-arc',
          d: `M ${arcStartX.toFixed(1)} ${arcStartY.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${arcEndX.toFixed(1)} ${arcEndY.toFixed(1)}`,
          fill: 'none',
          stroke: '#c2581d',
          'stroke-width': '2.25',
        }));
      } else if (z.rig_kind === 'zoom' || z.rig_kind === 'dof_zoom' || z.rig_kind === 'translate') {
        const innerQ = quadPts(fCx + ux * 10, fCy + uy * 10, fw * 0.62, fh * 0.62);
        g.append(svgEl('polygon', {
          points: innerQ.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' '),
          fill: 'none',
          stroke: '#0a7c63',
          'stroke-width': '1.85',
          'stroke-dasharray': '4 3',
        }));
      } else if (z.rig_kind === 'dof') {
        const bx2 = sx + ux * 22;
        const by2 = sy + uy * 10 - 12;
        g.append(
          svgEl('circle', { cx: bx2.toFixed(1), cy: by2.toFixed(1), r: '18', fill: 'none', stroke: '#0a7c63', 'stroke-width': '1.6', 'stroke-dasharray': '4 4', 'stroke-opacity': '0.9' }),
          svgEl('circle', { cx: (bx2 + 14).toFixed(1), cy: (by2 - 9).toFixed(1), r: '11', fill: '#0a7c63', 'fill-opacity': '0.18', stroke: '#0a7c63', 'stroke-width': '1.35' })
        );
      } else if (z.rig_kind === 'light' || z.rig_kind === 'light_pose') {
        const lx = sx - px * 42;
        const ly = sy - 44;
        g.append(
          svgEl('polygon', {
            points: `${lx.toFixed(1)},${ly.toFixed(1)} ${(sx - 16).toFixed(1)},${(sy - 18).toFixed(1)} ${(sx + 16).toFixed(1)},${(sy + 14).toFixed(1)}`,
            fill: '#f59e0b',
            'fill-opacity': '0.24',
          }),
          svgEl('circle', {
            cx: lx.toFixed(1),
            cy: ly.toFixed(1),
            r: '6.5',
            fill: '#f59e0b',
            stroke: '#ffffff',
            'stroke-width': '1.6',
          })
        );
      }

      rigSvgEl.append(g);
      rigGroups.push(g);

      // Interactive Hotspot Button
      const btn = h('button', 'world-node');
      btn.type = 'button';
      btn.style.setProperty('--subj-x', `${z.subj_x}%`);
      btn.style.setProperty('--subj-y', `${z.subj_y}%`);
      btn.style.setProperty('--box-w', `${z.box_w || 13}%`);
      btn.style.setProperty('--box-h', `${z.box_h || 20}%`);
      btn.style.setProperty('--node-accent', z.accent);
      if (z.pin_dx) btn.style.setProperty('--pin-dx', `${z.pin_dx}px`);
      if (z.pin_dy) btn.style.setProperty('--pin-dy', `${z.pin_dy}px`);
      if (z.pin_top != null) btn.style.setProperty('--pin-top', `${z.pin_top}%`);
      if (z.pin_pos) btn.dataset.pinPos = z.pin_pos;
      btn.setAttribute('aria-label', `${z.num} ${z.zone_title} — Case #${z.case_id} (${z.track === 'targeted' ? 'Targeted' : 'Open-Ended'})`);

      const vf = h('span', 'node-viewfinder');
      const pin = h('span', 'node-pin');
      pin.append(
        h('span', 'node-pin-num', z.num),
        h('span', 'node-pin-title', z.zone_title)
      );
      btn.append(vf, pin);

      btn.addEventListener('pointerenter', e => {
        if (e.pointerType === 'touch') return;
        activateHoverZone(idx);
      });
      btn.addEventListener('pointerleave', e => {
        if (e.pointerType === 'touch') return;
        scheduleClearHover();
      });
      btn.addEventListener('focus', () => {
        if (!coarsePointer.matches && !isMobileSplit() && btn.matches(':focus-visible')) {
          activateHoverZone(idx);
        }
      });
      btn.addEventListener('blur', () => scheduleClearHover());
      btn.addEventListener('click', e => {
        if ((coarsePointer.matches || isMobileSplit()) && hoveredIdx !== idx) {
          e.preventDefault();
          activateHoverZone(idx);
          return;
        }
        openStudioModal(idx);
      });

      nodesEl.append(btn);
      nodeEls.push(btn);

      // Bottom Dock Pill (uses 2 KB micro-thumbnail for instant mobile paint)
      const finalThumb = `assets/media/studio/dock_${z.num}.webp`;
      const dBtn = h('button', 'dock-item');
      dBtn.type = 'button';
      dBtn.style.setProperty('--dock-accent', z.accent);
      if (finalThumb) {
        const im = h('img', 'dock-thumb');
        im.src = finalThumb;
        im.alt = '';
        im.decoding = 'async';
        dBtn.append(im);
      }
      dBtn.append(
        h('span', 'dock-num', z.num),
        h('span', 'dock-label-txt', z.dock_label || z.zone_title)
      );
      dBtn.addEventListener('pointerenter', e => {
        if (e.pointerType !== 'touch' && !isMobileSplit()) activateHoverZone(idx);
      });
      dBtn.addEventListener('pointerleave', e => {
        if (e.pointerType !== 'touch' && !isMobileSplit()) scheduleClearHover();
      });
      dBtn.addEventListener('click', () => {
        if ((coarsePointer.matches || isMobileSplit()) && hoveredIdx !== idx) {
          activateHoverZone(idx);
          return;
        }
        openStudioModal(idx);
      });
      dockEl?.append(dBtn);
      dockEls.push(dBtn);
    });
  }

  /* ---------- Filter Bar (All 8 / Targeted / Open-Ended) ---------- */
  document.querySelectorAll('[data-studio-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.studioFilter || 'all';
      document.querySelectorAll('[data-studio-filter]').forEach(b => {
        b.classList.toggle('active', b === btn);
      });
      ZONES.forEach((z, i) => {
        const match = activeFilter === 'all' || z.track === activeFilter;
        nodeEls[i].classList.toggle('is-filtered-out', !match);
        rigGroups[i].classList.toggle('is-filtered-out', !match);
        dockEls[i].classList.toggle('is-filtered-out', !match);
      });
      if (hoveredIdx >= 0 && activeFilter !== 'all' && ZONES[hoveredIdx].track !== activeFilter) {
        clearHoverPreview();
      }
    });
  });

  /* ==========================================================================
     3. HOVER LIVE MULTI-STEP PHOTOSHOOT ACTION SEQUENCER & CALLOUT LEADER LINE
     (Inspired by Academic Demo Act2/Act4 & Narrated Explainer Flow3/Flow4:
      Planner Single-Action Typewriter -> 39-Frame VDM Rollout -> 35mm Sprocket
      Gliding Selector Bracket & "Hold there!" Shutter Lock -> S0..S3 Chain)
     ========================================================================== */
  const wpcTrack = document.getElementById('wpc-track');
  const wpcCid = document.getElementById('wpc-cid');
  const wpcLivePill = document.getElementById('wpc-live-pill');
  const wpcTitle = document.getElementById('wpc-title');
  const wpcPlayBtn = document.getElementById('wpc-play-btn');
  const wpcCloseBtn = document.getElementById('wpc-close-btn');
  const wpcStepper = document.getElementById('wpc-stepper');
  const wpcCoach = document.getElementById('wpc-coach');
  const wpcCoachAvatar = document.getElementById('wpc-coach-avatar');
  const wpcCoachKicker = document.getElementById('wpc-coach-kicker');
  const wpcCoachLine = document.getElementById('wpc-coach-line');
  const wpcStage = document.getElementById('wpc-stage');
  const wpcVideo = document.getElementById('wpc-video');
  const wpcStill = document.getElementById('wpc-still');
  const wpcShutter = document.getElementById('wpc-shutter');
  const wpcPhaseBadge = document.getElementById('wpc-phase-badge');
  const wpcFrameCounter = document.getElementById('wpc-frame-counter');
  const wpcExtentFill = document.getElementById('wpc-extent-fill');
  const wpcExtentSweet = document.getElementById('wpc-extent-sweet');
  const wpcHoldToast = document.getElementById('wpc-hold-toast');
  const wpcFilmStage = document.getElementById('wpc-film-stage');
  const wpcFilmGrid = document.getElementById('wpc-film-grid');
  const wpcScanBracket = document.getElementById('wpc-scan-bracket');
  const wpcEvo = document.getElementById('wpc-evo');
  const wpcOpenBtn = document.getElementById('wpc-open-btn');

  let hoverSeqRaf = 0;
  let hoverSeqEpoch = 0;
  let hoverAutoPlay = true;
  let hoverStepIdx = 0; // 0..simRounds.length (simRounds.length = Voluntary Stop beat)
  let hoverStepStartMs = 0;
  let hoverLiveMapTag = '';
  let hoverStepBtns = [];
  let hoverEvoBtns = [];
  let hoverFilmCells = [];
  let hoverShownFine = false;
  let hoverLockFired = false;

  function fireWpcShutter() {
    if (!wpcShutter || reducedMotion.matches) return;
    wpcShutter.classList.remove('fire');
    void wpcShutter.offsetWidth;
    wpcShutter.classList.add('fire');
  }

  function setActiveMapRigAdapter(adapterId, tagText) {
    if (hoveredIdx >= 0 && rigGroups[hoveredIdx]) {
      if (adapterId) rigGroups[hoveredIdx].dataset.liveAdapter = adapterId;
      else delete rigGroups[hoveredIdx].dataset.liveAdapter;
    }
    if (hoverLiveMapTag !== tagText) {
      hoverLiveMapTag = tagText;
      updateLeaderLine();
    }
  }

  function populateWpcFilmCells(rd, useFine, onInspectFrame) {
    if (!wpcFilmGrid) return;
    hoverShownFine = !!useFine;
    const frames = (useFine && rd.refine_frames && rd.refine_frames.length)
      ? rd.refine_frames
      : (rd.coarse_frames || []);

    if (wpcFilmStage) {
      if (useFine && rd.refine_bracket) {
        wpcFilmStage.textContent = `Stage 2 Zoom [F${rd.refine_bracket[0]}–F${rd.refine_bracket[1]}]`;
        wpcFilmStage.classList.add('is-refined');
      } else if (rd.refined && rd.refine_bracket) {
        wpcFilmStage.textContent = `Stage 1 Coarse → [F${rd.refine_bracket[0]}–F${rd.refine_bracket[1]}]`;
        wpcFilmStage.classList.remove('is-refined');
      } else {
        wpcFilmStage.textContent = 'Coarse 5-Frame Strip';
        wpcFilmStage.classList.remove('is-refined');
      }
    }

    wpcFilmGrid.replaceChildren();
    hoverFilmCells = [];
    frames.forEach((f, fi) => {
      const cell = h('div', 'wpc-film-cell' + (f.in_bracket && !useFine ? ' is-bracket-edge' : ''));
      const thumb = h('div', 'wpc-film-thumb');
      const im = h('img');
      im.src = toThumbSrc(f.src);
      im.alt = f.label;
      const lblTxt = (f.chosen && rd.accepted) ? `${f.label}★` : (f.is_new ? `+${f.label}` : f.label);
      const lbl = h('span', 'wpc-f-lbl', lblTxt);
      thumb.append(im, lbl);
      const tag = h('div', 'wpc-f-tag', f.tag || f.label);
      cell.append(thumb, tag);

      const inspect = () => onInspectFrame(f, fi);
      cell.addEventListener('pointerenter', e => {
        if (e.pointerType !== 'touch') inspect();
      });
      cell.addEventListener('click', inspect);

      wpcFilmGrid.append(cell);
      hoverFilmCells.push({ el: cell, frame: f, idx: fi });
    });
  }

  function syncWpcPlayUi() {
    if (wpcPlayBtn) wpcPlayBtn.innerHTML = hoverAutoPlay ? '&#10074;&#10074;' : '&#9654;';
    if (wpcLivePill) {
      wpcLivePill.textContent = hoverAutoPlay ? 'LIVE ACTIONS' : 'INTERACTIVE';
      wpcLivePill.classList.toggle('is-paused', !hoverAutoPlay);
    }
  }

  function updateLeaderLine() {
    if (!leaderSvgEl) return;
    leaderSvgEl.replaceChildren();
    if (hoveredIdx < 0 || !previewCardEl.classList.contains('is-open')) return;
    if (window.innerWidth <= 760) return;

    const z = ZONES[hoveredIdx];
    const artRect = artboardEl.getBoundingClientRect();
    const cardRect = previewCardEl.getBoundingClientRect();
    if (!artRect.width || !cardRect.width) return;

    const camScreenX = artRect.left + (z.cam_x / 100) * artRect.width;
    const camScreenY = artRect.top + (z.cam_y / 100) * artRect.height;

    const anchorX = cardRect.left - 4;
    const anchorY = cardRect.top + Math.min(175, cardRect.height * 0.42);
    const elbowX = camScreenX + (anchorX - camScreenX) * 0.45;

    const dStr = `M ${camScreenX.toFixed(1)} ${camScreenY.toFixed(1)} L ${elbowX.toFixed(1)} ${anchorY.toFixed(1)} L ${anchorX.toFixed(1)} ${anchorY.toFixed(1)}`;
    const halo = svgEl('path', { class: 'leader-halo', d: dStr });
    const path = svgEl('path', { class: 'leader-path', d: dStr, stroke: z.accent });
    const dot1 = svgEl('circle', { cx: camScreenX.toFixed(1), cy: camScreenY.toFixed(1), r: '5', fill: z.accent, stroke: '#ffffff', 'stroke-width': '1.8' });
    const dot2 = svgEl('circle', { cx: anchorX.toFixed(1), cy: anchorY.toFixed(1), r: '4.5', fill: '#ffffff', stroke: z.accent, 'stroke-width': '2.2' });
    leaderSvgEl.append(halo, path, dot1, dot2);

    // Live Action Callout Pill anchored right beside the 3D Camera Rig!
    if (hoverLiveMapTag) {
      const tagW = Math.max(108, hoverLiveMapTag.length * 6.5 + 20);
      const tagH = 23;
      const tx = Math.max(16, Math.min(window.innerWidth - tagW - 16, camScreenX - tagW * 0.5));
      const ty = Math.min(window.innerHeight - 92, camScreenY + 13);
      const pillG = svgEl('g');
      pillG.append(
        svgEl('rect', {
          x: tx.toFixed(1),
          y: ty.toFixed(1),
          width: tagW.toFixed(1),
          height: String(tagH),
          rx: '11.5',
          fill: 'rgba(255, 255, 255, 0.96)',
          stroke: z.accent,
          'stroke-width': '1.6',
        }),
        Object.assign(svgEl('text', {
          x: (tx + tagW / 2).toFixed(1),
          y: (ty + 15.2).toFixed(1),
          'text-anchor': 'middle',
          fill: '#161a21',
          'font-size': '11',
          'font-weight': '800',
          'font-family': 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
        }), { textContent: hoverLiveMapTag })
      );
      leaderSvgEl.append(pillG);
    }
  }

  function mountHoverStep(idx, stepIdx, { autoPlay = hoverAutoPlay } = {}) {
    const z = ZONES[idx];
    if (!z || !z.run) return;
    const run = z.run;
    const simRounds = (run.rounds || []).filter(r => !r.is_stop);
    const states = run.states || [];
    const totalSteps = simRounds.length + 1;
    hoverStepIdx = ((stepIdx % totalSteps) + totalSteps) % totalSteps;
    hoverAutoPlay = autoPlay;
    hoverStepStartMs = performance.now();
    hoverLockFired = false;
    syncWpcPlayUi();

    const isStop = hoverStepIdx === simRounds.length;
    const rd = isStop ? null : simRounds[hoverStepIdx];
    const adId = inferAdapterId(rd);

    // Update stepper buttons
    hoverStepBtns.forEach((b, bi) => {
      b.classList.toggle('is-active', bi === hoverStepIdx);
      b.classList.toggle('is-done', bi < hoverStepIdx && (bi === simRounds.length || simRounds[bi].accepted));
      b.style.setProperty('--step-p', bi < hoverStepIdx ? '1' : '0');
    });

    // Clear stage flags
    wpcStage.classList.remove('is-locked', 'is-rejected');
    wpcHoldToast.classList.remove('visible', 'is-rejected');
    wpcScanBracket.classList.remove('visible', 'is-locked');

    if (isStop) {
      // Voluntary Planner Stop Finale Hold!
      try { wpcVideo.pause(); } catch (_) {}
      const finalSt = states[states.length - 1] || states[0];
      if (finalSt) {
        wpcStill.src = finalSt.src;
        wpcStill.classList.add('visible');
      }
      wpcCoach.dataset.role = 'stop';
      wpcCoachAvatar.innerHTML = iconHtml('stop');
      wpcCoachKicker.textContent = `✓ Voluntary Planner Stop · ${states.length - 1} Photoshoot Edits Committed`;
      wpcCoachLine.textContent = run.headline || 'All photographic goals satisfied cleanly — loop complete.';
      wpcPhaseBadge.className = 'wpc-phase-badge is-locked';
      wpcPhaseBadge.innerHTML = `${iconHtml('stop')}<span>Shoot Complete · ${finalSt ? finalSt.short_label : 'Final'}</span>`;
      wpcFrameCounter.textContent = `★ ${finalSt ? finalSt.short_label : 'Done'}`;
      wpcExtentFill.style.setProperty('--ext-pct', '100%');
      wpcExtentSweet.style.setProperty('--sweet-pct', '100%');
      wpcStage.classList.add('is-locked');
      wpcHoldToast.textContent = `✓ All ${states.length - 1} Photoshoot Actions Complete`;
      wpcHoldToast.classList.add('visible');
      setActiveMapRigAdapter(null, `✓ ${states.length - 1}-Step Reshoot Done`);

      hoverEvoBtns.forEach((eb, ei) => {
        eb.classList.add('is-unlocked');
        eb.classList.toggle('is-current', ei === states.length - 1);
      });
      // Keep last accepted round's filmstrip visible below for reference
      const lastAcc = [...simRounds].reverse().find(r => r.accepted) || simRounds[simRounds.length - 1];
      if (lastAcc) {
        populateWpcFilmCells(lastAcc, lastAcc.refined, (f, fi) => inspectManualCandidate(lastAcc, f, fi));
        hoverFilmCells.forEach(c => {
          c.el.classList.toggle('is-winner', !!c.frame.chosen);
          c.el.classList.toggle('is-dimmed', !c.frame.chosen);
        });
      }
      return;
    }

    // Active Round Setup
    const stateInIdx = Math.min(states.length - 1, Math.max(0, rd.state_in || 0));
    const stateOutIdx = Math.min(states.length - 1, Math.max(0, rd.state_out ?? stateInIdx));
    const stIn = states[stateInIdx] || states[0];
    const sweetPct = rd.accepted && rd.selected_frame_idx != null
      ? Math.max(4, Math.min(100, (rd.selected_frame_idx / 38) * 100))
      : 0;
    wpcExtentSweet.style.setProperty('--sweet-pct', `${sweetPct.toFixed(1)}%`);
    wpcExtentFill.style.setProperty('--ext-pct', '0%');
    wpcFrameCounter.textContent = 'F00/38';

    // Show starting state S_in while video prepares
    if (stIn) {
      wpcStill.src = stIn.src;
      wpcStill.classList.add('visible');
    }
    clearTimeout(mobileVidLoadTimer);
    if (rd.video) {
      const loadRoundVideo = () => {
        if (wpcVideo.getAttribute('data-src') !== rd.video) {
          wpcVideo.setAttribute('data-src', rd.video);
          wpcVideo.src = rd.video;
          wpcVideo.load();
        } else {
          try { wpcVideo.pause(); wpcVideo.currentTime = 0; } catch (_) {}
        }
      };
      if (isMobileSplit()) {
        // Wait until wpcStill portrait image has painted so images get 100% bandwidth priority over MP4 video
        const queueVideo = () => { mobileVidLoadTimer = setTimeout(loadRoundVideo, 120); };
        if (wpcStill.complete && wpcStill.naturalWidth > 0) {
          queueVideo();
        } else {
          wpcStill.addEventListener('load', queueVideo, { once: true });
          mobileVidLoadTimer = setTimeout(loadRoundVideo, 600);
        }
      } else {
        loadRoundVideo();
      }
    }

    populateWpcFilmCells(rd, false, (f, fi) => inspectManualCandidate(rd, f, fi));

    hoverEvoBtns.forEach((eb, ei) => {
      eb.classList.toggle('is-unlocked', ei <= (autoPlay ? stateInIdx : stateOutIdx));
      eb.classList.toggle('is-current', ei === (autoPlay ? stateInIdx : stateOutIdx));
    });

    setActiveMapRigAdapter(adId, `R${rd.round} · ${rd.step_short} → ${rd.accepted ? rd.selected_label + ' ★' : 'F0 ✕'}`);

    if (!autoPlay || reducedMotion.matches) {
      // Static settled inspection state of this round
      if (rd.refined) populateWpcFilmCells(rd, true, (f, fi) => inspectManualCandidate(rd, f, fi));
      applyRoundLockedVisuals(rd, states, stateOutIdx, false);
    }
  }

  function inspectManualCandidate(rd, fObj, colIdx) {
    hoverAutoPlay = false;
    cancelAnimationFrame(hoverSeqRaf);
    syncWpcPlayUi();
    try { wpcVideo.pause(); } catch (_) {}
    wpcStill.src = fObj.src_hi || fObj.src;
    wpcStill.classList.add('visible');
    const fNum = fObj.frame_index ?? 0;
    const pct = Math.round((fNum / 38) * 100);
    wpcFrameCounter.textContent = `${fObj.label} (${pct}%)`;
    wpcExtentFill.style.setProperty('--ext-pct', `${pct}%`);
    wpcScanBracket.style.setProperty('--scan-col', String(colIdx));
    wpcScanBracket.classList.add('visible', 'is-locked');
    hoverFilmCells.forEach((c, ci) => {
      c.el.classList.toggle('is-winner', ci === colIdx);
      c.el.classList.toggle('is-dimmed', ci !== colIdx);
    });
    wpcCoach.dataset.role = 'selector';
    wpcCoachAvatar.innerHTML = iconHtml('selector');
    wpcCoachKicker.textContent = `Inspecting Candidate ${fObj.label} (${pct}% Action Extent)`;
    wpcCoachLine.textContent = fObj.raw_note || `${fObj.label}: ${fObj.tag || ''}`;
    wpcHoldToast.textContent = fObj.chosen && rd.accepted
      ? `★ “Hold there!” · ${fObj.label} (${fObj.tag || 'Sweet spot'})`
      : `${fObj.label} · ${fObj.tag || 'Candidate'}`;
    wpcHoldToast.classList.remove('is-rejected');
    wpcHoldToast.classList.add('visible');
  }

  function applyRoundLockedVisuals(rd, states, stateOutIdx, fireShutter) {
    const adId = inferAdapterId(rd);
    const allF = [...(rd.refine_frames || []), ...(rd.coarse_frames || [])];
    const chosenObj = allF.find(f => f.chosen) || allF.find(f => f.frame_index === rd.selected_frame_idx) || allF[0];
    try { wpcVideo.pause(); } catch (_) {}
    if (chosenObj) {
      wpcStill.src = chosenObj.src_hi || chosenObj.src;
      wpcStill.classList.add('visible');
    }
    if (fireShutter) fireWpcShutter();

    const winIdx = hoverFilmCells.findIndex(c => c.frame.chosen || c.frame.frame_index === rd.selected_frame_idx);
    const lockCol = winIdx >= 0 ? winIdx : 0;
    wpcScanBracket.style.setProperty('--scan-col', String(lockCol));
    wpcScanBracket.classList.add('visible', 'is-locked');

    hoverFilmCells.forEach((c, ci) => {
      const isWin = ci === lockCol && rd.accepted;
      c.el.classList.toggle('is-winner', isWin);
      c.el.classList.toggle('is-dimmed', rd.accepted ? !isWin : ci !== 0);
      c.el.classList.toggle('is-bad-locked', rd.accepted && ci > lockCol);
    });

    if (rd.accepted) {
      const pct = Math.round(((rd.selected_frame_idx || 0) / 38) * 100);
      wpcStage.classList.add('is-locked');
      wpcPhaseBadge.className = 'wpc-phase-badge is-locked';
      wpcPhaseBadge.innerHTML = `${iconHtml(adId || 'selector')}<span>★ Locked · ${rd.selected_label}</span>`;
      wpcFrameCounter.textContent = `${rd.selected_label} (${pct}%)`;
      wpcExtentFill.style.setProperty('--ext-pct', `${pct}%`);
      wpcCoach.dataset.role = 'selector';
      wpcCoachAvatar.innerHTML = iconHtml('selector');
      wpcCoachKicker.textContent = rd.refined
        ? `Step 3 · Refined [${rd.refine_bracket[0]}–${rd.refine_bracket[1]}] → Commit S${stateOutIdx}`
        : `Step 3 · Visual Selector → Commit S${stateOutIdx}`;
      wpcCoachLine.textContent = `“Hold there!” Locked ${rd.selected_label} (${pct}% extent) — ${humanizeRoundAction(rd)}`;
      wpcHoldToast.textContent = rd.refined
        ? `★ “Hold there!” · Refined ${rd.selected_label} → S${stateOutIdx}`
        : `★ “Hold there!” · Locked ${rd.selected_label} → S${stateOutIdx}`;
      wpcHoldToast.classList.remove('is-rejected');
      wpcHoldToast.classList.add('visible');
    } else {
      wpcStage.classList.add('is-rejected');
      wpcPhaseBadge.className = 'wpc-phase-badge is-rejected';
      wpcPhaseBadge.innerHTML = `<span>✕ Rejected → Keep F0</span>`;
      wpcFrameCounter.textContent = 'F00 Kept';
      wpcExtentFill.style.setProperty('--ext-pct', '0%');
      wpcCoach.dataset.role = 'rejected';
      wpcCoachAvatar.innerHTML = iconHtml('selector');
      wpcCoachKicker.textContent = 'Closed-Loop Guard · Stalled Edit Rejected';
      wpcCoachLine.textContent = 'Selector rejects non-improving rollout → keeps S' + stateOutIdx + ' & replans.';
      wpcHoldToast.textContent = '✕ Rejected → Keep Prior State & Pivot';
      wpcHoldToast.classList.add('is-rejected', 'visible');
    }

    hoverEvoBtns.forEach((eb, ei) => {
      eb.classList.toggle('is-unlocked', ei <= stateOutIdx);
      eb.classList.toggle('is-current', ei === stateOutIdx);
    });
  }

  function tickHoverSequencer(now) {
    if (!hoverAutoPlay || hoveredIdx < 0 || reducedMotion.matches) return;
    const myEpoch = hoverSeqEpoch;
    const z = ZONES[hoveredIdx];
    if (!z || !z.run) return;
    const simRounds = (z.run.rounds || []).filter(r => !r.is_stop);
    const states = z.run.states || [];
    const isStop = hoverStepIdx === simRounds.length;
    const elapsed = now - hoverStepStartMs;

    if (isStop) {
      const stopDur = 2200;
      if (hoverStepBtns[hoverStepIdx]) {
        hoverStepBtns[hoverStepIdx].style.setProperty('--step-p', Math.min(1, elapsed / stopDur).toFixed(3));
      }
      if (elapsed >= stopDur) {
        mountHoverStep(hoveredIdx, 0, { autoPlay: true });
      }
      if (myEpoch === hoverSeqEpoch) hoverSeqRaf = requestAnimationFrame(tickHoverSequencer);
      return;
    }

    const rd = simRounds[hoverStepIdx];
    const adId = inferAdapterId(rd);
    const adName = adapterDisplayName(adId, rd.adapter_label);
    const dirText = humanizeRoundAction(rd);
    const stateOutIdx = Math.min(states.length - 1, Math.max(0, rd.state_out ?? (rd.state_in || 0)));

    // Timing profile (ms): crisp 3-beat Planner -> 39-Frame Rollout -> 35mm Gliding Selector & Shutter Lock
    const tPlanEnd = rd.accepted ? 720 : 420;
    const tSimEnd = rd.accepted ? 2120 : 1120;
    const tSwapFine = (rd.accepted && rd.refined) ? 2760 : tSimEnd;
    const tLockAt = rd.accepted ? (rd.refined ? 3380 : 2820) : 1320;
    const tTotal = rd.accepted ? (rd.refined ? 4300 : 3680) : 2000;

    if (hoverStepBtns[hoverStepIdx]) {
      hoverStepBtns[hoverStepIdx].style.setProperty('--step-p', Math.min(1, elapsed / tTotal).toFixed(3));
    }

    if (elapsed < tPlanEnd) {
      // BEAT 1: VLM Planner Single-Action Typewriter
      const p = Math.min(1, elapsed / (tPlanEnd * 0.86));
      const nChars = Math.max(1, Math.floor(dirText.length * p));
      wpcCoach.dataset.role = 'planner';
      wpcCoachAvatar.innerHTML = iconHtml('planner');
      wpcCoachKicker.textContent = `Round ${rd.round} · Step 1 Planner → ${adName}`;
      wpcCoachLine.innerHTML = '';
      wpcCoachLine.append(document.createTextNode(dirText.slice(0, nChars)), h('span', 'wpc-cursor'));
      wpcPhaseBadge.className = 'wpc-phase-badge';
      wpcPhaseBadge.innerHTML = `${iconHtml(adId || 'planner')}<span>R${rd.round} · ${rd.step_short}</span>`;
    } else if (elapsed < tSimEnd) {
      // BEAT 2: 39-Frame Video Action Simulator Rollout
      const simP = Math.min(1, (elapsed - tPlanEnd) / (tSimEnd - tPlanEnd));
      if (wpcStill.classList.contains('visible')) {
        wpcStill.classList.remove('visible');
        wpcVideo.playbackRate = 1.05;
        wpcVideo.play().catch(() => {});
      }
      const fCur = (wpcVideo.duration && isFinite(wpcVideo.duration) && !wpcVideo.paused)
        ? Math.min(38, Math.round((wpcVideo.currentTime / wpcVideo.duration) * 38))
        : Math.min(38, Math.round(simP * 38));
      const pct = Math.round((fCur / 38) * 100);
      wpcFrameCounter.textContent = `F${String(fCur).padStart(2, '0')}/38`;
      wpcExtentFill.style.setProperty('--ext-pct', `${pct}%`);
      wpcCoach.dataset.role = 'simulator';
      wpcCoachAvatar.innerHTML = iconHtml('simulator');
      wpcCoachKicker.textContent = `Round ${rd.round} · Step 2 VDM Simulator (39 Frames)`;
      wpcCoachLine.textContent = `Simulating: ${dirText}`;
      wpcPhaseBadge.className = 'wpc-phase-badge is-rolling';
      wpcPhaseBadge.innerHTML = `${iconHtml(adId || 'simulator')}<span>● 39F · ${rd.step_short}</span>`;
    } else if (elapsed < tLockAt) {
      // BEAT 3A: Gliding 35mm Sprocket Selector Scan (sweeps past overshoot -> pulls back to sweet spot!)
      try { if (!wpcVideo.paused) wpcVideo.pause(); } catch (_) {}
      wpcScanBracket.classList.add('visible');
      wpcScanBracket.classList.remove('is-locked');
      wpcCoach.dataset.role = 'selector';
      wpcCoachAvatar.innerHTML = iconHtml('selector');

      if (rd.accepted && rd.refined && elapsed >= tSwapFine && !hoverShownFine) {
        populateWpcFilmCells(rd, true, (f, fi) => inspectManualCandidate(rd, f, fi));
      }

      if (rd.accepted && rd.refined && elapsed < tSwapFine) {
        const subP = Math.min(1, (elapsed - tSimEnd) / Math.max(1, tSwapFine - tSimEnd));
        const col = subP < 0.7 ? (subP / 0.7) * 3.4 : 3.4 - ((subP - 0.7) / 0.3) * 1.9;
        wpcScanBracket.style.setProperty('--scan-col', col.toFixed(2));
        wpcCoachKicker.textContent = `Round ${rd.round} · Stage 1 Coarse Scan`;
        wpcCoachLine.textContent = `End frames overshoot → zooming into [F${rd.refine_bracket[0]}–F${rd.refine_bracket[1]}] (0 extra runs)…`;
      } else {
        const scanStart = (rd.accepted && rd.refined) ? tSwapFine : tSimEnd;
        const subP = Math.min(1, (elapsed - scanStart) / Math.max(1, tLockAt - scanStart));
        const winIdx = Math.max(0, hoverFilmCells.findIndex(c => c.frame.chosen || c.frame.frame_index === rd.selected_frame_idx));
        const peakCol = Math.max(winIdx, Math.min(4, winIdx + 1.35));
        const col = subP < 0.62
          ? (subP / 0.62) * peakCol
          : peakCol + (winIdx - peakCol) * (1 - Math.pow(1 - (subP - 0.62) / 0.38, 3));
        wpcScanBracket.style.setProperty('--scan-col', col.toFixed(2));
        const nearCell = hoverFilmCells[Math.min(hoverFilmCells.length - 1, Math.max(0, Math.round(col)))];
        if (nearCell) {
          wpcStill.src = nearCell.frame.src_hi || nearCell.frame.src;
          wpcStill.classList.add('visible');
          const fNum = nearCell.frame.frame_index ?? 0;
          wpcFrameCounter.textContent = `Scan ${nearCell.frame.label}`;
          wpcExtentFill.style.setProperty('--ext-pct', `${Math.round((fNum / 38) * 100)}%`);
        }
        wpcCoachKicker.textContent = rd.refined
          ? `Round ${rd.round} · Stage 2 Fine Sub-Interval [F${rd.refine_bracket[0]}–F${rd.refine_bracket[1]}]`
          : `Round ${rd.round} · Step 3 Visual Selector Scanning`;
        wpcCoachLine.textContent = 'Evaluating action extent across 35mm candidate strip…';
      }
    } else if (elapsed < tTotal) {
      // BEAT 3B: "Hold there!" Shutter Lock & Commit S_out
      if (!hoverLockFired) {
        hoverLockFired = true;
        if (rd.refined && !hoverShownFine) {
          populateWpcFilmCells(rd, true, (f, fi) => inspectManualCandidate(rd, f, fi));
        }
        applyRoundLockedVisuals(rd, states, stateOutIdx, true);
      }
    } else {
      // Advance cleanly to next round (or Voluntary Stop beat)
      mountHoverStep(hoveredIdx, hoverStepIdx + 1, { autoPlay: true });
    }

    if (myEpoch === hoverSeqEpoch) hoverSeqRaf = requestAnimationFrame(tickHoverSequencer);
  }

  function buildHoverSequencerDom(idx) {
    const z = ZONES[idx];
    const run = z.run;
    const simRounds = (run.rounds || []).filter(r => !r.is_stop);
    const states = run.states || [];

    // 1. Build Round Action Stepper Pills (compact single-row labels when >= 4 rounds so 0% text clipping!)
    wpcStepper.replaceChildren();
    hoverStepBtns = [];
    const compactStepper = simRounds.length >= 4;
    simRounds.forEach((rd, ri) => {
      const adId = inferAdapterId(rd);
      const btn = h('button', 'wpc-step-btn' + (!rd.accepted ? ' is-rejected' : ''));
      btn.type = 'button';
      const cleanShort = rd.step_short
        .replace(/\s*\(Rej\)/i, '')
        .replace(/\s*[+⇄]/g, '')
        .replace(/^Zoom In$/i, 'Zoom')
        .replace(/^Aperture$/i, 'DoF')
        .trim();
      const pillText = compactStepper
        ? (rd.accepted ? `R${rd.round} ${cleanShort}` : `R${rd.round} ✕`)
        : `R${rd.round} ${cleanShort} · ${rd.accepted ? rd.selected_label : '✕'}`;
      btn.innerHTML = `${iconHtml(adId || 'simulator')}<span>${pillText}</span>`;
      btn.title = `Round ${rd.round}: ${humanizeRoundAction(rd)} → ${rd.accepted ? rd.selected_label : 'Rejected (Keep F0)'}`;
      btn.addEventListener('click', e => {
        e.stopPropagation();
        cancelAnimationFrame(hoverSeqRaf);
        hoverSeqEpoch++;
        mountHoverStep(idx, ri, { autoPlay: true });
        if (!reducedMotion.matches) hoverSeqRaf = requestAnimationFrame(tickHoverSequencer);
      });
      wpcStepper.append(btn);
      hoverStepBtns.push(btn);
    });
    const stopBtn = h('button', 'wpc-step-btn is-stop');
    stopBtn.type = 'button';
    stopBtn.innerHTML = compactStepper ? `${iconHtml('stop')}<span>Done</span>` : `${iconHtml('stop')}<span>Stop</span>`;
    stopBtn.title = 'Voluntary Planner Stop & Final Committed Portrait';
    stopBtn.addEventListener('click', e => {
      e.stopPropagation();
      cancelAnimationFrame(hoverSeqRaf);
      hoverSeqEpoch++;
      mountHoverStep(idx, simRounds.length, { autoPlay: false });
    });
    wpcStepper.append(stopBtn);
    hoverStepBtns.push(stopBtn);

    // 2. Build Committed Photoshoot State Chain (S0 -> S1 -> S2 -> S3)
    wpcEvo.replaceChildren();
    hoverEvoBtns = [];
    states.forEach((st, si) => {
      const item = h('button', 'wpc-evo-item' + (si === 0 ? ' is-unlocked is-current' : ''));
      item.type = 'button';
      const im = h('img');
      im.src = toThumbSrc(st.src);
      im.alt = st.short_label;
      const txt = h('div', 'wpc-evo-txt');
      const shortNote = si === 0 ? 'Input' : String(st.note || st.label || '').split('·')[0].trim();
      txt.append(h('span', 'wpc-evo-s', st.short_label), h('span', 'wpc-evo-n', shortNote));
      item.append(im, txt);

      const previewState = e => {
        e.stopPropagation();
        hoverAutoPlay = false;
        cancelAnimationFrame(hoverSeqRaf);
        syncWpcPlayUi();
        try { wpcVideo.pause(); } catch (_) {}
        wpcStill.src = st.src;
        wpcStill.classList.add('visible');
        wpcHoldToast.textContent = `${st.short_label} · ${st.note || st.label}`;
        wpcHoldToast.classList.remove('is-rejected');
        wpcHoldToast.classList.add('visible');
        hoverEvoBtns.forEach((b, bi) => b.classList.toggle('is-current', bi === si));
      };
      item.addEventListener('click', previewState);
      wpcEvo.append(item);
      hoverEvoBtns.push(item);
    });
  }

  wpcPlayBtn?.addEventListener('click', e => {
    e.stopPropagation();
    if (hoveredIdx < 0) return;
    hoverAutoPlay = !hoverAutoPlay;
    syncWpcPlayUi();
    cancelAnimationFrame(hoverSeqRaf);
    hoverSeqEpoch++;
    if (hoverAutoPlay) {
      mountHoverStep(hoveredIdx, hoverStepIdx, { autoPlay: true });
      if (!reducedMotion.matches) hoverSeqRaf = requestAnimationFrame(tickHoverSequencer);
    } else {
      try { wpcVideo.pause(); } catch (_) {}
    }
  });

  wpcStage?.addEventListener('click', () => {
    if (hoveredIdx >= 0) openStudioModal(hoveredIdx, hoverStepIdx);
  });

  previewCardEl?.addEventListener('pointerenter', () => {
    clearTimeout(hoverCloseTimer);
  });
  previewCardEl?.addEventListener('pointerleave', e => {
    if (e.pointerType !== 'touch') scheduleClearHover();
  });
  wpcCloseBtn?.addEventListener('click', clearHoverPreview);
  wpcOpenBtn?.addEventListener('click', () => {
    if (hoveredIdx >= 0) openStudioModal(hoveredIdx, hoverStepIdx);
  });

  function activateHoverZone(idx) {
    clearTimeout(hoverCloseTimer);
    const z = ZONES[idx];
    if (!z || !z.run) return;

    const changed = hoveredIdx !== idx;
    hoveredIdx = idx;
    coverEl.dataset.hasHover = 'true';

    nodeEls.forEach((n, i) => n.classList.toggle('is-active', i === idx));
    rigGroups.forEach((g, i) => {
      g.classList.toggle('is-active', i === idx);
      if (i !== idx) delete g.dataset.liveAdapter;
    });
    dockEls.forEach((d, i) => d.classList.toggle('is-active', i === idx));
    if (isMobileSplit() && dockEl && dockEls[idx]) {
      const dEl = dockEls[idx];
      const targetLeft = dEl.offsetLeft - (dockEl.clientWidth - dEl.offsetWidth) * 0.5;
      dockEl.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }

    previewCardEl.dataset.side = 'right';
    previewCardEl.style.borderColor = `${z.accent}88`;
    wpcTrack.textContent = z.track === 'targeted' ? 'Targeted' : 'Open-Ended';
    wpcTrack.className = `wpc-track ${z.track}`;
    wpcCid.textContent = `Case #${z.case_id}`;
    wpcTitle.textContent = `${z.num} · ${z.zone_title}`;

    previewCardEl.classList.add('is-open');
    updateHoverPanTarget(idx);
    if (!parallaxRaf) parallaxRaf = requestAnimationFrame(tickParallax);

    if (changed) {
      cancelAnimationFrame(hoverSeqRaf);
      hoverSeqEpoch++;
      buildHoverSequencerDom(idx);
      mountHoverStep(idx, 0, { autoPlay: !reducedMotion.matches });
      if (!reducedMotion.matches) {
        hoverSeqRaf = requestAnimationFrame(tickHoverSequencer);
      }
    }
    requestAnimationFrame(updateLeaderLine);
  }

  let lastClientX = -999, lastClientY = -999;
  let movingTowardCardUntil = 0;
  window.addEventListener('pointermove', e => {
    if (hoveredIdx >= 0 && lastClientX >= 0 && e.clientX > lastClientX + 1.5) {
      movingTowardCardUntil = performance.now() + 420;
    }
    lastClientX = e.clientX;
    lastClientY = e.clientY;
  }, { passive: true });

  function isPointerInsideHoverSafeZone() {
    if (hoveredIdx < 0 || lastClientX < 0) return false;
    const cardR = previewCardEl.getBoundingClientRect();
    if (lastClientX >= cardR.left - 18 && lastClientX <= cardR.right + 18 &&
        lastClientY >= cardR.top - 18 && lastClientY <= cardR.bottom + 18) {
      return true;
    }
    const nodeEl = nodeEls[hoveredIdx];
    if (nodeEl) {
      const nr = nodeEl.getBoundingClientRect();
      // Current panned position of active hotspot
      if (lastClientX >= nr.left - 14 && lastClientX <= nr.right + 14 &&
          lastClientY >= nr.top - 14 && lastClientY <= nr.bottom + 14) {
        return true;
      }
      // Original unpanned position (so auto-panning left under a stationary pointer never drops hover)
      const unpannedLeft = nr.left - hoverPanCurX;
      const unpannedRight = nr.right - hoverPanCurX;
      if (lastClientX >= unpannedLeft - 14 && lastClientX <= unpannedRight + 14 &&
          lastClientY >= nr.top - 14 && lastClientY <= nr.bottom + 14) {
        return true;
      }
      // Transit corridor toward right-docked card while actively moving rightward
      if (performance.now() < movingTowardCardUntil &&
          lastClientX >= nr.left && lastClientX <= cardR.right &&
          lastClientY >= Math.min(nr.top, cardR.top) - 24 &&
          lastClientY <= Math.max(nr.bottom, cardR.bottom) + 24) {
        return true;
      }
    }
    const dockBtn = dockEls[hoveredIdx];
    if (dockBtn) {
      const dr = dockBtn.getBoundingClientRect();
      if (lastClientX >= dr.left - 6 && lastClientX <= dr.right + 6 &&
          lastClientY >= dr.top - 6 && lastClientY <= dr.bottom + 6) {
        return true;
      }
    }
    return false;
  }

  function scheduleClearHover() {
    if (isMobileSplit()) return;
    clearTimeout(hoverCloseTimer);
    hoverCloseTimer = setTimeout(() => {
      if (isPointerInsideHoverSafeZone()) {
        scheduleClearHover();
        return;
      }
      clearHoverPreview();
    }, 340);
  }

  function clearHoverPreview() {
    clearTimeout(hoverCloseTimer);
    cancelAnimationFrame(hoverSeqRaf);
    hoverSeqEpoch++;
    try { wpcVideo?.pause(); } catch (_) {}
    hoveredIdx = -1;
    hoverLiveMapTag = '';
    hoverPanTargetX = 0;
    if (!parallaxRaf) parallaxRaf = requestAnimationFrame(tickParallax);
    delete coverEl.dataset.hasHover;
    nodeEls.forEach(n => n.classList.remove('is-active'));
    rigGroups.forEach(g => {
      g.classList.remove('is-active');
      delete g.dataset.liveAdapter;
    });
    dockEls.forEach(d => d.classList.remove('is-active'));
    previewCardEl.classList.remove('is-open');
    if (leaderSvgEl) leaderSvgEl.replaceChildren();
  }

  /* ---------- Gentle Desktop Parallax, Smart Right-Card Pan & Drag-to-Pan ---------- */
  function centerViewportIfOverflow() {
    if (!viewportEl || !artboardEl || window.innerWidth > 900) return;
    const extraX = viewportEl.scrollWidth - viewportEl.clientWidth;
    if (extraX > 4) viewportEl.scrollLeft = extraX * 0.46;
  }

  let parallaxTargetX = 0, parallaxTargetY = 0;
  let parallaxCurX = 0, parallaxCurY = 0;
  let hoverPanTargetX = 0, hoverPanCurX = 0;
  let parallaxRaf = 0;

  function updateHoverPanTarget(idx) {
    if (idx < 0 || window.innerWidth <= 900 || !artboardEl) {
      hoverPanTargetX = 0;
      return;
    }
    const z = ZONES[idx];
    const artW = artboardEl.offsetWidth || window.innerWidth;
    const baseLeft = artboardEl.offsetLeft;
    const maxPct = Math.max(z.subj_x || 0, z.cam_x || 0) + (z.box_w || 14) * 0.42;
    const unpannedRightX = baseLeft + (maxPct / 100) * artW;
    const cardLeft = window.innerWidth - 20 - Math.min(552, window.innerWidth - 32);
    const desiredMaxX = cardLeft - 38;
    hoverPanTargetX = unpannedRightX > desiredMaxX ? (desiredMaxX - unpannedRightX) : 0;
  }

  function tickParallax() {
    parallaxRaf = 0;
    parallaxCurX += (parallaxTargetX - parallaxCurX) * 0.14;
    parallaxCurY += (parallaxTargetY - parallaxCurY) * 0.14;
    hoverPanCurX += (hoverPanTargetX - hoverPanCurX) * 0.16;
    const totalX = parallaxCurX + hoverPanCurX;
    // Snap translation to exact physical device pixels so GPU never bilinear-blurs 4K pixels
    const dpr = window.devicePixelRatio || 1;
    const qx = Math.round(totalX * dpr) / dpr;
    const qy = Math.round(parallaxCurY * dpr) / dpr;
    artboardEl.style.transform = (qx === 0 && qy === 0) ? '' : `translate(${qx}px, ${qy}px)`;
    if (hoveredIdx >= 0) updateLeaderLine();
    if (
      Math.abs(parallaxTargetX - parallaxCurX) > 0.2 ||
      Math.abs(parallaxTargetY - parallaxCurY) > 0.2 ||
      Math.abs(hoverPanTargetX - hoverPanCurX) > 0.25
    ) {
      parallaxRaf = requestAnimationFrame(tickParallax);
    }
  }

  coverEl.addEventListener('pointermove', e => {
    if (isMobileSplit() || reducedMotion.matches || coarsePointer.matches || modalEl.open) return;
    const nx = (e.clientX / Math.max(1, window.innerWidth)) - 0.5;
    const ny = (e.clientY / Math.max(1, window.innerHeight)) - 0.5;
    parallaxTargetX = -nx * 16;
    parallaxTargetY = -ny * 10;
    if (!parallaxRaf) parallaxRaf = requestAnimationFrame(tickParallax);
  });

  // Drag-to-pan on narrow screens where world-viewport overflows horizontally
  let panDrag = null;
  viewportEl?.addEventListener('pointerdown', e => {
    if (isMobileSplit() || e.target.closest('button, a, .world-preview-card')) return;
    if (coarsePointer.matches && hoveredIdx >= 0) clearHoverPreview();
    panDrag = { x: e.clientX, scrollLeft: viewportEl.scrollLeft };
  });
  window.addEventListener('pointermove', e => {
    if (!panDrag || !viewportEl) return;
    viewportEl.scrollLeft = panDrag.scrollLeft - (e.clientX - panDrag.x);
    if (hoveredIdx >= 0) updateLeaderLine();
  });
  window.addEventListener('pointerup', () => { panDrag = null; });
  viewportEl?.addEventListener('scroll', () => {
    if (hoveredIdx >= 0) updateLeaderLine();
  }, { passive: true });
  window.addEventListener('resize', () => {
    if (isMobileSplit()) {
      parallaxTargetX = 0;
      parallaxTargetY = 0;
      hoverPanTargetX = 0;
      artboardEl.style.transform = '';
      if (document.body.classList.contains('in-studio-cover') && hoveredIdx < 0) {
        activateHoverZone(1);
      }
      return;
    }
    if (hoveredIdx >= 0) {
      updateHoverPanTarget(hoveredIdx);
      if (!parallaxRaf) parallaxRaf = requestAnimationFrame(tickParallax);
      updateLeaderLine();
    }
  });

  /* ==========================================================================
     4. CANONICAL PROJECT-PAGE WALKTHROUGH STUDIO MODAL (1:1 WITH #sec-runs)
     ========================================================================== */
  let modalZoneIdx = 1; // default #01080
  let activeModalStudio = null;

  function destroyModalStudio() {
    if (activeModalStudio && typeof activeModalStudio.cleanup === 'function') {
      activeModalStudio.cleanup();
    }
    activeModalStudio = null;
  }

  function openStudioModal(zoneIdx, initialStepIdx = 0) {
    clearHoverPreview();
    destroyModalStudio();

    modalZoneIdx = ((zoneIdx % ZONES.length) + ZONES.length) % ZONES.length;
    const runs = ZONES.map(z => z.run).filter(Boolean);
    if (!runs.length || typeof window.mountRunsStudio !== 'function') return;

    const shell = h('div', 'stm-canonical-shell');

    // 1. Canonical Project-Page Header Bar
    const head = h('div', 'stm-canonical-head');
    const titleWrap = h('div', 'stm-canonical-title-wrap');
    const modBadge = h('span', 'module-badge mod-full');
    modBadge.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M3.26416 12.5C3.52329 17.0998 7.33543 20.75 12.0001 20.75C16.8326 20.75 20.7501 16.8325 20.7501 12C20.7501 7.16751 16.8326 3.25 12.0001 3.25C8.41206 3.25 5.32841 5.40967 3.97819 8.5M3.50011 4.5V8.5H7.50011M12.0001 8V12L14.5001 14.5"/>' +
      '</svg><span>End-to-End Pipeline &middot; Planner + Simulator + Selector</span>';
    const titleH3 = h('h3', 'stm-canonical-title', 'Interactive Multi-Round Reshooting Walkthroughs');
    titleWrap.append(modBadge, titleH3);

    const actions = h('div', 'stm-canonical-actions');
    const paperBtn = h('button', 'stm-canonical-btn', 'Full Paper Page ↓');
    paperBtn.type = 'button';
    paperBtn.addEventListener('click', () => {
      const curIdx = activeModalStudio ? activeModalStudio.getRunIdx() : modalZoneIdx;
      const curRun = ZONES[curIdx]?.run;
      const cid = curRun ? curRun.case_id : '';
      const hasFullWalkthrough = ['01080', '05900', '05541'].includes(cid);
      enterPaperMode({
        targetHash: '#sec-runs',
        pushHistory: true,
        selectRunCaseId: hasFullWalkthrough ? cid : '',
      });
    });

    const closeBtn = h('button', 'stm-canonical-btn primary-close', '✕ Back to Cover');
    closeBtn.type = 'button';
    closeBtn.addEventListener('click', () => modalEl.close());
    actions.append(paperBtn, closeBtn);
    head.append(titleWrap, actions);

    // 2. Canonical Project-Page Walkthrough Body (#runs-tabs + #runs-stage 1:1 mount)
    const body = h('div', 'stm-canonical-body');
    const modalTabsEl = h('div', 'tab-bar');
    modalTabsEl.setAttribute('role', 'tablist');
    modalTabsEl.setAttribute('aria-label', 'Select photoshoot scene');
    const modalStageEl = h('div');
    body.append(modalTabsEl, modalStageEl);

    shell.append(head, body);
    modalEl.replaceChildren(shell);

    // Show modal BEFORE mounting so .run-step-indicator measures live DOM dimensions
    if (!modalEl.open) modalEl.showModal();

    activeModalStudio = window.mountRunsStudio({
      tabs: modalTabsEl,
      stage: modalStageEl,
      runs,
      initialIdx: modalZoneIdx,
      initialStepIdx: Math.max(0, initialStepIdx || 0),
      useViewportObserver: false,
      formatTab: (r, i) => ({
        code: `${ZONES[i].num} · ${r.case_id}`,
        title: ZONES[i].dock_label || ZONES[i].zone_title,
      }),
    });
    requestAnimationFrame(() => {
      const activeTab = modalTabsEl.children[modalZoneIdx];
      if (activeTab && modalTabsEl.scrollWidth > modalTabsEl.clientWidth) {
        const left = activeTab.offsetLeft - (modalTabsEl.clientWidth - activeTab.offsetWidth) * 0.5;
        modalTabsEl.scrollTo({ left: Math.max(0, left), behavior: 'auto' });
      }
    });
  }

  modalEl.addEventListener('close', () => {
    destroyModalStudio();
  });
  modalEl.addEventListener('click', e => {
    if (e.target === modalEl) modalEl.close();
  });

  /* ---------- Keyboard Shortcuts (← / → scenes on cover or modal) ---------- */
  window.addEventListener('keydown', e => {
    if (e.target.matches('input, textarea, select')) return;
    if (modalEl.open) {
      if (e.key === 'ArrowLeft' && e.altKey) {
        e.preventDefault();
        const cur = activeModalStudio ? activeModalStudio.getRunIdx() : modalZoneIdx;
        openStudioModal((cur - 1 + ZONES.length) % ZONES.length, 0);
      } else if (e.key === 'ArrowRight' && e.altKey) {
        e.preventDefault();
        const cur = activeModalStudio ? activeModalStudio.getRunIdx() : modalZoneIdx;
        openStudioModal((cur + 1) % ZONES.length, 0);
      }
      return;
    }
    if (!document.body.classList.contains('in-studio-cover')) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = hoveredIdx < 0 ? 1 : (hoveredIdx + 1) % ZONES.length;
      activateHoverZone(next);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = hoveredIdx <= 0 ? ZONES.length - 1 : hoveredIdx - 1;
      activateHoverZone(prev);
    } else if (e.key === 'Enter' && hoveredIdx >= 0) {
      e.preventDefault();
      openStudioModal(hoveredIdx);
    } else if (e.key === 'Escape' && hoveredIdx >= 0) {
      clearHoverPreview();
    }
  });

  /* ---------- Initialize ---------- */
  buildWorldScene();
  if (isDeepPaperHash(window.location.hash)) {
    enterPaperMode({ targetHash: window.location.hash, pushHistory: false });
  } else {
    enterCoverMode({ pushHistory: false });
  }
})();
