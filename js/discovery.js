/* The Discovery Room – quiz content, scoring and result generation.
   Shared by the student app and the teacher dashboard.
   Scoring is fully deterministic: the same answers always give the same result. */
(function (global) {
  'use strict';

  const TRAITS = ['Creative', 'Analytical', 'Curious', 'Ambitious', 'Strategic', 'Resilient',
    'Imaginative', 'Observant', 'Adventurous', 'Determined', 'Empathetic', 'Independent'];

  // Each answer gives 2 points to one trait and 1 point to another.
  // Across the 12 answers every trait is the 2-point trait exactly once and the
  // 1-point trait exactly once, so every result is equally reachable.
  const QUESTIONS = [
    {
      id: 'q1', scene: 'library', kicker: 'Question 1 · The Secret Door',
      text: 'A secret door appears in your school. What do you do?',
      answers: [
        { id: 'a', icon: 'compass', text: 'Walk straight in', points: { Adventurous: 2, Independent: 1 } },
        { id: 'b', icon: 'eye', text: 'Study it carefully first', points: { Observant: 2, Analytical: 1 } },
        { id: 'c', icon: 'moon', text: 'Imagine what is inside', points: { Imaginative: 2, Curious: 1 } },
        { id: 'd', icon: 'people', text: 'Call your friends', points: { Empathetic: 2, Strategic: 1 } }
      ]
    },
    {
      id: 'q2', scene: 'bridge', kicker: 'Question 2 · The 30-Minute Task',
      text: 'Your team has 30 minutes to solve a hard task. You…',
      answers: [
        { id: 'a', icon: 'hourglass', text: 'Make the plan', points: { Strategic: 2, Ambitious: 1 } },
        { id: 'b', icon: 'scales', text: 'Test ideas quickly', points: { Analytical: 2, Resilient: 1 } },
        { id: 'c', icon: 'spark', text: 'Suggest a crazy idea', points: { Creative: 2, Imaginative: 1 } },
        { id: 'd', icon: 'heart', text: 'Keep everyone going', points: { Determined: 2, Empathetic: 1 } }
      ]
    },
    {
      id: 'q3', scene: 'app', kicker: 'Question 3 · The Superpower',
      text: 'Pick one superpower.',
      answers: [
        { id: 'a', icon: 'shield', text: 'Never give up', points: { Resilient: 2, Determined: 1 } },
        { id: 'b', icon: 'key', text: 'Know the answer to any question', points: { Curious: 2, Observant: 1 } },
        { id: 'c', icon: 'star', text: 'Master any skill on your own', points: { Independent: 2, Creative: 1 } },
        { id: 'd', icon: 'rocket', text: 'Build a world-famous company', points: { Ambitious: 2, Adventurous: 1 } }
      ]
    }
  ];

  const RESULTS = {
    Creative: { title: 'The Spark Maker', color: '#ff8a5b', emblem: 'spark',
      lines: ['{name}, you turn ideas into things that never existed before.'],
      quote: ['You can\'t use up creativity. The more you use, the more you have.', 'Maya Angelou'] },
    Analytical: { title: 'The Code Reader', color: '#5bc8ff', emblem: 'hex',
      lines: ['{name}, you love finding out how things really work.'],
      quote: ['Without data, you\'re just another person with an opinion.', 'W. Edwards Deming'] },
    Curious: { title: 'The Question Seeker', color: '#b48cff', emblem: 'key',
      lines: ['{name}, every answer you find opens a new question.'],
      quote: ['I have no special talents. I am only passionately curious.', 'Albert Einstein'] },
    Ambitious: { title: 'The Summit Chaser', color: '#ffd166', emblem: 'mountain',
      lines: ['{name}, you aim high and pull others up with you.'],
      quote: ['The future belongs to those who believe in the beauty of their dreams.', 'Eleanor Roosevelt'] },
    Strategic: { title: 'The Chess Master', color: '#4fd1a5', emblem: 'compassrose',
      lines: ['{name}, you think a few moves ahead of everyone else.'],
      quote: ['Plans are nothing; planning is everything.', 'Dwight D. Eisenhower'] },
    Resilient: { title: 'The Unbreakable Flame', color: '#ff6b6b', emblem: 'flame',
      lines: ['{name}, setbacks never stop you; they only change your route.'],
      quote: ['Our greatest glory is not in never falling, but in rising every time we fall.', 'Confucius'] },
    Imaginative: { title: 'The Dream Architect', color: '#c78bff', emblem: 'moon',
      lines: ['{name}, your mind builds worlds nobody else can see yet.'],
      quote: ['Imagination is the beginning of creation.', 'George Bernard Shaw'] },
    Observant: { title: 'The Silent Detective', color: '#7fd8e8', emblem: 'eye',
      lines: ['{name}, you notice the small details others miss.'],
      quote: ['You see, but you do not observe.', 'Arthur Conan Doyle'] },
    Adventurous: { title: 'The Horizon Hunter', color: '#5be0a0', emblem: 'compass',
      lines: ['{name}, the unknown does not scare you; it invites you.'],
      quote: ['Life is either a daring adventure or nothing at all.', 'Helen Keller'] },
    Determined: { title: 'The Iron Will', color: '#ff9f43', emblem: 'bolt',
      lines: ['{name}, once you decide something, it is as good as done.'],
      quote: ['It always seems impossible until it\'s done.', 'Nelson Mandela'] },
    Empathetic: { title: 'The Heart Reader', color: '#ff7eb6', emblem: 'heart',
      lines: ['{name}, you understand how people feel before they say it.'],
      quote: ['No one has ever become poor by giving.', 'Anne Frank'] },
    Independent: { title: 'The Lone Star', color: '#9fb4ff', emblem: 'star',
      lines: ['{name}, you trust yourself and walk your own path.'],
      quote: ['Be yourself; everyone else is already taken.', 'Oscar Wilde'] }
  };

  // answers: { q1: 'a', q2: 'c', ... }
  function score(answers) {
    const scores = {}, lastHit = {}, primaryHits = {};
    TRAITS.forEach(t => { scores[t] = 0; lastHit[t] = -1; primaryHits[t] = 0; });
    QUESTIONS.forEach((q, qi) => {
      const a = q.answers.find(x => x.id === answers[q.id]);
      if (!a) return;
      for (const [trait, pts] of Object.entries(a.points)) {
        scores[trait] += pts;
        lastHit[trait] = qi;
        if (pts === 2) primaryHits[trait] += 1;
      }
    });
    // Tie-breaks (deterministic): more points > more 2-point hits > a fixed choice based on the answer pattern,
    // so ties are spread evenly over the traits instead of always favouring the same ones.
    const ranked = TRAITS.slice().sort((a, b) =>
      (scores[b] - scores[a]) || (primaryHits[b] - primaryHits[a]) || (TRAITS.indexOf(a) - TRAITS.indexOf(b)));
    const top = ranked.filter(t => scores[t] === scores[ranked[0]] && primaryHits[t] === primaryHits[ranked[0]]);
    const key = QUESTIONS.reduce((k, q, i) => k + 'abcd'.indexOf(answers[q.id] || 'a') * Math.pow(4, i), 0);
    const pick = top[key % top.length];
    ranked.splice(ranked.indexOf(pick), 1); ranked.unshift(pick);
    return { trait: ranked[0], runnerUp: ranked[1], scores };
  }

  function firstName(full) { return (full || '').trim().split(/\s+/)[0] || 'Explorer'; }

  function buildResult(identity, answers) {
    const { trait, runnerUp, scores } = score(answers);
    const r = RESULTS[trait];
    const name = firstName(identity.full_name);
    const desc = r.lines.map(l => l.replace('{name}', name)).join(' ');
    return {
      personality: trait, personality_title: r.title, description: desc,
      quote: r.quote[0], quote_author: r.quote[1], color: r.color, emblem: r.emblem,
      runner_up: runnerUp, scores
    };
  }

  // ---------- Emblems (inline SVG, drawn on a 200x200 canvas) ----------
  const EMBLEM_PATHS = {
    spark: '<path d="M100 38 L112 86 L160 100 L112 114 L100 162 L88 114 L40 100 L88 86 Z"/><circle cx="148" cy="52" r="7"/><circle cx="56" cy="150" r="5"/>',
    hex: '<path fill="none" stroke-width="7" d="M100 40 L152 70 L152 130 L100 160 L48 130 L48 70 Z"/><circle cx="100" cy="100" r="12"/><path fill="none" stroke-width="5" d="M100 100 L100 52 M100 100 L142 124 M100 100 L58 124"/><circle cx="100" cy="52" r="8"/><circle cx="142" cy="124" r="8"/><circle cx="58" cy="124" r="8"/>',
    key: '<circle cx="78" cy="78" r="30" fill="none" stroke-width="10"/><path d="M98 98 L158 158 M136 136 L150 122 M148 148 L162 134" fill="none" stroke-width="10" stroke-linecap="round"/>',
    mountain: '<path d="M30 160 L84 70 L110 112 L128 88 L172 160 Z"/><path d="M84 70 L84 36" fill="none" stroke-width="5"/><path d="M84 36 L112 44 L84 54 Z"/>',
    compassrose: '<circle cx="100" cy="100" r="58" fill="none" stroke-width="5"/><path d="M100 30 L112 100 L100 170 L88 100 Z"/><path d="M30 100 L100 88 L170 100 L100 112 Z" opacity=".6"/>',
    flame: '<path d="M100 32 C124 70 150 86 150 120 C150 150 128 168 100 168 C72 168 50 150 50 120 C50 96 66 84 74 64 C82 84 92 90 96 92 C96 72 94 52 100 32 Z"/><path d="M100 110 C112 124 120 132 120 144 C120 156 110 162 100 162 C90 162 80 156 80 144 C80 132 92 124 100 110 Z" fill="#0d0b1f" opacity=".45"/>',
    moon: '<path d="M120 40 A62 62 0 1 0 160 130 A50 50 0 1 1 120 40 Z"/><path d="M148 56 L152 68 L164 72 L152 76 L148 88 L144 76 L132 72 L144 68 Z"/><circle cx="160" cy="104" r="4"/>',
    eye: '<path d="M28 100 C56 56 144 56 172 100 C144 144 56 144 28 100 Z" fill="none" stroke-width="8"/><circle cx="100" cy="100" r="24"/><circle cx="108" cy="92" r="7" fill="#0d0b1f"/>',
    compass: '<circle cx="100" cy="100" r="60" fill="none" stroke-width="8"/><path d="M128 72 L110 110 L72 128 L90 90 Z"/><circle cx="100" cy="100" r="6" fill="#0d0b1f"/>',
    bolt: '<path d="M114 30 L58 112 L96 112 L84 170 L144 84 L104 84 Z"/>',
    heart: '<path d="M100 160 C40 120 34 80 56 62 C76 46 96 58 100 74 C104 58 124 46 144 62 C166 80 160 120 100 160 Z"/>',
    star: '<path d="M100 32 L118 78 L166 80 L128 110 L142 158 L100 130 L58 158 L72 110 L34 80 L82 78 Z"/>'
  };

  function emblemSVG(name, color, size) {
    size = size || 200;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="${size}" height="${size}">` +
      `<defs><radialGradient id="eg_${name}" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="${color}" stop-opacity=".35"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs>` +
      `<circle cx="100" cy="100" r="96" fill="url(#eg_${name})"/>` +
      `<circle cx="100" cy="100" r="92" fill="none" stroke="#e9c46a" stroke-width="2" stroke-dasharray="2 6" opacity=".8"/>` +
      `<circle cx="100" cy="100" r="82" fill="none" stroke="${color}" stroke-width="1.5" opacity=".6"/>` +
      `<g fill="${color}" stroke="${color}" transform="translate(24 24) scale(.76)">${EMBLEM_PATHS[name]}</g></svg>`;
  }

  global.Discovery = { TRAITS, QUESTIONS, RESULTS, score, buildResult, emblemSVG, firstName };
})(window);
