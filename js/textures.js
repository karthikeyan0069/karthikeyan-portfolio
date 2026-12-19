/**
 * Procedural CanvasTexture Generator for Karthikeyan V. — Living 3D Universe (V14)
 * Generates crisp architectural LED banners, holographic skill screens,
 * project museum previews, NOVAA HQ department signage, and portrait fallback states.
 */
window.UniverseTextures = (function () {
  'use strict';

  function wrapLines(ctx, text, maxWidth) {
    const words = String(text || '').split(' ');
    const lines = [];
    let current = '';
    for (let i = 0; i < words.length; i++) {
      const test = current ? current + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = words[i];
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function makeTexture(THREE, width, height, drawFn) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    drawFn(ctx, width, height);
    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 4;
    if ('colorSpace' in tex && THREE.SRGBColorSpace) {
      tex.colorSpace = THREE.SRGBColorSpace;
    } else if ('encoding' in tex && THREE.sRGBEncoding) {
      tex.encoding = THREE.sRGBEncoding;
    }
    tex.needsUpdate = true;
    return tex;
  }

  function createSignTexture(THREE, opts) {
    const bgA = opts.bgA || '#0a0f1d';
    const bgB = opts.bgB || '#151e34';
    const accent = opts.accent || '#ecc039';
    const kicker = opts.kicker || '';
    const title = opts.title || '';
    const subtitle = opts.subtitle || '';

    return makeTexture(THREE, 1024, 384, function (ctx, w, h) {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, bgA);
      grad.addColorStop(1, bgB);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(255,255,255,0.04)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 48) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 48) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      ctx.strokeStyle = accent;
      ctx.lineWidth = 6;
      ctx.strokeRect(14, 14, w - 28, h - 28);

      ctx.fillStyle = accent;
      ctx.fillRect(48, 46, 80, 6);

      if (kicker) {
        ctx.fillStyle = accent;
        ctx.font = '600 22px "JetBrains Mono", monospace';
        ctx.fillText(kicker.toUpperCase(), 144, 58);
      }

      ctx.fillStyle = '#f7f3e8';
      ctx.font = '700 62px "Space Grotesk", sans-serif';
      const tLines = wrapLines(ctx, title, w - 104);
      let y = 152;
      tLines.slice(0, 2).forEach(function (line) {
        ctx.fillText(line, 48, y);
        y += 72;
      });

      if (subtitle) {
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '500 25px "Plus Jakarta Sans", sans-serif';
        const sLines = wrapLines(ctx, subtitle, w - 104);
        sLines.slice(0, 2).forEach(function (line) {
          ctx.fillText(line, 48, y + 6);
          y += 36;
        });
      }
    });
  }

  function createScreenTexture(THREE, opts) {
    const accent = opts.accent || '#38bdf8';
    const badge = opts.badge || 'DISPLAY';
    const title = opts.title || 'MODULE';
    const body = opts.body || '';
    const tags = opts.tags || [];

    return makeTexture(THREE, 512, 660, function (ctx, w, h) {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#091020');
      grad.addColorStop(1, '#121b30');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      const rad = ctx.createRadialGradient(w * 0.8, h * 0.16, 8, w * 0.8, h * 0.16, 220);
      rad.addColorStop(0, accent + '55');
      rad.addColorStop(1, 'transparent');
      ctx.fillStyle = rad;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = accent;
      ctx.lineWidth = 4;
      ctx.strokeRect(14, 14, w - 28, h - 28);

      ctx.fillStyle = accent;
      ctx.fillRect(34, 40, 14, 14);
      ctx.font = '600 18px "JetBrains Mono", monospace';
      ctx.fillText(badge.toUpperCase(), 60, 54);

      // Stylized UI preview / data bars
      for (let b = 0; b < 7; b++) {
        const bh = 22 + ((b * 37 + title.length * 11) % 66);
        ctx.fillStyle = b % 2 === 0 ? accent + '99' : '#ecc03988';
        ctx.fillRect(38 + b * 62, 165 - bh, 42, bh);
      }
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(34, 172); ctx.lineTo(w - 34, 172); ctx.stroke();

      ctx.fillStyle = '#f7f3e8';
      ctx.font = '700 38px "Space Grotesk", sans-serif';
      const tLines = wrapLines(ctx, title, w - 68);
      let y = 236;
      tLines.slice(0, 3).forEach(function (line) {
        ctx.fillText(line, 34, y);
        y += 46;
      });

      ctx.fillStyle = '#cbd5e1';
      ctx.font = '400 21px "Plus Jakarta Sans", sans-serif';
      const bLines = wrapLines(ctx, body, w - 68);
      y += 10;
      bLines.slice(0, 6).forEach(function (line) {
        ctx.fillText(line, 34, y);
        y += 30;
      });

      let tx = 34;
      let ty = h - 88;
      ctx.font = '600 16px "JetBrains Mono", monospace';
      tags.slice(0, 4).forEach(function (tag) {
        const tw = ctx.measureText(tag).width + 22;
        if (tx + tw > w - 34) {
          tx = 34;
          ty += 34;
        }
        ctx.fillStyle = accent + '26';
        ctx.fillRect(tx, ty - 22, tw, 28);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(tx, ty - 22, tw, 28);
        ctx.fillStyle = '#f7f3e8';
        ctx.fillText(tag, tx + 11, ty - 3);
        tx += tw + 10;
      });

      ctx.fillStyle = accent;
      ctx.font = '600 15px "JetBrains Mono", monospace';
      ctx.fillText('CLICK TO INSPECT ↗', 34, h - 28);
    });
  }

  function createPortraitFallbackTexture(THREE, statusLine) {
    return makeTexture(THREE, 640, 820, function (ctx, w, h) {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#0d1220');
      grad.addColorStop(0.55, '#171d32');
      grad.addColorStop(1, '#261d0a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      const glow = ctx.createRadialGradient(w / 2, h * 0.4, 18, w / 2, h * 0.4, 270);
      glow.addColorStop(0, 'rgba(236, 192, 57, 0.42)');
      glow.addColorStop(0.58, 'rgba(56, 189, 248, 0.14)');
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(236, 192, 57, 0.6)';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(w / 2, h * 0.4, 144, 0, Math.PI * 2); ctx.stroke();

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
      ctx.lineWidth = 2;
      ctx.setLineDash([12, 10]);
      ctx.beginPath(); ctx.arc(w / 2, h * 0.4, 176, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#ffe17d';
      ctx.font = '700 128px "Space Grotesk", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('KV', w / 2, h * 0.45);

      ctx.fillStyle = '#f7f3e8';
      ctx.font = '700 36px "Space Grotesk", sans-serif';
      ctx.fillText('KARTHIKEYAN V.', w / 2, h * 0.71);

      ctx.fillStyle = '#ecc039';
      ctx.font = '600 17px "JetBrains Mono", monospace';
      ctx.fillText('AI & ML · DEVELOPER · DESIGNER · FOUNDER', w / 2, h * 0.77);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '500 16px "Plus Jakarta Sans", sans-serif';
      const lines = wrapLines(ctx, statusLine || 'Place your photo at assets/portrait.jpg or click Load Portrait Photo', w - 90);
      let y = h * 0.85;
      lines.slice(0, 2).forEach(function (l) {
        ctx.fillText(l, w / 2, y);
        y += 26;
      });
      ctx.textAlign = 'left';
    });
  }

  return {
    createSignTexture,
    createScreenTexture,
    createPortraitFallbackTexture
  };
})();
