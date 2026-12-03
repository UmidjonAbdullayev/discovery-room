/* Draws a student's portrait card onto a 1080x1350 canvas (used for PNG download). */
(function (global) {
  'use strict';

  function seeded(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; };
  }

  function wrap(ctx, text, maxW) {
    const words = text.split(/\s+/), lines = [];
    let line = '';
    for (const w of words) {
      const t = line ? line + ' ' + w : w;
      if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t;
    }
    if (line) lines.push(line);
    return lines;
  }

  function loadImg(src) {
    return new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = src; });
  }

  async function drawCard(sub) {
    try { await Promise.all(['700 80px Cinzel', 'italic 40px "Cormorant Garamond"', '600 40px Inter', '400 30px Inter']
      .map(f => document.fonts.load(f))); } catch (e) { /* fonts optional */ }
    const W = 1080, H = 1350, c = document.createElement('canvas');
    c.width = W; c.height = H;
    const ctx = c.getContext('2d');
    const color = sub.color || (global.Discovery.RESULTS[sub.personality] || {}).color || '#e9c46a';
    const emblem = sub.emblem || (global.Discovery.RESULTS[sub.personality] || {}).emblem || 'star';

    // Background
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#1a0f3d'); bg.addColorStop(.55, '#0f1030'); bg.addColorStop(1, '#090b1f');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const glow = ctx.createRadialGradient(W / 2, 330, 10, W / 2, 330, 520);
    glow.addColorStop(0, color + '55'); glow.addColorStop(1, color + '00');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
    const rnd = seeded(sub.full_name + sub.personality);
    for (let i = 0; i < 90; i++) {
      ctx.globalAlpha = .25 + rnd() * .6; ctx.fillStyle = rnd() > .8 ? '#e9c46a' : '#ffffff';
      ctx.beginPath(); ctx.arc(rnd() * W, rnd() * H, rnd() * 1.8 + .3, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Frame
    ctx.strokeStyle = '#e9c46a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(36, 36, W - 72, H - 72, 28); ctx.stroke();
    ctx.globalAlpha = .45; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(52, 52, W - 104, H - 104, 20); ctx.stroke();
    ctx.globalAlpha = 1;
    [[36, 36], [W - 36, 36], [36, H - 36], [W - 36, H - 36]].forEach(([x, y]) => {
      ctx.fillStyle = '#e9c46a'; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4);
      ctx.fillRect(-9, -9, 18, 18); ctx.restore();
    });

    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#e9c46a'; ctx.font = '600 26px Cinzel, serif';
    ctx.letterSpacing = '10px';
    ctx.fillText('THE DISCOVERY ROOM', W / 2, 120);
    ctx.letterSpacing = '0px';

    // Emblem
    const svg = global.Discovery.emblemSVG(emblem, color, 600);
    try {
      const im = await loadImg('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg));
      ctx.drawImage(im, W / 2 - 150, 150, 300, 300);
    } catch (e) { /* skip emblem */ }

    // Personality word
    let size = 132;
    ctx.font = `700 ${size}px Cinzel, serif`;
    while (ctx.measureText(sub.personality.toUpperCase()).width > W - 200 && size > 60) {
      size -= 4; ctx.font = `700 ${size}px Cinzel, serif`;
    }
    const wg = ctx.createLinearGradient(0, 480, 0, 600);
    wg.addColorStop(0, '#fff3c4'); wg.addColorStop(1, '#e9c46a');
    ctx.fillStyle = wg; ctx.shadowColor = color; ctx.shadowBlur = 40;
    ctx.fillText(sub.personality.toUpperCase(), W / 2, 590);
    ctx.shadowBlur = 0;

    ctx.fillStyle = color; ctx.font = 'italic 600 50px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(sub.personality_title, W / 2, 656);

    // ornament
    ctx.strokeStyle = '#e9c46a'; ctx.lineWidth = 2; ctx.globalAlpha = .7;
    ctx.beginPath(); ctx.moveTo(W / 2 - 200, 700); ctx.lineTo(W / 2 - 20, 700); ctx.moveTo(W / 2 + 20, 700); ctx.lineTo(W / 2 + 200, 700); ctx.stroke();
    ctx.globalAlpha = 1; ctx.fillStyle = '#e9c46a';
    ctx.save(); ctx.translate(W / 2, 700); ctx.rotate(Math.PI / 4); ctx.fillRect(-7, -7, 14, 14); ctx.restore();

    // Identity
    ctx.fillStyle = '#ffffff'; ctx.font = '600 50px Inter, sans-serif';
    let y = 780;
    ctx.fillText(sub.full_name, W / 2, y);
    y += 46; ctx.fillStyle = '#b7b9d9'; ctx.font = '400 28px Inter, sans-serif';
    ctx.fillText(`${sub.school}  ·  ${sub.grade}`, W / 2, y);
    if (sub.dream_university) {
      y += 42; ctx.fillStyle = '#e9c46a'; ctx.font = '500 28px Inter, sans-serif';
      ctx.fillText(`Dream university: ${sub.dream_university}`, W / 2, y);
    }

    // Description
    y += 66; ctx.fillStyle = '#e4e4f4'; ctx.font = '400 29px Inter, sans-serif';
    const dl = wrap(ctx, sub.description, W - 220);
    dl.forEach(l => { ctx.fillText(l, W / 2, y); y += 42; });

    // Quote
    y += 22; ctx.fillStyle = '#d9c9ff'; ctx.font = 'italic 500 34px "Cormorant Garamond", Georgia, serif';
    const ql = wrap(ctx, `“${sub.quote}”`, W - 260);
    ql.forEach(l => { ctx.fillText(l, W / 2, y); y += 40; });
    ctx.fillStyle = '#9a9cc0'; ctx.font = '500 22px Inter, sans-serif';
    ctx.fillText(`— ${sub.quote_author}`, W / 2, y + 4);

    ctx.fillStyle = '#7d7fa8'; ctx.font = 'italic 26px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Every mind has its own story.', W / 2, H - 84);
    return c;
  }

  async function downloadCard(sub) {
    const c = await drawCard(sub);
    const url = c.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url; a.download = `discovery-room-${(sub.full_name || 'portrait').replace(/[^a-z0-9]+/gi, '-').toLowerCase()}.png`;
    document.body.appendChild(a); a.click(); a.remove();
    return url;
  }

  global.Card = { drawCard, downloadCard };
})(window);
