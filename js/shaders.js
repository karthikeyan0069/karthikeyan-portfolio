/**
 * Custom GLSL Shaders for Karthikeyan V. — The Immersive 3D Universe (V13)
 * - Atmospheric Sky Dome: morphs seamlessly across all 10 world zones
 * - Bokeh Particle Field: GPU-driven ambient dust & energy motes reacting to travel speed
 * - Energy Portal Vortex: animated radial shader for NOVAA STUDY & Contact Portal
 * - Hologram Scanline: subtle futuristic shimmer for holographic displays
 */
window.UniverseShaders = (function () {
  'use strict';

  const skyVertex = /* glsl */ `
    varying vec3 vWorldPos;
    void main() {
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `;

  const skyFragment = /* glsl */ `
    uniform float uTime;
    uniform vec3 uZenith;
    uniform vec3 uMid;
    uniform vec3 uHorizon;
    varying vec3 vWorldPos;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      for (int i = 0; i < 4; i++) {
        v += a * noise(p);
        p *= 2.04;
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec3 dir = normalize(vWorldPos);
      float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);
      vec2 uv = dir.xz / (abs(dir.y) + 0.45) * 0.55 + vec2(uTime * 0.012, -uTime * 0.008);
      float aurora = fbm(uv + vec2(fbm(uv * 1.4)));

      vec3 col = mix(uHorizon, uMid, smoothstep(0.15, 0.58, h));
      col = mix(col, uZenith, smoothstep(0.52, 0.95, h));
      col += uHorizon * smoothstep(0.45, 0.9, aurora) * 0.22 * smoothstep(0.05, 0.6, h);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const particleVertex = /* glsl */ `
    attribute float aScale;
    attribute float aPhase;
    attribute vec3 aColor;
    uniform float uTime;
    uniform float uPixelRatio;
    uniform float uVelocity;
    varying vec3 vColor;
    varying float vAlpha;

    void main() {
      vColor = aColor;
      vec3 pos = position;
      pos.y += sin(uTime * 0.55 + aPhase) * 0.38;
      pos.x += cos(uTime * 0.35 + aPhase * 1.2) * 0.28;
      pos.z += uVelocity * 1.4;

      vec4 mv = modelViewMatrix * vec4(pos, 1.0);
      gl_Position = projectionMatrix * mv;

      float dist = max(1.0, -mv.z);
      gl_PointSize = clamp(aScale * uPixelRatio * (115.0 / dist), 1.5, 22.0);
      vAlpha = smoothstep(130.0, 10.0, dist) * (0.42 + 0.32 * sin(uTime * 1.4 + aPhase));
    }
  `;

  const particleFragment = /* glsl */ `
    varying vec3 vColor;
    varying float vAlpha;

    void main() {
      float d = length(gl_PointCoord - vec2(0.5));
      if (d > 0.5) discard;
      float glow = pow(1.0 - d * 2.0, 2.3);
      gl_FragColor = vec4(vColor, glow * vAlpha);
    }
  `;

  const portalVertex = /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const portalFragment = /* glsl */ `
    uniform float uTime;
    uniform vec3 uInner;
    uniform vec3 uOuter;
    varying vec2 vUv;

    void main() {
      vec2 p = vUv * 2.0 - 1.0;
      float r = length(p);
      float a = atan(p.y, p.x);

      float spiral = sin(a * 6.0 - uTime * 2.6 + r * 10.0) * 0.5 + 0.5;
      float pulse = sin(r * 16.0 - uTime * 3.4) * 0.5 + 0.5;
      float core = smoothstep(1.0, 0.04, r);
      float rim = smoothstep(1.0, 0.72, r);

      vec3 col = mix(uOuter, uInner, core * 0.7 + spiral * 0.3);
      col += uInner * pulse * 0.25 * core;
      gl_FragColor = vec4(col, rim * (0.38 + 0.55 * core));
    }
  `;

  return {
    skyVertex,
    skyFragment,
    particleVertex,
    particleFragment,
    portalVertex,
    portalFragment
  };
})();
