/* Line-art icons for answer cards and illustrated scenes for each question. */
(function (global) {
  'use strict';
  const I = {
    feather: '<path d="M20 4c-6 0-12 5-13 12l-3 4"/><path d="M7 16c4 0 9-2 11-8"/><path d="M10 13h5"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    quill: '<path d="M4 20h9"/><path d="M15 4l5 5-9 9H6v-5z"/><path d="M13 6l5 5"/>',
    people: '<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20c0-4 3-6 6-6s6 2 6 6"/><path d="M14 15c3-1 7 0 8 5"/>',
    hourglass: '<path d="M6 3h12M6 21h12"/><path d="M7 3c0 6 10 6 10 9s-10 3-10 9"/><path d="M17 3c0 6-10 6-10 9s10 3 10 9"/>',
    scales: '<path d="M12 3v18M7 21h10M4 7h16"/><path d="M4 7l-3 6h6zM20 7l-3 6h6z"/>',
    spark: '<path d="M12 2l2 7 7 3-7 3-2 7-2-7-7-3 7-3z"/>',
    hammer: '<path d="M14 6l4 4M3 21l9-9"/><path d="M12 4l6-1 3 3-1 6-3-3-6 0z"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-2 0-3 4 0 5-1 2-3 2-4c0-4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
    heart: '<path d="M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    flame: '<path d="M12 2c2 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-5 3-7 1 2 2 3 3 3 0-3-1-5 0-7z"/>',
    blocks: '<rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/><rect x="8" y="3" width="8" height="8" rx="1"/>',
    key: '<circle cx="8" cy="8" r="5"/><path d="M12 12l9 9M17 17l2-2M19 19l2-2"/>',
    moon: '<path d="M20 15A8 8 0 1 1 9 4a7 7 0 0 0 11 11z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    chess: '<path d="M8 21h9M9 18h7l-1-6c2-1 2-4 0-6-1-2-4-3-6-1L7 8l2 2 2-1-3 5z"/>',
    shield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    crown: '<path d="M3 18h18M4 17l-1-10 5 4 4-7 4 7 5-4-1 10z"/>',
    lens: '<circle cx="10" cy="10" r="6"/><path d="M15 15l6 6"/><path d="M7 10a3 3 0 0 1 3-3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
    rocket: '<path d="M12 2c4 3 5 8 3 13H9C7 10 8 5 12 2z"/><circle cx="12" cy="9" r="1.5"/><path d="M9 15l-3 3 1-5M15 15l3 3-1-5M10 18l2 4 2-4"/>',
    star: '<path d="M12 3l2.6 5.6 6 .6-4.5 4 1.3 6L12 16l-5.4 3.2 1.3-6-4.5-4 6-.6z"/>'
  };
  function icon(name, size) {
    return `<svg viewBox="0 0 24 24" width="${size || 28}" height="${size || 28}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[name] || ''}</svg>`;
  }

  const G = '#e9c46a', P = '#9b7bff', B = '#5bc8ff';
  const S = {
    library: `<g stroke="${G}" stroke-width="2" fill="none">
      <path d="M40 150V60a60 60 0 0 1 120 0v90"/><path d="M60 150V66a40 40 0 0 1 80 0v84"/>
      ${[0,1,2,3,4].map(i=>`<rect x="${66+i*14}" y="${96-(i%2)*8}" width="10" height="${40+(i%2)*8}" rx="2" stroke="${i%2?P:B}"/>`).join('')}
      <rect x="118" y="72" width="10" height="34" rx="2" transform="rotate(18 123 89)" stroke="${G}"/>
      <path d="M20 150h160"/></g>
      <g fill="${G}"><circle cx="30" cy="40" r="2"/><circle cx="172" cy="30" r="1.5"/><circle cx="150" cy="20" r="1"/></g>`,
    bridge: `<g stroke="${G}" stroke-width="2" fill="none">
      <path d="M20 130h40M140 130h40"/><path d="M50 130 Q100 80 150 130" stroke="${B}"/>
      ${[0,1,2,3,4,5].map(i=>`<path d="M${62+i*15} ${119-Math.sin((i+.5)/6*Math.PI)*22}V130" stroke="${P}"/>`).join('')}
      <rect x="84" y="82" width="34" height="12" rx="2"/><circle cx="160" cy="44" r="18"/><path d="M160 32v12l8 6"/></g>`,
    city: `<g stroke="${G}" stroke-width="2" fill="none">
      <path d="M10 150h180"/><rect x="24" y="80" width="30" height="70" stroke="${P}"/><rect x="62" y="56" width="26" height="94" stroke="${B}"/>
      <rect x="96" y="90" width="36" height="60" stroke="${P}"/><rect x="140" y="66" width="34" height="84" stroke="${B}"/>
      <path d="M30 96h6M42 96h6M30 112h6M42 112h6M68 72h4M78 72h4M68 88h4M78 88h4M146 80h6M160 80h6M146 96h6M160 96h6"/>
      <path d="M150 30a14 14 0 1 0 14 22 11 11 0 0 1-14-22z" fill="${G}" stroke="none"/></g>`,
    board: `<g stroke="${G}" stroke-width="2" fill="none">
      <rect x="22" y="30" width="156" height="96" rx="6"/><path d="M60 146l14-20M140 146l-14-20"/>
      <path d="M40 62c10-14 22 14 32 0M84 58h20M94 48v20M118 62h28M118 72h20" stroke="${B}"/>
      <path d="M40 96h36M86 90l10 12 18-22" stroke="${P}"/><text x="140" y="104" font-size="26" fill="${G}" stroke="none" font-family="serif">?</text></g>`,
    app: `<g stroke="${G}" stroke-width="2" fill="none">
      <rect x="70" y="22" width="60" height="118" rx="12"/><path d="M92 30h16"/><circle cx="100" cy="128" r="4"/>
      <path d="M86 84a14 14 0 0 1 28 0c0 10-8 10-8 18h-12c0-8-8-8-8-18z" stroke="${P}"/><path d="M95 108h10" stroke="${P}"/>
      <path d="M100 52v14M90 58l20 0" stroke="${B}"/>
      <path d="M40 60l8-8M160 60l-8-8M36 92h10M154 92h10" stroke="${B}"/></g>`,
    headline: `<g stroke="${G}" stroke-width="2" fill="none">
      <path d="M30 40h140v100H40a10 10 0 0 1-10-10z"/><path d="M170 60h10v70a10 10 0 0 1-10 10"/>
      <path d="M46 58h108" stroke-width="5" stroke="${P}"/><path d="M46 74h108M46 86h50M46 98h50M46 110h50M46 122h50" stroke-width="1.5"/>
      <rect x="106" y="86" width="48" height="40" stroke="${B}"/><path d="M112 120l12-14 8 8 6-6 10 12" stroke="${B}"/></g>`
  };
  function scene(name) {
    return `<svg viewBox="0 0 200 160" class="scene-svg" aria-hidden="true">${S[name] || ''}</svg>`;
  }
  global.Art = { icon, scene };
})(window);
