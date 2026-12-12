// The two samplers come from the local bundle, including in file: and sandbox
// previews. The panoramic image stays on its own, unfiltered layer.
(() => {
  'use strict';

  const vertex = `#version 300 es
    out vec2 uv;
    void main() {
      vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
      gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
      uv = vec2(p.x, 1.0 - p.y);
    }`;

  const fragment = `#version 300 es
    precision highp float;
    uniform sampler2D field;
    uniform sampler2D lake;
    uniform vec4 bounds;
    uniform float time;
    uniform vec3 touch;
    in vec2 uv;
    out vec4 pixel;

    float hash(vec2 p) {
      vec3 f = fract(p.xyx * vec3(.1031, .1030, .0973));
      f += dot(f, f.yzx + 33.33);
      return fract((f.x + f.y) * f.z);
    }

    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
                 mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y);
    }

    // A gust travels across the grove and continues over the lake.
    float gust(vec2 p) {
      float t = time - dot(p, vec2(.0072, .0022));
      return .5 + .5 * sin(1.57*t + .85*sin(.81*t));
    }

    // Radial slope of a short wave packet, measured on the lake plane.
    vec2 drop(vec2 p, float age) {
      if (age < 0.0 || age > 3.1) return vec2(0.);
      vec2 v = p * vec2(1., 2.45);
      float r = length(v);
      float d = r - 32.*age;
      float fade = smoothstep(0.,.2,age) * (1.-smoothstep(.2,3.1,age));
      float envelope = 1.-smoothstep(1., 13.+age*3., abs(d));
      return v/max(1.,r) * sin(d*.8+age) * envelope * fade;
    }

    vec4 lakeSurface(vec2 p, vec2 st, vec4 base) {
      // Long wind waves and shorter cross waves travel at different speeds.
      // The oblique view foreshortens the far end of the pond.
      float nearBank = smoothstep(754.,1080.,p.y);
      vec2 q = p - vec2(1280.,875.);
      q.y *= 2.45 - .002*q.y;
      float wind = gust(p);
      float drift = noise(q*.019 - time*vec2(.19,.14));
      float a = dot(q,vec2(.038,.102)) - time*1.67 + drift*3.2;
      float b = dot(q,vec2(-.069,.217)) + time*2.36 + sin(a)*.74 - drift;
      float c = dot(q,vec2(.091,.415)) - time*3.43 + sin(b)*.91 + drift*4.;
      float grain = noise(q*vec2(.083,.159) - vec2(.64*time,drift+.8*time));
      vec2 slope = vec2(.21,.41)*cos(a) + vec2(-.24,.38)*cos(b)
                 + vec2(.084,.24)*cos(c) + (grain-.5)*vec2(.34,.54);
      slope *= .84+.49*wind;
      // A pair of occasional drops in the reeds. Only this shader branch
      // receives pointer impulses. They perturb normals just like the wind.
      vec2 pulse = drop(p-touch.xy,time-touch.z)
                 + .46*drop(p-vec2(1212.,921.),mod(time+2.7,10.8))
                 + .38*drop(p-vec2(1381.,848.),mod(time+8.1,13.6));
      slope += pulse * 1.22;

      vec3 n = normalize(vec3(slope * vec2(.15,.169),1.));
      vec3 eye = normalize(vec3(.06,1.,.43+.29*nearBank));
      vec3 ray = reflect(-eye,n);
      // Sample the reflected reeds, figure and sky at the offset induced by
      // each facet normal. At the shoreline the excursion falls to zero.
      vec2 offset = (ray.xy+eye.xy)*vec2(45.,18.) * base.a;
      vec4 reflection = textureLod(lake,st+offset/bounds.zw,0.);
      vec3 col = mix(base.rgb,reflection.rgb,.96*reflection.a);
      float cosTheta = clamp(dot(eye,n),0.,1.);
      float fresnel = pow(1.-cosTheta,5.) - pow(1.-eye.z,5.);
      float luster = -.046*slope.y + fresnel*.58;
      col += luster*vec3(.81,.95,1.) + .026*(grain-.5);
      vec3 sun = normalize(vec3(-.025,-1.,.27));
      float glint = pow(max(0.,dot(ray,sun)),340.)*smoothstep(.44,.92,grain);
      col = mix(col,vec3(1.,.98,.82),.64*glint);
      return vec4(clamp(col,0.,1.)*base.a,base.a);
    }

    // Premultiplied color for independent light and shadow on the static art.
    vec4 illuminate(float amount, float white, float coverage) {
      float a = min(abs(amount), .42);
      vec3 tint = amount > 0.0 ? vec3(.88, .99, 1.) : vec3(.018, .105, .145);
      return mix(vec4(tint * a, a), vec4(1., .994, .958, 1.), clamp(white, 0., .89)) * coverage;
    }

    void main() {
      vec2 p = uv * vec2(2048.0, 1152.0);
      vec3 mask = texture(field, uv).rgb;
      vec2 st = (p-bounds.xy)/bounds.zw;
      if (all(greaterThanEqual(st,vec2(0.))) && all(lessThan(st,vec2(1.)))) {
        vec4 base = textureLod(lake,st,0.);
        if (base.a > .0) { pixel = lakeSurface(p,st,base); return; }
      }
      if (mask.r < .01) {
        // Gusts change the light caught by the leaves. No UV displacement.
        if (mask.b < .04) { pixel = vec4(0.); return; }
        float air = noise(p * vec2(.019,.037) - time * vec2(.42,.08));
        float shade = noise(p * .073 + vec2(air * 2.3 - time * .78, air));
        float lit = (.74 * air + .56 * shade - .65 + .16*(gust(p)-.5)) * mask.b;
        vec3 tone = lit > 0.0 ? vec3(1.,.83,.40) : vec3(.04,.09,.12);
        float a = abs(lit) * .28;
        pixel = vec4(tone * a, a);
        return;
      }

      float depth = mix(.32, 1.0, smoothstep(115.0, 550.0, p.y));
      float t = time;
      vec2 q = p * vec2(1.0, 2.35);
      // Dispersive ripples, two intersecting swells and the small facets
      // which catch the light on their windward slopes.
      float curl = noise(q * .021 + vec2(.27, -.2) * t);
      float a = dot(q, vec2(.035, .057)) + t * 1.34 + 3.8 * curl;
      float b = dot(q, vec2(-.064, .128)) - t * 1.97 + 1.2 * sin(a);
      float c = dot(q, vec2(.11, .29)) + t * 2.85 + .86 * sin(b) + 4.0 * curl;
      float fine = noise(q * vec2(.16,.23) + vec2(curl - t * .74, t * 1.08));
      vec2 slope = vec2(.35, .73)*cos(a) + vec2(-.36, .51)*cos(b)
                 + vec2(.13, .31)*cos(c) + (fine - .5)*vec2(.64,1.18);
      float sparkle = smoothstep(1.03, 1.73, slope.y + .36 * slope.x)
                    * smoothstep(.32, .87, fine);
      float sheen = (.058*slope.y + .09*(fine-.49) + .037*sin(a)) * depth;
      float white = (.22 + .59*depth) * sparkle;
      if (mask.g > .01) {
        // The distance field follows the wet rock edges, including offshore
        // rocks. The crest breaks, fans out and drains between successive waves.
        float d = (1.0-mask.g) * 72.0;
        float cycle = time * 1.57 + dot(p, vec2(.018,.031)) + 1.8*curl;
        float surge = .5 + .5*sin(cycle);
        float face = 7.0 + 32.0 * surge + 8.0 * (curl-.5);
        vec2 surf = mat2(.8,.6,-.6,.8) * q;
        float streak = noise(surf * .108 + vec2(time*.72, .83*sin(cycle)));
        float bubbles = noise(surf * .32 + vec2(.7*time, -1.35*time));
        float edge = d - face + 11.0 * (streak - .5) + 4.0 * (bubbles - .5);
        float lace = 1.0 - smoothstep(.6, 5.0 + 6.0*streak, abs(edge));
        float wash = (1.0-smoothstep(-6., 3., edge))*smoothstep(.28,.84,bubbles+streak*.2);
        float cove = 1.0 - smoothstep(26.0, 63.0, length((p-vec2(1591.,615.))*vec2(.93,1.52)));
        white += ((.23+.55*streak)*lace + .33*wash*(.35+.65*surge)) * (1.0-.44*cove);
        sheen -= .13 * (1.0 - smoothstep(0., 12., abs(edge-9.)));
      }
      pixel = illuminate(sheen, white, smoothstep(.03,.98,mask.r));
    }`;

  window.createCoastLight = (canvas, {field,lake,bounds}) => {
    const gl = canvas.getContext('webgl2', {
      alpha: true, antialias: false, depth: false, powerPreference: 'low-power'
    });
    if (!gl) return null;
    const program = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    for (const [unit,name,image] of [[0,'field',field],[1,'lake',lake]]) {
      gl.activeTexture(gl.TEXTURE0+unit);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.uniform1i(gl.getUniformLocation(program,name),unit);
      if (gl.getError() !== gl.NO_ERROR) throw Error('Cannot load '+name);
    }
    gl.uniform4fv(gl.getUniformLocation(program,'bounds'),bounds);
    const clock = gl.getUniformLocation(program, 'time');
    const contact = gl.getUniformLocation(program, 'touch');
    return (seconds, touch) => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(clock, seconds);
      gl.uniform3fv(contact, touch);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
  };
})();
