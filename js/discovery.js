/* The Discovery Room – quiz content, scoring and result generation.
   Shared by the student app and the teacher dashboard.
   Scoring is fully deterministic: the same answers always give the same result. */
(function (global) {
  'use strict';

  const TRAITS = ['Creative', 'Analytical', 'Curious', 'Ambitious', 'Strategic', 'Resilient',
    'Imaginative', 'Observant', 'Adventurous', 'Determined', 'Empathetic', 'Independent'];

  // Each answer gives 2 points to one trait and 1 point to another.
  // Across the 24 answers every trait appears exactly twice as the 2-point trait
  // and exactly twice as the 1-point trait, so every result is equally reachable.
  const QUESTIONS = [
    {
      id: 'q1', scene: 'library', kicker: 'Chapter I · The Hidden Door',
      text: 'A door you have never noticed appears in your school corridor. Behind it is a silent library where the books slowly rearrange themselves. What do you do first?',
      answers: [
        { id: 'a', icon: 'feather', text: 'Follow the one book that keeps sliding away from you', points: { Curious: 2, Adventurous: 1 } },
        { id: 'b', icon: 'eye', text: 'Stand still and watch until you understand how the books move', points: { Observant: 2, Analytical: 1 } },
        { id: 'c', icon: 'quill', text: 'Find an empty book and start writing your own story in it', points: { Imaginative: 2, Creative: 1 } },
        { id: 'd', icon: 'people', text: 'Run back and bring your friends, because this is too good to keep to yourself', points: { Empathetic: 2, Strategic: 1 } }
      ]
    },
    {
      id: 'q2', scene: 'bridge', kicker: 'Chapter II · The 30-Minute Trial',
      text: 'Your team must build a bridge out of spaghetti that can hold a textbook. You have 30 minutes and your teammates are already arguing. What is your first move?',
      answers: [
        { id: 'a', icon: 'hourglass', text: 'Stop the arguing, split the jobs and start a timer', points: { Strategic: 2, Ambitious: 1 } },
        { id: 'b', icon: 'scales', text: 'Test a few small pieces to see what actually holds weight', points: { Analytical: 2, Observant: 1 } },
        { id: 'c', icon: 'spark', text: 'Suggest a strange design that nobody else would think of', points: { Creative: 2, Imaginative: 1 } },
        { id: 'd', icon: 'hammer', text: 'Say nothing and start building. The others will follow', points: { Independent: 2, Determined: 1 } }
      ]
    },
    {
      id: 'q3', scene: 'city', kicker: 'Chapter III · The Free Day',
      text: 'You wake up to a day with no homework, no plans and an unlimited metro card. Where does the day take you?',
      answers: [
        { id: 'a', icon: 'compass', text: 'A part of the city you have never seen, with no map', points: { Adventurous: 2, Curious: 1 } },
        { id: 'b', icon: 'palette', text: 'Home, making something just for fun: a drawing, a song, a gadget', points: { Creative: 2, Independent: 1 } },
        { id: 'c', icon: 'heart', text: 'A friend\'s place, to help with something that has been stressing them', points: { Empathetic: 2, Resilient: 1 } },
        { id: 'd', icon: 'target', text: 'Working on a personal goal you have been chasing for weeks', points: { Determined: 2, Ambitious: 1 } }
      ]
    },
    {
      id: 'q4', scene: 'board', kicker: 'Chapter IV · The Unsolved Problem',
      text: 'Your teacher writes a problem on the board and says: "Nobody has solved this in ten years." What happens in your head?',
      answers: [
        { id: 'a', icon: 'flame', text: '"Challenge accepted." You will keep trying until something breaks', points: { Determined: 2, Resilient: 1 } },
        { id: 'b', icon: 'blocks', text: 'You cut it into smaller pieces and attack the easiest one first', points: { Analytical: 2, Strategic: 1 } },
        { id: 'c', icon: 'key', text: 'You want to know why it is unsolved and who tried before you', points: { Curious: 2, Observant: 1 } },
        { id: 'd', icon: 'moon', text: 'You picture the problem from a completely different angle', points: { Imaginative: 2, Curious: 1 } }
      ]
    },
    {
      id: 'q5', scene: 'app', kicker: 'Chapter V · The Strange App',
      text: 'A mysterious app offers to download one ability straight into your brain. You can only choose one. Which do you pick?',
      answers: [
        { id: 'a', icon: 'globe', text: 'Speak every language on Earth and feel at home anywhere', points: { Adventurous: 2, Empathetic: 1 } },
        { id: 'b', icon: 'chess', text: 'Read any situation and predict the next five moves', points: { Strategic: 2, Empathetic: 1 } },
        { id: 'c', icon: 'shield', text: 'Never feel tired or discouraged, no matter what', points: { Resilient: 2, Determined: 1 } },
        { id: 'd', icon: 'crown', text: 'Build a world-famous company before you turn 25', points: { Ambitious: 2, Independent: 1 } }
      ]
    },
    {
      id: 'q6', scene: 'headline', kicker: 'Chapter VI · The Headline',
      text: 'Ten years from now, a newspaper writes about you. Which headline would make you proudest?',
      answers: [
        { id: 'a', icon: 'lens', text: '"Student spots a hidden pattern in 100-year-old data"', points: { Observant: 2, Analytical: 1 } },
        { id: 'b', icon: 'sun', text: '"Young explorer crosses the desert on a solar-powered bike"', points: { Resilient: 2, Adventurous: 1 } },
        { id: 'c', icon: 'rocket', text: '"Young founder\'s idea goes global"', points: { Ambitious: 2, Imaginative: 1 } },
        { id: 'd', icon: 'star', text: '"Teen builds a popular app alone, with zero help"', points: { Independent: 2, Creative: 1 } }
      ]
    }
  ];

  const RESULTS = {
    Creative: { title: 'The Spark Maker', color: '#ff8a5b', emblem: 'spark',
      lines: ['{name}, you see raw material where other people see a finished thing.', 'You are happiest when you are making something that did not exist before, and your ideas give energy to everyone around you.'],
      quote: ['You can\'t use up creativity. The more you use, the more you have.', 'Maya Angelou'] },
    Analytical: { title: 'The Code Reader', color: '#5bc8ff', emblem: 'hex',
      lines: ['{name}, you like to know how things really work, not just how they look.', 'You break big problems into clear pieces and trust evidence over noise, and that calm logic is a superpower in any exam room.'],
      quote: ['Without data, you\'re just another person with an opinion.', 'W. Edwards Deming'] },
    Curious: { title: 'The Question Seeker', color: '#b48cff', emblem: 'key',
      lines: ['{name}, every answer you find seems to open three new questions, and you love that.', 'Your curiosity keeps you learning long after others have stopped, and it is the engine behind every great discovery.'],
      quote: ['I have no special talents. I am only passionately curious.', 'Albert Einstein'] },
    Ambitious: { title: 'The Summit Chaser', color: '#ffd166', emblem: 'mountain',
      lines: ['{name}, you do not just dream big; you can already picture the view from the top.', 'You set high goals and pull other people upward with you, and with a little patience very few doors will stay closed.'],
      quote: ['The future belongs to those who believe in the beauty of their dreams.', 'Eleanor Roosevelt'] },
    Strategic: { title: 'The Chess Master', color: '#4fd1a5', emblem: 'compassrose',
      lines: ['{name}, you think a few moves ahead while everyone else is still reacting.', 'You turn chaos into a plan, and people naturally look to you when time is short and the stakes are high.'],
      quote: ['Plans are nothing; planning is everything.', 'Dwight D. Eisenhower'] },
    Resilient: { title: 'The Unbreakable Flame', color: '#ff6b6b', emblem: 'flame',
      lines: ['{name}, setbacks do not stop you; they only change your route.', 'You recover, learn and come back stronger, and that steady strength is exactly what turns a hard year into a great result.'],
      quote: ['Our greatest glory is not in never falling, but in rising every time we fall.', 'Confucius'] },
    Imaginative: { title: 'The Dream Architect', color: '#c78bff', emblem: 'moon',
      lines: ['{name}, your mind builds whole worlds that nobody else can see yet.', 'You look at problems from unexpected angles, and that ability to imagine what could be is where every invention begins.'],
      quote: ['Imagination is the beginning of creation.', 'George Bernard Shaw'] },
    Observant: { title: 'The Silent Detective', color: '#7fd8e8', emblem: 'eye',
      lines: ['{name}, you notice the small details that everyone else walks past.', 'You read rooms, patterns and people with quiet precision, and in a test full of tricky wording, that sharp eye is pure gold.'],
      quote: ['You see, but you do not observe.', 'Arthur Conan Doyle'] },
    Adventurous: { title: 'The Horizon Hunter', color: '#5be0a0', emblem: 'compass',
      lines: ['{name}, the unknown does not scare you; it invites you.', 'You say yes to new places, new people and new challenges, and your courage makes every journey bigger than the map.'],
      quote: ['Life is either a daring adventure or nothing at all.', 'Helen Keller'] },
    Determined: { title: 'The Iron Will', color: '#ff9f43', emblem: 'bolt',
      lines: ['{name}, once you decide something, it is as good as done.', 'You keep going when it gets boring, hard or slow, and that persistence beats raw talent again and again.'],
      quote: ['It always seems impossible until it\'s done.', 'Nelson Mandela'] },
    Empathetic: { title: 'The Heart Reader', color: '#ff7eb6', emblem: 'heart',
      lines: ['{name}, you understand how people feel, often before they say a word.', 'You make others feel seen and supported, and teams quietly become stronger and kinder because you are in them.'],
      quote: ['No one has ever become poor by giving.', 'Anne Frank'] },
    Independent: { title: 'The Lone Star', color: '#9fb4ff', emblem: 'star',
      lines: ['{name}, you trust your own judgement and walk your own path.', 'You do not need a crowd to start something, and your self-reliance lets you learn fast and own every win.'],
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
    // Tie-breaks (deterministic): more points > more 2-point hits > scored later in the quiz > fixed list order.
    const ranked = TRAITS.slice().sort((a, b) =>
      (scores[b] - scores[a]) || (primaryHits[b] - primaryHits[a]) || (lastHit[b] - lastHit[a]) ||
      (TRAITS.indexOf(a) - TRAITS.indexOf(b)));
    return { trait: ranked[0], runnerUp: ranked[1], scores };
  }

  function firstName(full) { return (full || '').trim().split(/\s+/)[0] || 'Explorer'; }

  function buildResult(identity, answers) {
    const { trait, runnerUp, scores } = score(answers);
    const r = RESULTS[trait];
    const name = firstName(identity.full_name);
    let desc = r.lines.map(l => l.replace('{name}', name)).join(' ');
    const ru = runnerUp.toLowerCase(), an = /^[aeiou]/.test(ru) ? 'an' : 'a';
    desc += identity.favorite_subject
      ? ` Add ${an} ${ru} streak and a love of ${identity.favorite_subject.trim()}, and you bring something rare to this room.`
      : ` With ${an} ${ru} streak on top, you bring something rare to this room.`;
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
