(() => {
  'use strict';

  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];

  /* ---------- Bank soal: [soal, jawaban benar, [3 pengecoh]] ---------- */
  const BANK = {
    SMP: {
      mudah: [
        ['x + 5 = 12, maka x = …', '7', ['17', '5', '6']],
        ['3x = 18, maka x = …', '6', ['15', '9', '21']],
        ['x − 4 = 9, maka x = …', '13', ['5', '36', '14']],
        ['2x + 3 = 11, maka x = …', '4', ['7', '5', '8']],
        ['Sederhanakan: 3a + 2a', '5a', ['6a', '5a²', 'a']],
        ['Jika x = 3, nilai 2x + 1 adalah …', '7', ['6', '8', '5']],
        ['x/4 = 5, maka x = …', '20', ['9', '1,25', '16']],
        ['5x − 2 = 13, maka x = …', '3', ['2', '5', '4']]
      ],
      sedang: [
        ['3x + 7 = 22, maka x = …', '5', ['3', '7', '9']],
        ['2(x − 3) = 10, maka x = …', '8', ['2', '5', '13']],
        ['5x − 4 = 2x + 8, maka x = …', '4', ['2', '3', '6']],
        ['Faktorkan: x² + 5x + 6', '(x + 2)(x + 3)', ['(x + 1)(x + 6)', '(x − 2)(x − 3)', '(x + 2)(x + 4)']],
        ['4x − 9 = 3, maka x = …', '3', ['2', '4', '−3']],
        ['Sederhanakan: 2(3x + 4) − 5x', 'x + 8', ['x + 4', '11x + 8', 'x + 12']],
        ['x/2 + 3 = 7, maka x = …', '8', ['5', '14', '2']],
        ['Panjang persegi panjang x + 3 cm dan lebarnya x cm. Jika kelilingnya 30 cm, maka x = …', '6', ['7', '9', '12']]
      ],
      sulit: [
        ['Penyelesaian positif dari x² − 16 = 0 adalah …', '4', ['8', '16', '2']],
        ['Faktorkan: x² − 5x + 6', '(x − 2)(x − 3)', ['(x + 2)(x + 3)', '(x − 1)(x − 6)', '(x − 2)(x + 3)']],
        ['Akar positif dari x² + 2x − 15 = 0 adalah …', '3', ['5', '15', '1']],
        ['Jabarkan: (2x + 1)(x − 3)', '2x² − 5x − 3', ['2x² − 7x − 3', '2x² + 5x − 3', '2x² − 5x + 3']],
        ['Jumlah dua bilangan 20 dan selisihnya 6. Bilangan yang lebih besar adalah …', '13', ['14', '7', '16']],
        ['Jika x + y = 10 dan x − y = 4, maka xy = …', '21', ['24', '30', '40']],
        ['Gradien garis y = 3x − 5 adalah …', '3', ['−5', '5', '1/3']],
        ['Jika 2x − 3y = 12 dan x = 9, maka y = …', '2', ['6', '−2', '10']]
      ]
    },
    SMA: {
      mudah: [
        ['|x| = 5, maka x = …', '5 atau −5', ['5 saja', '−5 saja', '25']],
        ['Himpunan penyelesaian 2x − 7 < 5 adalah …', 'x < 6', ['x > 6', 'x < 1', 'x < −1']],
        ['Nilai 2³ · 2² adalah …', '32', ['64', '16', '10']],
        ['Bentuk sederhana √50 adalah …', '5√2', ['25√2', '10√2', '5√10']],
        ['Akar-akar x² − 7x + 12 = 0 adalah …', '3 dan 4', ['2 dan 6', '−3 dan −4', '1 dan 12']],
        ['Nilai log₂ 8 adalah …', '3', ['4', '2', '16']],
        ['Jika f(x) = 2x + 3, maka f(4) = …', '11', ['8', '14', '9']],
        ['Jumlah akar-akar x² − 6x + 5 = 0 adalah …', '6', ['5', '−6', '1']]
      ],
      sedang: [
        ['Barisan aritmetika dengan suku pertama 3 dan beda 4. Suku ke-10 adalah …', '39', ['43', '36', '40']],
        ['Diskriminan dari x² − 4x + 1 = 0 adalah …', '12', ['8', '20', '0']],
        ['Titik puncak grafik y = x² − 6x + 5 adalah …', '(3, −4)', ['(3, 4)', '(−3, −4)', '(6, 5)']],
        ['Nilai log₃ 81 + log₂ 8 adalah …', '7', ['11', '5', '9']],
        ['Penyelesaian x² − 5x + 6 < 0 adalah …', '2 < x < 3', ['x < 2 atau x > 3', 'x < 3', '−3 < x < −2']],
        ['Jika f(x) = x² dan g(x) = x + 2, maka (f ∘ g)(3) = …', '25', ['11', '15', '29']],
        ['Barisan geometri a = 2 dan r = 3. Jumlah 4 suku pertama adalah …', '80', ['54', '160', '40']],
        ['Nilai lim x→2 (x² − 4)/(x − 2) adalah …', '4', ['0', '2', 'tak terdefinisi']]
      ],
      sulit: [
        ['Jika f(x) = x³ − 3x² + 2x, maka f′(2) = …', '2', ['0', '4', '6']],
        ['Nilai ∫₀¹ (6x² + 4x) dx adalah …', '4', ['10', '6', '2']],
        ['Nilai minimum f(x) = x² − 4x + 7 adalah …', '3', ['7', '4', '11']],
        ['Penyelesaian 2²ˣ − 5·2ˣ + 4 = 0 adalah …', 'x = 0 atau x = 2', ['x = 1 atau x = 4', 'x = 0 atau x = 4', 'x = 2 saja']],
        ['Determinan matriks [[2, 3], [1, 4]] adalah …', '5', ['11', '−5', '8']],
        ['Jika x₁ dan x₂ akar 2x² − 8x + 3 = 0, maka x₁² + x₂² = …', '13', ['16', '19', '10']],
        ['Jumlah deret geometri tak hingga 8 + 4 + 2 + … adalah …', '16', ['12', '32', '14']],
        ['Nilai lim x→∞ (3x² + 2x)/(x² − 5) adalah …', '3', ['0', '2', '∞']]
      ]
    }
  };

  const SIZE = { mudah: 11, sedang: 13, sulit: 15 };
  const GATES = 8;
  const LIVES = 5;

  /* ---------- Elemen & warna ---------- */
  const cv = $('#cv');
  const ctx = cv.getContext('2d');
  const css = getComputedStyle(document.documentElement);
  const C = n => css.getPropertyValue(n).trim();

  const S = { j: 'SMP', l: 'mudah', n: 11, g: [], gates: new Map(), px: 1, py: 1, lives: LIVES, solved: 0, busy: false, over: false };

  const shuffle = a => {
    for (let i = a.length - 1; i > 0; i--) {
      const k = Math.floor(Math.random() * (i + 1));
      [a[i], a[k]] = [a[k], a[i]];
    }
    return a;
  };
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  /* ---------- Suara ---------- */
  let ac = null, soundOn = true, timer = null, step = 0;
  const CHORDS = [
    [262, 330, 392, 330], [349, 440, 523, 440],
    [392, 494, 587, 494], [262, 330, 392, 330]
  ];

  function initAudio() {
    try {
      if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
    } catch (e) { ac = null; }
  }

  function tone(f, d, type, vol, delay) {
    if (!soundOn || !ac) return;
    const t = ac.currentTime + (delay || 0);
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = type || 'sine';
    o.frequency.value = f;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g);
    g.connect(ac.destination);
    o.start(t);
    o.stop(t + d);
  }

  function music() {
    clearInterval(timer);
    timer = null;
    if (!soundOn || !ac) return;
    timer = setInterval(() => {
      const chord = CHORDS[Math.floor(step / 4) % CHORDS.length];
      tone(chord[step % 4], 0.45, 'triangle', 0.035);
      step++;
    }, 380);
  }

  const sfx = {
    good() { tone(523, .15, 'square', .05); tone(784, .25, 'square', .05, .12); },
    bad() { tone(196, .3, 'sawtooth', .05); tone(147, .4, 'sawtooth', .05, .15); },
    win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, .25, 'square', .05, i * .14)); },
    lose() { [392, 330, 262, 196].forEach((f, i) => tone(f, .3, 'sawtooth', .05, i * .18)); }
  };

  $('#snd').addEventListener('click', () => {
    soundOn = !soundOn;
    $('#snd').textContent = soundOn ? '🔊' : '🔇';
    if (soundOn) initAudio();
    music();
  });

  document.addEventListener('visibilitychange', () => {
    if (!ac) return;
    if (document.hidden) ac.suspend(); else if (soundOn) ac.resume();
  });

  /* ---------- Labirin ---------- */
  function buildMaze(n) {
    const g = Array.from({ length: n }, () => Array(n).fill(1));
    const stack = [[1, 1]];
    g[1][1] = 0;
    while (stack.length) {
      const [x, y] = stack[stack.length - 1];
      const nb = shuffle([[2, 0], [-2, 0], [0, 2], [0, -2]])
        .map(([dx, dy]) => [x + dx, y + dy, dx, dy])
        .filter(([a, b]) => a > 0 && b > 0 && a < n - 1 && b < n - 1 && g[b][a] === 1);
      if (!nb.length) { stack.pop(); continue; }
      const [a, b, dx, dy] = nb[0];
      g[y + dy / 2][x + dx / 2] = 0;
      g[b][a] = 0;
      stack.push([a, b]);
    }
    return g;
  }

  function solvePath(g, n) {
    const goal = n - 2;
    const prev = new Map();
    const q = [[1, 1]];
    prev.set('1,1', null);
    while (q.length) {
      const [x, y] = q.shift();
      if (x === goal && y === goal) break;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const a = x + dx, b = y + dy, k = a + ',' + b;
        if (g[b] && g[b][a] === 0 && !prev.has(k)) {
          prev.set(k, [x, y]);
          q.push([a, b]);
        }
      }
    }
    const path = [];
    let cur = [goal, goal];
    while (cur) { path.unshift(cur); cur = prev.get(cur[0] + ',' + cur[1]); }
    return path;
  }

  function newGame() {
    const n = SIZE[S.l];
    S.n = n;
    S.g = buildMaze(n);
    const path = solvePath(S.g, n);
    const qs = BANK[S.j][S.l];
    S.gates = new Map();
    for (let k = 0; k < GATES; k++) {
      const idx = Math.round((path.length - 1) * (k + 1) / (GATES + 1));
      const [x, y] = path[idx];
      S.gates.set(x + ',' + y, { x, y, q: qs[k], no: k + 1, open: false });
    }
    S.px = 1; S.py = 1;
    S.lives = LIVES; S.solved = 0;
    S.busy = false; S.over = false;
    hud();
    draw();
  }

  /* ---------- Gambar ---------- */
  function draw() {
    const n = S.n, T = cv.width / n;
    ctx.clearRect(0, 0, cv.width, cv.height);

    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        if (S.g[y][x] === 1) {
          ctx.fillStyle = C('--ink');
          ctx.fillRect(x * T, y * T, T + 0.5, T + 0.5);
        } else {
          ctx.fillStyle = '#fff';
          ctx.fillRect(x * T, y * T, T, T);
          ctx.strokeStyle = C('--grid');
          ctx.lineWidth = 1;
          ctx.strokeRect(x * T + .5, y * T + .5, T - 1, T - 1);
        }
      }
    }

    // Pintu keluar
    const ex = (n - 2) * T, ey = (n - 2) * T;
    ctx.fillStyle = C('--good');
    ctx.fillRect(ex, ey, T, T);
    ctx.fillStyle = '#fff';
    ctx.fillRect(ex + T * .3, ey + T * .18, T * .07, T * .64);
    ctx.beginPath();
    ctx.moveTo(ex + T * .37, ey + T * .18);
    ctx.lineTo(ex + T * .78, ey + T * .34);
    ctx.lineTo(ex + T * .37, ey + T * .5);
    ctx.closePath();
    ctx.fill();

    // Gerbang
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    S.gates.forEach(gt => {
      if (gt.open) return;
      const gx = gt.x * T, gy = gt.y * T, r = T * .16;
      ctx.fillStyle = C('--gate');
      ctx.beginPath();
      ctx.roundRect(gx + 2, gy + 2, T - 4, T - 4, r);
      ctx.fill();
      ctx.strokeStyle = C('--ink');
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = C('--ink');
      ctx.font = '800 ' + (T * .5) + 'px "Trebuchet MS", system-ui, sans-serif';
      ctx.fillText(gt.no, gx + T / 2, gy + T / 2 + 1);
    });

    // Pemain
    const cx = S.px * T + T / 2, cy = S.py * T + T / 2;
    ctx.fillStyle = C('--accent');
    ctx.beginPath();
    ctx.arc(cx, cy, T * .38, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = C('--ink');
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = 'italic 700 ' + (T * .55) + 'px Cambria, Georgia, serif';
    ctx.fillText('x', cx, cy + T * .02);
  }

  function hud() {
    $('#hLvl').textContent = S.j + ', ' + cap(S.l);
    $('#hGate').textContent = 'Gerbang ' + S.solved + '/' + GATES;
    $('#hLife').textContent = '♥'.repeat(Math.max(S.lives, 0)) + '♡'.repeat(LIVES - Math.max(S.lives, 0));
    $('#hLife').setAttribute('aria-label', 'Nyawa tersisa ' + Math.max(S.lives, 0));
  }

  /* ---------- Gerak ---------- */
  function move(dx, dy) {
    if (S.busy || S.over) return;
    const nx = S.px + dx, ny = S.py + dy;
    if (!S.g[ny] || S.g[ny][nx] !== 0) return;
    const gate = S.gates.get(nx + ',' + ny);
    if (gate && !gate.open) { ask(gate); return; }
    S.px = nx; S.py = ny;
    draw();
    if (nx === S.n - 2 && ny === S.n - 2) finish(true);
  }

  /* ---------- Soal ---------- */
  function ask(gate) {
    S.busy = true;
    const q = gate.q;
    $('#qn').textContent = 'Gerbang ' + gate.no + ' dari ' + GATES;
    $('#qt').textContent = q[0];
    const box = $('#ans');
    box.innerHTML = '';
    shuffle([q[1], ...q[2]]).forEach(opt => {
      const b = document.createElement('button');
      b.className = 'a';
      b.type = 'button';
      b.textContent = opt;
      b.addEventListener('click', () => pick(b, opt, gate));
      box.appendChild(b);
    });
    const fb = $('#fb');
    fb.textContent = '';
    fb.className = 'fb';
    $('#qOv').classList.add('on');
    box.firstChild.focus();
  }

  function pick(btn, opt, gate) {
    const btns = $$('#ans button');
    btns.forEach(b => { b.disabled = true; });
    const fb = $('#fb');
    if (opt === gate.q[1]) {
      btn.classList.add('ok');
      fb.textContent = 'Benar! Gerbang terbuka.';
      fb.className = 'fb ok';
      sfx.good();
      setTimeout(() => {
        $('#qOv').classList.remove('on');
        gate.open = true;
        S.solved++;
        S.px = gate.x; S.py = gate.y;
        S.busy = false;
        hud();
        draw();
      }, 900);
    } else {
      btn.classList.add('bad');
      const right = btns.find(b => b.textContent === gate.q[1]);
      if (right) right.classList.add('ok');
      S.lives--;
      hud();
      fb.textContent = 'Belum tepat. Jawaban yang benar: ' + gate.q[1];
      fb.className = 'fb bad';
      sfx.bad();
      setTimeout(() => {
        $('#qOv').classList.remove('on');
        S.busy = false;
        if (S.lives <= 0) finish(false);
      }, 1800);
    }
  }

  /* ---------- Akhir permainan ---------- */
  function finish(win) {
    S.over = true;
    const stars = win ? (S.lives >= 4 ? 3 : S.lives >= 2 ? 2 : 1) : 0;
    $('#eT').textContent = win ? 'Kamu berhasil keluar!' : 'Nyawa habis';
    $('#eS').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    $('#eS').setAttribute('aria-label', stars + ' dari 3 bintang');
    $('#eP').textContent = win
      ? 'Semua ' + GATES + ' gerbang terbuka dengan sisa nyawa ' + S.lives + ' dari ' + LIVES + '.'
      : 'Kamu membuka ' + S.solved + ' dari ' + GATES + ' gerbang. Coba lagi, labirinnya akan berbeda.';
    win ? sfx.win() : sfx.lose();
    setTimeout(() => {
      $('#eOv').classList.add('on');
      $('#again').focus();
    }, win ? 250 : 400);
  }

  /* ---------- Menu & kontrol ---------- */
  function showMenu() {
    $('#eOv').classList.remove('on');
    $('#qOv').classList.remove('on');
    S.busy = false;
    $('#game').hidden = true;
    $('#menu').hidden = false;
  }

  function choose(rowId, attr, key) {
    $$('#' + rowId + ' .opt').forEach(b => {
      b.addEventListener('click', () => {
        $$('#' + rowId + ' .opt').forEach(o => o.setAttribute('aria-pressed', 'false'));
        b.setAttribute('aria-pressed', 'true');
        S[key] = b.dataset[attr];
      });
    });
  }
  choose('jRow', 'j', 'j');
  choose('lRow', 'l', 'l');

  $('#start').addEventListener('click', () => {
    initAudio();
    music();
    $('#menu').hidden = true;
    $('#game').hidden = false;
    newGame();
  });
  $('#again').addEventListener('click', () => {
    $('#eOv').classList.remove('on');
    newGame();
  });
  $('#toMenu').addEventListener('click', showMenu);
  $('#eMenu').addEventListener('click', showMenu);

  $$('.pad button').forEach(b => {
    b.addEventListener('pointerdown', e => {
      e.preventDefault();
      const [dx, dy] = b.dataset.d.split(',').map(Number);
      move(dx, dy);
    });
  });

  const KEYS = {
    ArrowUp: [0, -1], w: [0, -1], W: [0, -1],
    ArrowDown: [0, 1], s: [0, 1], S: [0, 1],
    ArrowLeft: [-1, 0], a: [-1, 0], A: [-1, 0],
    ArrowRight: [1, 0], d: [1, 0], D: [1, 0]
  };
  document.addEventListener('keydown', e => {
    if ($('#game').hidden) return;
    const d = KEYS[e.key];
    if (!d) return;
    e.preventDefault();
    move(d[0], d[1]);
  });
})();