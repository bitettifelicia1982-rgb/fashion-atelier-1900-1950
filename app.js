// The Fashion Atelier 1900–1950 — interactive prototype
// Content: Felicia's original B1 fashion materials. 3D: Three.js (local copy, MIT).
const DATA = {
  "project": "The Fashion Atelier 1900-1950",
  "language": "English B1",
  "intro": {
    "title": "From Corsets to the New Look",
    "subtitle": "How fashion changed from 1900 to 1950",
    "image": "00-hero.png",
    "audio": "title.mp3",
    "transcript": "Welcome to a journey through fifty years of fashion. Between nineteen hundred and nineteen fifty, clothes changed in a dramatic way. Skirts became shorter, waists moved, and women gained more freedom to work, travel, dance and choose their own style. But fashion was not only about beauty. It also showed money, class, war, new technology and new ideas about women and men. In this presentation, we will follow the silhouette, the shape of the body in clothes, from the tight corset to the full skirt of the New Look."
  },
  "timeline": {
    "title": "The silhouette keeps changing",
    "bullets": [
      "1900s: S-shape and corset",
      "1910s: high waist, then practical war clothes",
      "1920s: straight and free",
      "1930s: long and fluid",
      "1940s: square, short and useful",
      "1947: small waist and full skirt"
    ],
    "image": "00-hero.png",
    "audio": "timeline.mp3",
    "transcript": "Look at the silhouette across the century. In the nineteen hundreds, the body was shaped by a corset. In the nineteen tens, the waist rose and clothes became practical. In the nineteen twenties, the line was straight and free. In the nineteen thirties, fabric flowed close to the body. In the nineteen forties, shoulders were square and skirts were short and useful. Then, in nineteen forty-seven, Dior brought back the small waist and a very full skirt. Each shape tells us something about society: wealth, war, work, freedom, crisis and hope."
  },
  "conclusion": {
    "title": "What do clothes say about us?",
    "bullets": [
      "Which decade is most beautiful? Why?",
      "Which clothes give the most freedom?",
      "Can fashion be both beautiful and practical?",
      "Vocabulary: silhouette • corset • waist • fabric • rationing • utility • bias cut • full skirt"
    ],
    "image": "06-1947-new-look.png",
    "audio": "conclusion.mp3",
    "transcript": "Fashion is never only decoration. A corset, a short dress, a factory overall and a full skirt can all tell a story about power, work and freedom. Now discuss with a partner. Which decade do you find most beautiful, and why? Which clothes give people the most freedom? And can fashion be beautiful and practical at the same time? Use the new words on the screen: silhouette, corset, waist, fabric, rationing, utility, bias cut and full skirt. Thank you for travelling through fifty years of fashion with me."
  },
  "stations": [
    {
      "id": "1900s",
      "order": 1,
      "years": "1900–1909",
      "title": "The elegant Edwardian shape",
      "image": "01-1900s.png",
      "audio": "1900s.mp3",
      "bullets": [
        "Long dresses and an S-shaped body",
        "Tight corsets and very small waists",
        "Lace, silk, feathers and huge hats",
        "Men: frock coats, waistcoats and bowlers",
        "Beautiful, but slow and uncomfortable"
      ],
      "keywords": [
        "silhouette",
        "corset",
        "waist",
        "lace"
      ],
      "badgeWord": "corset",
      "transcript": "In the nineteen hundreds, fashionable women wore long dresses with an S-shaped silhouette. The chest came forward, the waist was very small, and the skirt moved out behind the body. A strong corset made this shape possible. Dresses used lace, silk and soft colours, and hats were huge, with feathers and flowers. This was the world of rich women in Paris, London and New York. For working women, clothes were simpler and stronger. Men wore dark frock coats, waistcoats and bowler or top hats. Fashion looked elegant, but it was not easy to walk fast, ride a bicycle or do physical work.",
      "quiz": {
        "question": "Why was the Edwardian silhouette S-shaped?",
        "options": [
          "A strong corset shaped the body.",
          "Women wore trousers.",
          "Skirts were very short."
        ],
        "correctIndex": 0,
        "feedback": "Correct. The corset pushed the chest forward and made the waist very small."
      },
      "position": {
        "x": -7.5,
        "y": 0,
        "z": 4.5
      },
      "viewpoint": {
        "x": -5.2,
        "y": 0,
        "z": 2.2
      }
    },
    {
      "id": "1910s",
      "order": 2,
      "years": "1910–1919",
      "title": "Poiret, war and practical clothes",
      "image": "02-1910s.png",
      "audio": "1910s.mp3",
      "bullets": [
        "Paul Poiret: high waists, flowing lines",
        "Bright colours and oriental inspiration",
        "War work needed simpler, shorter skirts",
        "Women became nurses, drivers and factory workers",
        "Fashion began to follow real life"
      ],
      "keywords": [
        "high waist",
        "flowing",
        "practical",
        "factory worker"
      ],
      "badgeWord": "practical",
      "transcript": "In the nineteen tens, the French designer Paul Poiret offered a new idea. His dresses had high waists and flowing lines, with bright colours and inspiration from the Middle East and Asia. Many fashionable women stopped wearing the old tight corset, although change was slow. Then the First World War changed daily life. Women worked as nurses, drivers, office workers and factory workers. They needed shorter skirts, simple jackets and strong shoes. Clothes became more practical because life demanded it. By nineteen nineteen, the old Edwardian shape looked like a picture from another world.",
      "quiz": {
        "question": "Why did clothes become more practical in the 1910s?",
        "options": [
          "Cinema became popular.",
          "Many women worked during the war.",
          "Hats became bigger."
        ],
        "correctIndex": 1,
        "feedback": "Correct. War work needed simpler clothes and strong shoes."
      },
      "position": {
        "x": -4.5,
        "y": 0,
        "z": 6.5
      },
      "viewpoint": {
        "x": -3.1,
        "y": 0,
        "z": 3.8
      }
    },
    {
      "id": "1920s",
      "order": 3,
      "years": "1920–1929",
      "title": "Jazz, freedom and the flapper",
      "image": "03-1920s.png",
      "audio": "1920s.mp3",
      "bullets": [
        "Straight dresses with low, dropped waists",
        "Short bob hair, beads and T-strap shoes",
        "Chanel: jersey, knitted suits, simple elegance",
        "Dancing, cinema, cars and city nightlife",
        "Men: blazers and wide Oxford bags"
      ],
      "keywords": [
        "flapper",
        "bob hair",
        "jersey",
        "freedom"
      ],
      "badgeWord": "freedom",
      "transcript": "The nineteen twenties brought music, cinema, cars and a new social life. The famous flapper wore a straight dress with a low waist, short bob hair, long beads and T-strap shoes. She could dance the Charleston, and her dress moved with her. Coco Chanel made another kind of modern elegance: soft jersey fabric, knitted suits, simple lines and comfortable clothes for sport and travel. Not every woman was a flapper, and many people thought the new style was shocking. Still, the message was clear. Young women wanted freedom. Men also became more relaxed, with blazers, pullovers and very wide Oxford bags trousers.",
      "quiz": {
        "question": "What did the flapper style show?",
        "options": [
          "A wish for freedom and movement.",
          "A return to huge hats.",
          "War rationing."
        ],
        "correctIndex": 0,
        "feedback": "Correct. Straight dresses made dancing and moving easier."
      },
      "position": {
        "x": 0,
        "y": 0,
        "z": 7.5
      },
      "viewpoint": {
        "x": 0,
        "y": 0,
        "z": 4.6
      }
    },
    {
      "id": "1930s",
      "order": 4,
      "years": "1930–1939",
      "title": "Hollywood glamour and the bias cut",
      "image": "04-1930s.png",
      "audio": "1930s.mp3",
      "bullets": [
        "Long, soft evening dresses returned",
        "Bias cut: fabric falls close to the body",
        "Satin, velvet and dramatic backs",
        "Schiaparelli: art, humour and shocking pink",
        "Men: double-breasted suits, wide lapels"
      ],
      "keywords": [
        "bias cut",
        "satin",
        "glamour",
        "shocking pink"
      ],
      "badgeWord": "bias cut",
      "transcript": "In the nineteen thirties, fashion became longer and more elegant again. The waist returned to its natural place. Designers such as Madeleine Vionnet used the bias cut. This means cutting fabric diagonally, so it falls softly and follows the body without many seams. Hollywood films made satin evening dresses famous around the world. Elsa Schiaparelli mixed fashion with art and humour. She used unusual buttons, surreal images and a strong colour called shocking pink. But this was also a time of economic crisis. Many families repaired old clothes and bought less. Glamour and difficulty lived side by side.",
      "quiz": {
        "question": "What is the bias cut?",
        "options": [
          "Fabric with bright colours.",
          "A very wide skirt.",
          "Fabric cut diagonally so it falls softly."
        ],
        "correctIndex": 2,
        "feedback": "Correct. Madeleine Vionnet used it to follow the body."
      },
      "position": {
        "x": 4.5,
        "y": 0,
        "z": 6.5
      },
      "viewpoint": {
        "x": 3.1,
        "y": 0,
        "z": 3.8
      }
    },
    {
      "id": "1940s",
      "order": 5,
      "years": "1940–1946",
      "title": "War, rationing and utility clothing",
      "image": "05-1940s.png",
      "audio": "1940s.mp3",
      "bullets": [
        "Fabric, buttons and decoration were limited",
        "Square shoulders and knee-length skirts",
        "Utility clothes: simple, strong and fair",
        "Headscarves, overalls and practical shoes",
        "Women's work changed clothes for ever"
      ],
      "keywords": [
        "rationing",
        "utility clothing",
        "overalls",
        "square shoulders"
      ],
      "badgeWord": "utility",
      "transcript": "During the Second World War, fashion had to save materials. In Britain, rationing limited how many clothes people could buy, and utility clothing used simple designs with little extra fabric. Skirts were usually knee-length. Jackets had square shoulders, and shoes were practical. Women wore headscarves and overalls in factories, farms and offices. They also repaired clothes, exchanged them, and made new things from old fabric. Men in uniform were everywhere, and civilian suits were plain. This period was hard, but it gave many women new skills, new income and a stronger public role.",
      "quiz": {
        "question": "Why was utility clothing simple?",
        "options": [
          "To save fabric and materials.",
          "To copy Hollywood.",
          "To make waists smaller."
        ],
        "correctIndex": 0,
        "feedback": "Correct. Wartime rationing limited clothes and fabric."
      },
      "position": {
        "x": 7.5,
        "y": 0,
        "z": 4.5
      },
      "viewpoint": {
        "x": 5.2,
        "y": 0,
        "z": 2.2
      }
    },
    {
      "id": "1947",
      "order": 6,
      "years": "1947–1950",
      "title": "Dior and the return of luxury",
      "image": "06-1947-new-look.png",
      "audio": "1947.mp3",
      "bullets": [
        "1947: Christian Dior's New Look",
        "Small waist, padded hips, full skirt",
        "Longer skirts and much more fabric",
        "Joy and femininity after rationing",
        "Some people loved it; others protested"
      ],
      "keywords": [
        "New Look",
        "full skirt",
        "luxury",
        "femininity"
      ],
      "badgeWord": "full skirt",
      "transcript": "In nineteen forty-seven, Christian Dior presented a collection in Paris that people called the New Look. It had a fitted jacket, a very small waist, padded hips and a full, calf-length skirt. After years of rationing, the amount of fabric felt exciting and luxurious. For many women, it was a symbol of peace, beauty and a return to normal life. But not everyone agreed. Some people said the style used too much fabric and made women less free. By nineteen fifty, full skirts, fitted dresses and elegant suits were popular, while casual American sportswear was also growing. Fashion now had more than one direction.",
      "quiz": {
        "question": "Why did Dior’s New Look feel exciting in 1947?",
        "options": [
          "It used almost no fabric.",
          "It brought back luxury after rationing.",
          "It copied factory overalls."
        ],
        "correctIndex": 1,
        "feedback": "Correct. The full skirt used much more fabric after years of limits."
      },
      "position": {
        "x": 8.5,
        "y": 0,
        "z": 0
      },
      "viewpoint": {
        "x": 5.8,
        "y": 0,
        "z": 0
      }
    }
  ]
};
const stations = DATA.stations;
const $ = s => document.querySelector(s);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const imgSrc = name => 'assets/images/' + name.replace(/\.png$/i, '.jpg');
const audioSrc = name => 'assets/audio/' + name;

const state = {
  mode: 'start', // start | free | guided | 2d
  current: -1,
  visited: new Set(),
  completed: new Set(),
  guidedIndex: 0,
  guidedPaused: false,
  threeReady: false,
};
const panelAudio = new Audio();
panelAudio.preload = 'metadata';

/* ---------- Progress / badges ---------- */
function updateProgress() {
  $('#progressPill').textContent = `Progress: ${state.completed.size} / 6 fashion words`;
  $('#pathProgress').textContent = `Collected: ${state.completed.size} / 6.`;
  $('#badges').innerHTML = stations.map(s =>
    `<span class="badge ${state.completed.has(s.id) ? '' : 'locked'}">${state.completed.has(s.id) ? '✓ ' : ''}${s.badgeWord}</span>`
  ).join('');
  document.querySelectorAll('.card').forEach(card =>
    card.classList.toggle('completed', state.completed.has(card.dataset.id)));
  $('#finaleBox').classList.toggle('show', state.completed.size === 6);
}
function announce(msg) { $('#liveRegion').textContent = msg; }

/* ---------- Quiz (shared: 3D panel + 2D cards) ---------- */
function renderQuiz(container, station) {
  container.innerHTML = `
    <h3>Mini quiz</h3>
    <p class="q">${station.quiz.question}</p>
    <div class="quiz-options" role="group" aria-label="Quiz answers for ${station.years}"></div>
    <p class="feedback" aria-live="polite"></p>`;
  const opts = container.querySelector('.quiz-options');
  const feedback = container.querySelector('.feedback');
  station.quiz.options.forEach((text, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = text;
    b.setAttribute('aria-label', `Answer: ${text}`);
    if (state.completed.has(station.id) && i === station.quiz.correctIndex) b.classList.add('correct');
    b.addEventListener('click', () => {
      opts.querySelectorAll('button').forEach(x => x.classList.remove('correct', 'wrong'));
      if (i === station.quiz.correctIndex) {
        b.classList.add('correct');
        const firstTime = !state.completed.has(station.id);
        state.completed.add(station.id);
        feedback.textContent = station.quiz.feedback +
          (firstTime ? ` You collected the fashion word “${station.badgeWord}”.` : '');
        announce(feedback.textContent);
        updateProgress();
        refreshAllQuizzes();
      } else {
        b.classList.add('wrong');
        feedback.textContent = 'Not quite. Look at the picture and the key points, then try again.';
        announce(feedback.textContent);
      }
    });
    opts.appendChild(b);
  });
  if (state.completed.has(station.id)) feedback.textContent = station.quiz.feedback + ` Fashion word collected: “${station.badgeWord}”.`;
}
function refreshAllQuizzes() {
  document.querySelectorAll('.card').forEach((card, i) =>
    renderQuiz(card.querySelector('.quiz'), stations[i]));
  if (state.current >= 0 && $('#panel').classList.contains('open'))
    renderQuiz($('#panelQuiz'), stations[state.current]);
}

/* ---------- Station panel ---------- */
function openStation(index, { focus = true } = {}) {
  const s = stations[index];
  state.current = index;
  state.visited.add(s.id);
  $('#panelYears').textContent = s.years;
  $('#panelTitle').textContent = s.title;
  const img = $('#panelImg');
  img.src = imgSrc(s.image);
  img.alt = `Illustrated fashion panel for ${s.years}: ${s.title}. Full figures, no cropping.`;
  $('#panelBullets').innerHTML = s.bullets.map(b => `<li>${b}</li>`).join('');
  $('#panelChips').innerHTML =
    `<span class="chip badgeword">Fashion word: ${s.badgeWord}</span>` +
    s.keywords.map(k => `<span class="chip">${k}</span>`).join('');
  $('#panelTranscript').textContent = s.transcript;
  renderQuiz($('#panelQuiz'), s);
  stopPanelAudio();
  panelAudio.src = audioSrc(s.audio);
  $('#audioState').textContent = '';
  const panel = $('#panel');
  panel.classList.add('open');
  panel.setAttribute('aria-hidden', 'false');
  panel.scrollTop = 0;
  updateProgress();
  if (focus) $('#closePanel').focus({ preventScroll: true });
  announce(`${s.years}. ${s.title}.`);
}
function closePanel() {
  stopPanelAudio();
  const panel = $('#panel');
  panel.classList.remove('open');
  panel.setAttribute('aria-hidden', 'true');
  state.current = -1;
}
function stopPanelAudio() {
  panelAudio.pause();
  try { panelAudio.currentTime = 0; } catch (e) { /* not loaded yet */ }
  $('#btnAudio').textContent = '▶ Listen';
}
$('#closePanel').addEventListener('click', closePanel);
$('#btnAudio').addEventListener('click', async () => {
  if (panelAudio.paused) {
    try {
      await panelAudio.play();
      $('#btnAudio').textContent = '⏸ Pause audio';
      $('#audioState').textContent = 'Playing… transcript below.';
    } catch (e) {
      $('#audioState').textContent = 'Audio could not start. Please tap Listen again.';
    }
  } else {
    panelAudio.pause();
    $('#btnAudio').textContent = '▶ Listen';
    $('#audioState').textContent = 'Paused.';
  }
});
panelAudio.addEventListener('ended', () => {
  $('#btnAudio').textContent = '▶ Listen';
  $('#audioState').textContent = 'Audio finished.';
  if (state.mode === 'guided' && !state.guidedPaused && state.guidedIndex < stations.length - 1) {
    setTimeout(() => {
      if (state.mode === 'guided' && !state.guidedPaused) guidedGo(state.guidedIndex + 1);
    }, 1400);
  }
});

/* ---------- 2D accessible path ---------- */
function build2D() {
  $('#cards').innerHTML = '';
  stations.forEach(s => {
    const card = document.createElement('article');
    card.className = 'card';
    card.dataset.id = s.id;
    card.innerHTML = `
      <img src="${imgSrc(s.image)}" alt="Illustrated fashion panel for ${s.years}: ${s.title}. Full figures, no cropping." loading="lazy">
      <div class="body">
        <p class="years">${s.years}</p>
        <h3>${s.title}</h3>
        <ul>${s.bullets.map(b => `<li>${b}</li>`).join('')}</ul>
        <div class="chips"><span class="chip badgeword">Fashion word: ${s.badgeWord}</span>
        ${s.keywords.map(k => `<span class="chip">${k}</span>`).join('')}</div>
        <audio controls preload="metadata" src="${audioSrc(s.audio)}"
               aria-label="Audio narration for ${s.years}, ${s.title}"></audio>
        <details class="transcript"><summary>Transcript / subtitles</summary><p>${s.transcript}</p></details>
        <div class="quiz"></div>
        <p class="done">✓ Fashion word collected: ${s.badgeWord}</p>
      </div>`;
    renderQuiz(card.querySelector('.quiz'), s);
    $('#cards').appendChild(card);
  });
  updateProgress();
}
build2D();

/* ---------- Mode switching ---------- */
function showStart() {
  state.mode = 'start';
  document.body.classList.remove('in3d', 'guided');
  $('#start').style.display = 'flex';
  $('#hud').style.display = 'none';
  $('#guidedBar').style.display = 'none';
  $('#path2d').classList.remove('open');
  $('#prompt').style.display = 'none';
  closePanel();
}
function enter3D(mode) {
  state.mode = mode;
  document.body.classList.add('in3d');
  document.body.classList.toggle('guided', mode === 'guided');
  $('#start').style.display = 'none';
  $('#path2d').classList.remove('open');
  $('#hud').style.display = 'flex';
  $('#guidedBar').style.display = mode === 'guided' ? 'flex' : 'none';
  if (!state.threeReady) init3D();
}
function show2D() {
  state.mode = '2d';
  document.body.classList.remove('in3d', 'guided');
  $('#start').style.display = 'none';
  $('#hud').style.display = 'none';
  $('#guidedBar').style.display = 'none';
  $('#prompt').style.display = 'none';
  closePanel();
  $('#path2d').classList.add('open');
  $('#path2d').scrollTop = 0;
  updateProgress();
}
$('#btnExplore').addEventListener('click', () => enter3D('free'));
$('#btnGuided').addEventListener('click', () => { enter3D('guided'); guidedGo(0); });
$('#btn2d').addEventListener('click', show2D);
$('#btnHud2d').addEventListener('click', show2D);
$('#btnHome').addEventListener('click', showStart);
$('#btnBackFrom2d').addEventListener('click', showStart);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if ($('#panel').classList.contains('open')) closePanel();
    else if (state.mode === '2d') showStart();
  }
});

/* ---------- Guided tour ---------- */
function guidedGo(index) {
  state.guidedIndex = Math.max(0, Math.min(stations.length - 1, index));
  state.guidedPaused = false;
  $('#gPause').textContent = 'Pause';
  const s = stations[state.guidedIndex];
  $('#gWhere').textContent = `Station ${state.guidedIndex + 1} / 6 · ${s.years}`;
  closePanel();
  moveCameraToStation(state.guidedIndex, () => openStation(state.guidedIndex, { focus: false }));
}
$('#gNext').addEventListener('click', () => guidedGo(state.guidedIndex + 1));
$('#gPrev').addEventListener('click', () => guidedGo(state.guidedIndex - 1));
$('#gPause').addEventListener('click', () => {
  state.guidedPaused = !state.guidedPaused;
  $('#gPause').textContent = state.guidedPaused ? 'Resume' : 'Pause';
  if (state.guidedPaused) { panelAudio.pause(); $('#btnAudio').textContent = '▶ Listen'; }
  announce(state.guidedPaused ? 'Guided tour paused.' : 'Guided tour resumed. Press Listen or Next.');
});
$('#gExit').addEventListener('click', () => {
  state.mode = 'free';
  document.body.classList.remove('guided');
  $('#guidedBar').style.display = 'none';
  announce('Guided tour ended. Move the protagonist with W A S D, drag to orbit the camera.');
});

/* ================================================================
   3D atelier (Three.js)
   ================================================================ */
let THREE = null, renderer = null, scene = null, camera = null;
let stationMeshes = [];       // clickable panel meshes
let stationWorld = [];        // {pos:Vector3, view:Vector3}
let camYaw = 0, camPitch = 0.4, camDist = 5.0; // third-person orbit camera
const player = { x: 0, z: 4.3, heading: Math.PI, moving: false, speed: 0 };
let protagonist = null, proParts = null, walkPhase = 0, promptStation = -2;
const camPos = { x: 0, y: 3.2, z: 11 };
const keys = {};
const touchMove = {};
let camAnim = null, pendingStationMove = null;
let nearestStation = -1;

const ERA_COLORS = [0x8c6a4a, 0x14555a, 0xc49a3f, 0x6e1423, 0x5a6b4a, 0xb03a5b];

function showFallback(msg) {
  const f = $('#fallback');
  f.textContent = msg;
  f.style.display = 'block';
}

async function init3D() {
  if (state.threeReady || init3D.loading) return;
  init3D.loading = true;
  try {
    THREE = await import('three');
  } catch (e) {
    showFallback('The 3D library could not load. ' +
      'You can still use the 2D accessible path with all contents, audio and quizzes.');
    init3D.loading = false;
    return;
  }
  try {
    buildScene();
    state.threeReady = true;
    animate();
    // If the guided tour / a station deep link was requested before
    // Three.js finished loading, go now.
    if (state.mode === 'guided') guidedGo(state.guidedIndex);
    else if (pendingStationMove) {
      const pm = pendingStationMove; pendingStationMove = null;
      moveCameraToStation(pm.index, pm.done);
    }
  } catch (e) {
    console.error(e);
    showFallback('3D could not start on this device. Please use the 2D accessible path.');
  }
  init3D.loading = false;
}

function canvasTexture(draw, w = 1024, h = 256) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function buildScene() {
  const container = $('#scene');
  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x2a1e16);
  scene.fog = new THREE.Fog(0x2a1e16, 26, 46);

  camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 100);
  camera.position.set(camPos.x, camPos.y, camPos.z);

  // Lights: warm atelier
  scene.add(new THREE.HemisphereLight(0xfff2d8, 0x5a4030, 0.95));
  const sun = new THREE.DirectionalLight(0xffe6bb, 1.5);
  sun.position.set(6, 9, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -14; sun.shadow.camera.right = 14;
  sun.shadow.camera.top = 14; sun.shadow.camera.bottom = -14;
  scene.add(sun);
  [[-6, 3.4, -2], [0, 3.6, 1], [6, 3.4, -2]].forEach(p => {
    const pt = new THREE.PointLight(0xffd9a0, 14, 15, 1.8);
    pt.position.set(...p);
    scene.add(pt);
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 20, 16),
      new THREE.MeshStandardMaterial({ color: 0xffe9bd, emissive: 0xffc978, emissiveIntensity: 2.2 }));
    bulb.position.set(...p);
    scene.add(bulb);
    const cord = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.015, 1.4, 8),
      new THREE.MeshStandardMaterial({ color: 0x3a2a1c }));
    cord.position.set(p[0], p[1] + 0.75, p[2]);
    scene.add(cord);
  });

  const mat = (color, rough = 0.85) =>
    new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0.02 });

  // Floor: procedural warm planks
  const floorTex = canvasTexture((g, w, h) => {
    g.fillStyle = '#8a5a36'; g.fillRect(0, 0, w, h);
    const rows = 8;
    for (let i = 0; i < rows; i++) {
      g.fillStyle = ['#96663e', '#7e512f', '#a06c42', '#87582f'][i % 4];
      g.fillRect(0, i * h / rows, w, h / rows - 3);
      g.fillStyle = 'rgba(60,35,15,.55)';
      for (let k = 0; k < 26; k++)
        g.fillRect(Math.random() * w, i * h / rows + Math.random() * (h / rows - 6), 40 + Math.random() * 90, 1.4);
    }
  }, 1024, 1024);
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.repeat.set(3, 2.2);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 17),
    new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.8 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Rug
  const rug = new THREE.Mesh(new THREE.CircleGeometry(3.4, 48), mat(0x6e1423, 0.95));
  rug.rotation.x = -Math.PI / 2; rug.position.set(0, 0.012, 0.6); rug.receiveShadow = true;
  scene.add(rug);
  const rugRing = new THREE.Mesh(new THREE.RingGeometry(3.05, 3.4, 48), mat(0xc49a3f, 0.95));
  rugRing.rotation.x = -Math.PI / 2; rugRing.position.set(0, 0.016, 0.6);
  scene.add(rugRing);

  // Walls + wainscot + ceiling
  const wallMat = mat(0xf0e2c8, 0.95), wainsMat = mat(0x14555a, 0.9);
  function wall(w, h, x, y, z, ry) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), wallMat);
    m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = true;
    scene.add(m);
    const wp = new THREE.Mesh(new THREE.PlaneGeometry(w, 1.15), wainsMat);
    wp.position.set(x, 0.575, z); wp.rotation.y = ry;
    wp.translateZ(0.02);
    scene.add(wp);
  }
  wall(24, 5.2, 0, 2.6, -8.5, 0);            // back
  wall(24, 5.2, 0, 2.6, 8.5, Math.PI);       // front (behind player)
  wall(17, 5.2, -12, 2.6, 0, Math.PI / 2);   // left
  wall(17, 5.2, 12, 2.6, 0, -Math.PI / 2);   // right
  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(24, 17), mat(0xe8d9ba, 1));
  ceiling.rotation.x = Math.PI / 2; ceiling.position.y = 5.2;
  scene.add(ceiling);
  // Ceiling beams
  for (let i = -2; i <= 2; i++) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(24, 0.22, 0.3), mat(0x5a3d24, 0.9));
    beam.position.set(0, 5.05, i * 3.4);
    scene.add(beam);
  }
  // Glowing windows on side walls
  [-11.96, 11.96].forEach((x, side) => {
    [-4, 0.5, 5].forEach(z => {
      const win = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 3.1),
        new THREE.MeshStandardMaterial({ color: 0xfff3d0, emissive: 0xffdf9e, emissiveIntensity: 0.85 }));
      win.position.set(x, 2.9, z);
      win.rotation.y = side === 0 ? Math.PI / 2 : -Math.PI / 2;
      scene.add(win);
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.3, 2.4), mat(0x5a3d24));
      frame.position.set(x + (side === 0 ? -0.03 : 0.03), 2.9, z);
      scene.add(frame);
    });
  });

  // Central table with fabric rolls
  const table = new THREE.Group();
  const top = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.12, 1.5), mat(0x6b4426, 0.7));
  top.position.y = 0.92; top.castShadow = top.receiveShadow = true;
  table.add(top);
  [[-1.55, -0.6], [1.55, -0.6], [-1.55, 0.6], [1.55, 0.6]].forEach(([x, z]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.92, 0.12), mat(0x4e3018));
    leg.position.set(x, 0.46, z); leg.castShadow = true;
    table.add(leg);
  });
  const rollColors = [0x8c1d30, 0x14555a, 0xc49a3f, 0xe8cf8f, 0x5a6b4a, 0xb03a5b];
  rollColors.forEach((c, i) => {
    const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 1.25, 20), mat(c, 0.95));
    roll.rotation.z = Math.PI / 2;
    roll.rotation.y = (i % 3 - 1) * 0.16;
    roll.position.set(-1.25 + (i % 3) * 1.25, 1.09 + Math.floor(i / 3) * 0.2, (i % 2 ? 0.28 : -0.28));
    roll.castShadow = true;
    table.add(roll);
  });
  table.position.set(0, 0, 0.6);
  scene.add(table);

  // Standing fabric rolls near side walls
  [[-10.8, 5.5], [-10.8, 6.3], [10.8, 5.5], [10.8, 6.3], [-10.8, -5.5], [10.8, -5.5]].forEach(([x, z], i) => {
    const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 2.5, 18),
      mat(rollColors[i % rollColors.length], 0.95));
    roll.position.set(x, 1.25, z);
    roll.rotation.z = (x < 0 ? 1 : -1) * 0.1;
    roll.castShadow = true;
    scene.add(roll);
  });

  buildProtagonist();
  buildStations();
  bindControls();
  snapCamera();
  addEventListener('resize', onResize);
}

/* ---------- Visible protagonist (third person) ---------- */
function buildProtagonist() {
  const g = new THREE.Group();
  const M = (color, rough = 0.8) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0.02 });
  const skin = M(0xf0c8a8, 0.65), hairMat = M(0x5a3420, 0.75);
  const jacket = M(0x6e1423, 0.82), trousers = M(0x22304a, 0.9), teal = M(0x14555a, 0.85);
  const gold = new THREE.MeshStandardMaterial({ color: 0xc49a3f, roughness: 0.35, metalness: 0.45 });
  const add = (parent, mesh, x, y, z) => { mesh.position.set(x, y, z); mesh.castShadow = true; parent.add(mesh); return mesh; };

  // Soft contact shadow (in addition to real shadows)
  const blob = new THREE.Mesh(new THREE.CircleGeometry(0.42, 28),
    new THREE.MeshBasicMaterial({ color: 0x1d1008, transparent: true, opacity: 0.28, depthWrite: false }));
  blob.rotation.x = -Math.PI / 2; blob.position.y = 0.018; g.add(blob);

  const body = new THREE.Group(); g.add(body);
  // Legs with hip pivots (front of the character faces +Z)
  function leg(side) {
    const pivot = new THREE.Group(); pivot.position.set(0.145 * side, 0.98, 0); body.add(pivot);
    const limb = add(pivot, new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.62, 6, 14), trousers), 0, -0.42, 0);
    limb.scale.z = 0.82;
    const shoe = add(pivot, new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.09, 0.34), M(0x3a2114, 0.55)), 0, -0.925, 0.07);
    shoe.geometry.translate(0, 0, 0);
    add(pivot, new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.045, 0.1), M(0x241408, 0.6)), 0, -0.955, -0.08);
    return pivot;
  }
  const legL = leg(-1), legR = leg(1);
  // Torso: tailored burgundy jacket over an ivory blouse
  const hips = add(body, new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.32, 0.3, 24), trousers), 0, 1.02, 0);
  hips.scale.z = 0.74;
  const torso = add(body, new THREE.Mesh(new THREE.CylinderGeometry(0.255, 0.315, 0.72, 28), jacket), 0, 1.36, 0);
  torso.scale.z = 0.72;
  const blouse = add(body, new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.23, 0.58, 20), M(0xf7ecd2, 0.9)), 0, 1.39, 0.085);
  blouse.scale.z = 0.55;
  const belt = add(body, new THREE.Mesh(new THREE.CylinderGeometry(0.325, 0.325, 0.09, 28), M(0x2b2118, 0.6)), 0, 1.13, 0);
  belt.scale.z = 0.74;
  add(body, new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.07, 0.03), gold), 0, 1.13, 0.245);
  [-0.13, 0.13].forEach(x => {
    const lapel = add(body, new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.42, 0.035), M(0x8c1d30, 0.8)), x, 1.52, 0.185);
    lapel.rotation.z = x < 0 ? -0.22 : 0.22;
  });
  [1.28, 1.42].forEach(y => add(body, new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 10), gold), 0.1, y, 0.225));
  // Teal scarf
  const scarf = add(body, new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.055, 12, 28), teal), 0, 1.7, 0.02);
  scarf.rotation.x = Math.PI / 2.25; scarf.scale.z = 0.8;
  const scarfTail = add(body, new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.34, 0.035), teal), 0.13, 1.48, 0.22);
  scarfTail.rotation.z = -0.12;
  // Arms with shoulder pivots
  function arm(side) {
    const pivot = new THREE.Group(); pivot.position.set(0.315 * side, 1.62, 0); body.add(pivot);
    add(pivot, new THREE.Mesh(new THREE.SphereGeometry(0.105, 18, 14), jacket), 0, 0, 0);
    const sleeve = add(pivot, new THREE.Mesh(new THREE.CapsuleGeometry(0.078, 0.5, 6, 14), jacket), 0.025 * side, -0.34, 0);
    sleeve.rotation.z = 0.07 * side;
    add(pivot, new THREE.Mesh(new THREE.SphereGeometry(0.082, 16, 12), skin), 0.045 * side, -0.68, 0.01);
    pivot.rotation.z = 0.1 * side;
    return pivot;
  }
  const armL = arm(-1), armR = arm(1);
  // Head, hair, face
  const headG = new THREE.Group(); headG.position.y = 1.72; body.add(headG);
  add(headG, new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.16, 14), skin), 0, 0.02, 0);
  const head = add(headG, new THREE.Mesh(new THREE.SphereGeometry(0.215, 28, 22), skin), 0, 0.25, 0);
  head.scale.set(0.92, 1.05, 0.96);
  const hair = add(headG, new THREE.Mesh(new THREE.SphereGeometry(0.228, 28, 22), hairMat), 0, 0.315, -0.045);
  hair.scale.set(0.98, 0.92, 1.0);
  add(headG, new THREE.Mesh(new THREE.SphereGeometry(0.105, 18, 14), hairMat), 0, 0.45, -0.17); // bun
  [-0.17, 0.17].forEach(x => {
    const lock = add(headG, new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.22, 5, 10), hairMat), x, 0.13, -0.03);
    lock.rotation.z = x < 0 ? 0.12 : -0.12;
  });
  [-0.072, 0.072].forEach(x => add(headG, new THREE.Mesh(new THREE.SphereGeometry(0.021, 10, 8), M(0x241408, 0.4)), x, 0.27, 0.198));
  const nose = add(headG, new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.07, 10), skin), 0, 0.205, 0.215);
  nose.rotation.x = Math.PI / 2;
  const smile = add(headG, new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.011, 8, 18, Math.PI), M(0x8c3b2e, 0.6)), 0, 0.145, 0.2);
  smile.rotation.z = Math.PI;
  [-0.115, 0.115].forEach(x => {
    const cheek = add(headG, new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), M(0xe8a58e, 0.8)), x, 0.19, 0.175);
    cheek.scale.set(1, 0.65, 0.35);
  });
  // Small notebook in the left hand, like a guide/teacher
  const notebook = add(armL, new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.27, 0.035), teal), 0.02, -0.72, 0.1);
  notebook.rotation.set(-0.35, 0.15, 0.1);
  add(armL, new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.24, 0.012), M(0xfffaf0, 0.95)), 0.02, -0.72, 0.125)
    .rotation.set(-0.35, 0.15, 0.1);

  g.position.set(player.x, 0, player.z);
  g.rotation.y = player.heading;
  scene.add(g);
  protagonist = g;
  proParts = { body, headG, armL, armR, legL, legR };
}

function collidePlayer() {
  player.x = Math.max(-10.9, Math.min(10.9, player.x));
  player.z = Math.max(-7.35, Math.min(7.6, player.z));
  // Central table (expanded rectangle)
  const tx = 2.05, tz0 = 0.6 - 1.12, tz1 = 0.6 + 1.12;
  if (Math.abs(player.x) < tx && player.z > tz0 && player.z < tz1) {
    const pushL = player.x + tx, pushR = tx - player.x;
    const pushB = player.z - tz0, pushF = tz1 - player.z;
    const m = Math.min(pushL, pushR, pushB, pushF);
    if (m === pushL) player.x = -tx; else if (m === pushR) player.x = tx;
    else if (m === pushB) player.z = tz0; else player.z = tz1;
  }
  // Station alcoves / mannequins
  stationWorld.forEach(sw => {
    const dx = player.x - sw.pos.x, dz = player.z - sw.pos.z;
    const d = Math.hypot(dx, dz), min = 1.25;
    if (d < min && d > 0.001) { player.x = sw.pos.x + dx / d * min; player.z = sw.pos.z + dz / d * min; }
  });
}

function angleLerp(a, b, t) {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}

function updateProtagonist(dt, now) {
  if (!protagonist || !proParts) return;
  const moving = player.moving;
  if (moving) walkPhase += dt * (4.6 + player.speed * 1.15);
  const swing = moving ? Math.sin(walkPhase) : 0;
  const ease = 1 - Math.exp(-dt * 14);
  const target = {
    armL: swing * 0.55, armR: -swing * 0.55,
    legL: -swing * 0.62, legR: swing * 0.62,
  };
  proParts.armL.rotation.x += (target.armL - proParts.armL.rotation.x) * ease;
  proParts.armR.rotation.x += (target.armR - proParts.armR.rotation.x) * ease;
  proParts.legL.rotation.x += (target.legL - proParts.legL.rotation.x) * ease;
  proParts.legR.rotation.x += (target.legR - proParts.legR.rotation.x) * ease;
  const bob = moving ? Math.abs(Math.sin(walkPhase)) * 0.055 : Math.sin(now * 0.0016) * 0.008;
  proParts.body.position.y = bob;
  proParts.body.rotation.z = moving ? Math.sin(walkPhase) * 0.035 : 0;
  proParts.body.rotation.x = moving ? 0.045 : 0;
  proParts.headG.rotation.y = moving ? Math.sin(walkPhase * 0.5) * 0.06 : Math.sin(now * 0.00045) * 0.08;
  protagonist.position.set(player.x, 0, player.z);
  protagonist.rotation.y = player.heading;
}

function desiredCamera() {
  const fx = -Math.sin(camYaw), fz = -Math.cos(camYaw);
  const horiz = Math.cos(camPitch) * camDist;
  return {
    x: Math.max(-11.35, Math.min(11.35, player.x - fx * horiz)),
    y: Math.max(0.85, Math.min(4.75, 1.55 + Math.sin(camPitch) * camDist)),
    z: Math.max(-7.95, Math.min(7.95, player.z - fz * horiz)),
    fx, fz,
  };
}
function snapCamera() {
  if (!camera) return;
  const d = desiredCamera();
  camPos.x = d.x; camPos.y = d.y; camPos.z = d.z;
  applyCamera(1);
}
function applyCamera(dt) {
  if (!camera) return;
  const d = desiredCamera();
  const t = dt >= 1 ? 1 : 1 - Math.exp(-dt * 5.5);
  camPos.x += (d.x - camPos.x) * t;
  camPos.y += (d.y - camPos.y) * t;
  camPos.z += (d.z - camPos.z) * t;
  camera.position.set(camPos.x, camPos.y, camPos.z);
  // Look slightly ahead of the protagonist so she stays fully in frame,
  // lower-centre, with the station/room visible beyond her.
  camera.lookAt(player.x + d.fx * 0.95, 1.18, player.z + d.fz * 0.95);
}


function buildStations() {
  const loader = new THREE.TextureLoader();
  const center = new THREE.Vector3(0, 0, 1.2);
  const R = 8.6;
  stations.forEach((s, i) => {
    const angle = THREE.MathUtils.degToRad(-68 + i * (136 / 5));
    const pos = new THREE.Vector3(
      center.x + Math.sin(angle) * R, 0, center.z - Math.cos(angle) * R);
    const toCenter = center.clone().sub(pos).setY(0).normalize();
    const view = pos.clone().add(toCenter.clone().multiplyScalar(4.6));
    stationWorld.push({ pos, view });

    const group = new THREE.Group();
    group.position.copy(pos);
    group.lookAt(center.x, 0, center.z);

    // Alcove backdrop + arch trim
    const back = new THREE.Mesh(new THREE.BoxGeometry(4.1, 4.3, 0.18),
      new THREE.MeshStandardMaterial({ color: 0xf7ecd2, roughness: 0.95 }));
    back.position.set(0, 2.15, -0.22); back.receiveShadow = true;
    group.add(back);
    const trimMat = new THREE.MeshStandardMaterial({ color: ERA_COLORS[i], roughness: 0.7 });
    [[-2.02, 2.15, 0.16, 4.3], [2.02, 2.15, 0.16, 4.3], [0, 4.32, 4.2, 0.18]].forEach(([x, y, w, h]) => {
      const trim = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.24), trimMat);
      trim.position.set(x, y, -0.18);
      group.add(trim);
    });

    // Illustrated panel: whole image, no crop (16:9 plane)
    const tex = loader.load(imgSrc(s.image));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(3.55, 2.0),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.65 }));
    panel.position.set(0, 2.45, 0);
    panel.userData.stationIndex = i;
    group.add(panel);
    stationMeshes.push(panel);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(3.72, 2.17, 0.07),
      new THREE.MeshStandardMaterial({ color: 0xc49a3f, roughness: 0.45, metalness: 0.35 }));
    frame.position.set(0, 2.45, -0.05);
    frame.userData.stationIndex = i;
    group.add(frame);
    stationMeshes.push(frame);

    // Title plaque
    const plaqueTex = canvasTexture((g, w, h) => {
      g.fillStyle = '#2b2118'; g.fillRect(0, 0, w, h);
      g.strokeStyle = '#c49a3f'; g.lineWidth = 8; g.strokeRect(10, 10, w - 20, h - 20);
      g.fillStyle = '#e8cf8f'; g.textAlign = 'center';
      g.font = 'bold 64px Georgia, serif';
      g.fillText(s.years, w / 2, 92);
      g.fillStyle = '#f7f0e1';
      g.font = '52px Georgia, serif';
      const title = s.title.length > 34 ? s.title.slice(0, 33) + '…' : s.title;
      g.fillText(title, w / 2, 172);
      g.font = 'italic 40px Georgia, serif'; g.fillStyle = '#d9c491';
      g.fillText('word: ' + s.badgeWord, w / 2, 228);
    }, 1024, 256);
    const plaque = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 0.675),
      new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.6 }));
    plaque.position.set(0, 1.08, 0.02);
    plaque.userData.stationIndex = i;
    group.add(plaque);
    stationMeshes.push(plaque);

    // Abstract mannequin beside the panel
    const man = new THREE.Group();
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.27, 0.55, 6, 18),
      new THREE.MeshStandardMaterial({ color: ERA_COLORS[i], roughness: 0.85 }));
    torso.scale.set(1, 1, 0.72);
    torso.position.y = 1.45; torso.castShadow = true;
    man.add(torso);
    const skirt = new THREE.Mesh(new THREE.ConeGeometry(0.52, 0.95, 26, 1, true),
      new THREE.MeshStandardMaterial({ color: ERA_COLORS[i], roughness: 0.95, side: THREE.DoubleSide }));
    skirt.position.y = 0.78; skirt.castShadow = true;
    man.add(skirt);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.85, 10),
      new THREE.MeshStandardMaterial({ color: 0x3a2a1c }));
    pole.position.y = 0.42;
    man.add(pole);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.38, 0.07, 22),
      new THREE.MeshStandardMaterial({ color: 0x5a3d24 }));
    base.position.y = 0.035;
    man.add(base);
    man.position.set(i % 2 ? 1.72 : -1.72, 0, 0.55);
    group.add(man);

    scene.add(group);
  });
}

/* ---------- Controls ---------- */
function bindControls() {
  const el = renderer.domElement;
  const pointers = new Map();
  let lastX = 0, lastY = 0, downX = 0, downY = 0, downT = 0, pinchDist = 0;
  el.addEventListener('pointerdown', e => {
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    lastX = downX = e.clientX; lastY = downY = e.clientY; downT = performance.now();
    if (pointers.size === 2) {
      const pts = [...pointers.values()];
      pinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    }
    el.setPointerCapture(e.pointerId);
  });
  el.addEventListener('pointermove', e => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const pts = [...pointers.values()];
      const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (pinchDist > 0) camDist = Math.max(3.4, Math.min(7.2, camDist * pinchDist / d));
      pinchDist = d;
      return;
    }
    if (state.mode === 'guided') return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    camYaw -= dx * 0.0042;
    camPitch = Math.max(0.08, Math.min(0.72, camPitch + dy * 0.003));
  });
  const endPointer = e => {
    const wasTap = pointers.size === 1;
    pointers.delete(e.pointerId);
    if (wasTap) {
      const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (moved < 7 && performance.now() - downT < 450) pickStation(e.clientX, e.clientY);
    }
  };
  el.addEventListener('pointerup', endPointer);
  el.addEventListener('pointercancel', endPointer);
  el.addEventListener('wheel', e => {
    if (state.mode === 'guided') return;
    e.preventDefault();
    camDist = Math.max(3.4, Math.min(7.2, camDist + Math.sign(e.deltaY) * 0.45));
  }, { passive: false });
  addEventListener('keydown', e => {
    keys[e.key.toLowerCase()] = true;
    if ((e.key === 'e' || e.key === 'E' || e.key === 'Enter') &&
        state.mode === 'free' && nearestStation >= 0 &&
        !$('#panel').classList.contains('open')) {
      openStation(nearestStation);
    }
  });
  addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
  document.querySelectorAll('#touch button').forEach(b => {
    const k = b.dataset.move;
    const on = e => { e.preventDefault(); touchMove[k] = true; };
    const off = () => { touchMove[k] = false; };
    b.addEventListener('pointerdown', on);
    b.addEventListener('pointerup', off);
    b.addEventListener('pointerleave', off);
    b.addEventListener('pointercancel', off);
  });
}

function pickStation(clientX, clientY) {
  if (!THREE || !camera) return;
  const ndc = new THREE.Vector2((clientX / innerWidth) * 2 - 1, -(clientY / innerHeight) * 2 + 1);
  const ray = new THREE.Raycaster();
  ray.setFromCamera(ndc, camera);
  const hit = ray.intersectObjects(stationMeshes, false)[0];
  if (hit) openStation(hit.object.userData.stationIndex);
}

function moveCameraToStation(index, done) {
  if (!state.threeReady) { // Three.js still loading: walk there once ready
    pendingStationMove = { index, done };
    return;
  }
  const { pos, view } = stationWorld[index];
  // Protagonist walks to the viewpoint, slightly to the side so both she
  // and the illustrated panel stay visible, then faces the station.
  const toStation = pos.clone().sub(view).setY(0).normalize();
  const side = new THREE.Vector3(-toStation.z, 0, toStation.x);
  const target = view.clone().add(side.multiplyScalar(-1.15));
  const dist = Math.hypot(target.x - player.x, target.z - player.z);
  camAnim = {
    start: performance.now(),
    dur: reducedMotion ? 0.01 : Math.max(1.6, Math.min(3.6, dist / 2.5)),
    from: { x: player.x, z: player.z, heading: player.heading, camYaw, camPitch, camDist },
    to: {
      x: target.x, z: target.z,
      heading: Math.atan2(toStation.x, toStation.z),
      camYaw: Math.atan2(-toStation.x, -toStation.z),
      camPitch: 0.36, camDist: 5.8,
    },
    done,
  };
}

function onResize() {
  if (!renderer || !camera) return;
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
}

const clock = { last: performance.now() };
function animate() {
  requestAnimationFrame(animate);
  const now = performance.now();
  const dt = Math.min(0.05, (now - clock.last) / 1000);
  clock.last = now;
  if (!renderer) return;
  player.moving = false; player.speed = 0;

  if (camAnim) {
    const t = Math.min(1, (now - camAnim.start) / (camAnim.dur * 1000));
    const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; // easeInOut
    const nx = THREE.MathUtils.lerp(camAnim.from.x, camAnim.to.x, e);
    const nz = THREE.MathUtils.lerp(camAnim.from.z, camAnim.to.z, e);
    const step = Math.hypot(nx - player.x, nz - player.z);
    player.x = nx; player.z = nz;
    player.moving = step > 0.0005 && t < 1;
    player.speed = dt > 0 ? step / dt : 0;
    // Face the walking direction, settling to face the station at the end.
    if (step > 0.001 && t < 0.88) {
      const walkHeading = Math.atan2(camAnim.to.x - camAnim.from.x, camAnim.to.z - camAnim.from.z);
      player.heading = angleLerp(player.heading, walkHeading, 1 - Math.exp(-dt * 7));
    } else {
      player.heading = angleLerp(player.heading, camAnim.to.heading, 1 - Math.exp(-dt * 5));
    }
    camYaw = angleLerp(camAnim.from.camYaw, camAnim.to.camYaw, e);
    camPitch = THREE.MathUtils.lerp(camAnim.from.camPitch, camAnim.to.camPitch, e);
    camDist = THREE.MathUtils.lerp(camAnim.from.camDist, camAnim.to.camDist, e);
    if (t >= 1) { const cb = camAnim.done; camAnim = null; if (cb) cb(); }
  } else if (state.mode === 'free') {
    if (touchMove.left) camYaw += dt * 1.7;
    if (touchMove.right) camYaw -= dt * 1.7;
    let f = 0, r = 0;
    if (keys.w || keys.arrowup || touchMove.forward) f += 1;
    if (keys.s || keys.arrowdown || touchMove.back) f -= 1;
    if (keys.d || keys.arrowright) r += 1;
    if (keys.a || keys.arrowleft) r -= 1;
    if (f || r) {
      const len = Math.hypot(f, r); f /= len; r /= len;
      const fx = -Math.sin(camYaw), fz = -Math.cos(camYaw);
      const rx = Math.cos(camYaw), rz = -Math.sin(camYaw);
      const mx = fx * f + rx * r, mz = fz * f + rz * r;
      const speed = 3.1;
      player.x += mx * speed * dt;
      player.z += mz * speed * dt;
      collidePlayer();
      player.heading = angleLerp(player.heading, Math.atan2(mx, mz), 1 - Math.exp(-dt * 10));
      player.moving = true; player.speed = speed;
    }
  }

  updateProtagonist(dt, now);
  applyCamera(dt);

  // Proximity prompt (free exploration), based on protagonist position.
  if (state.mode === 'free' && stationWorld.length) {
    let best = -1, bestD = 1e9;
    stationWorld.forEach((sw, i) => {
      const d = Math.hypot(player.x - sw.pos.x, player.z - sw.pos.z);
      if (d < bestD) { bestD = d; best = i; }
    });
    nearestStation = bestD < 4.6 ? best : -1;
    const prompt = $('#prompt');
    const show = nearestStation >= 0 && !$('#panel').classList.contains('open') ? nearestStation : -1;
    if (show !== promptStation) {
      promptStation = show;
      if (show >= 0) {
        const s = stations[show];
        prompt.innerHTML = `${s.years} · ${s.title}
          <button class="btn small" id="promptOpen">Open station</button>`;
        prompt.style.display = 'block';
        $('#promptOpen').onclick = () => openStation(show);
      } else {
        prompt.style.display = 'none';
      }
    }
  } else {
    nearestStation = -1;
    if (promptStation !== -1) { promptStation = -1; $('#prompt').style.display = 'none'; }
  }

  renderer.render(scene, camera);
}

/* ---------- Deep links / automated checks ---------- */
const params = new URLSearchParams(location.search);
window.__atelier = { state, stations, openStation, show2D, enter3D, guidedGo,
  player, get protagonist() { return protagonist; },
  get camera() { return camera; },
  get nearestStation() { return nearestStation; } };
if (params.get('mode') === '2d') show2D();
else if (params.get('mode') === 'free') enter3D('free');
else if (params.get('mode') === 'guided') { enter3D('guided'); guidedGo(0); }
if (params.has('station')) {
  const i = Math.max(0, Math.min(5, parseInt(params.get('station'), 10) || 0));
  if (state.mode === 'start') enter3D('free');
  setTimeout(() => {
    moveCameraToStation(i, () => {
      openStation(i, { focus: false });
      if (params.get('answer') === 'correct') {
        const btns = document.querySelectorAll('#panelQuiz .quiz-options button');
        if (btns[stations[i].quiz.correctIndex]) btns[stations[i].quiz.correctIndex].click();
      }
      document.title += ' [ready]';
    });
  }, 600);
}
