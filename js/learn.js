// "How to play Sudoku": a step-by-step lesson for complete beginners.
// One idea per screen; on most screens the player finds the answer and is told
// why a wrong number does not fit. Used by app.js (route #/learn/<step>).
(function () {
  'use strict';
  // The finished grid every example is taken from.
  const SOL = '534678912672195348198342567859761423426853791713924856961537284287419635345286179';
  const at = (r, c) => r * 9 + c;
  const line = (n, f) => Array.from({ length: n }, (_, k) => f(k));
  const rowOf = (i) => Math.floor(i / 9), colOf = (i) => i % 9;
  const boxOf = (i) => Math.floor(rowOf(i) / 3) * 3 + Math.floor(colOf(i) / 3);
  const rowCells = (r) => line(9, (c) => at(r, c));
  const colCells = (c) => line(9, (r) => at(r, c));
  const boxCells = (b) => line(9, (k) => at(Math.floor(b / 3) * 3 + Math.floor(k / 3), (b % 3) * 3 + (k % 3)));
  const STARTERS = [0, 1, 4, 9, 12, 13, 14, 19, 20, 25, 27, 31, 35, 36, 39, 41, 44, 45, 49, 53, 55, 60, 61, 66, 67, 68, 71, 76, 79, 80];
  const ALL = line(81, (i) => i);

  // show: cells with a number; ask: empty cells to fill; area: highlighted cells;
  // find: { digit, box, cell } = tap the only cell where the digit fits.
  const PRACTICE = [13, 15, 21, 26, 29, 36, 50, 59, 65, 67, 78, 79];
  const STEPS = [
    { show: ALL, given: STARTERS },
    { show: rowCells(4), area: rowCells(4), ask: [at(4, 4)] },
    { show: colCells(2), area: colCells(2), ask: [at(6, 2)] },
    { show: boxCells(2), area: boxCells(2), ask: [at(1, 7)] },
    { show: [at(4, 1), at(4, 2), at(4, 8), at(1, 4), at(6, 4), at(8, 4), at(3, 3), at(5, 5)],
      area: [...rowCells(4), ...colCells(4), ...boxCells(4)], ask: [at(4, 4)] },
    { show: [at(7, 2), at(8, 7), at(3, 3), at(0, 4)],
      area: [...rowCells(7), ...rowCells(8), ...colCells(3), ...colCells(4)], find: { digit: 7, box: 7, cell: at(6, 5) } },
    { controls: true },
    { show: ALL, given: ALL.filter((i) => !PRACTICE.includes(i)), ask: PRACTICE, practice: true },
  ];

  const T = {
    en: {
      title: 'How to play Sudoku', step: (n, of) => `Step ${n} of ${of}`, back: 'Back', next: 'Next', skip: 'Skip this step',
      hint: 'Help me', start: 'Play an easy puzzle', again: 'Read it again from the start',
      dupRow: (d) => `Not ${d}: there is already a ${d} in this row (shown in red). Try another number.`,
      dupCol: (d) => `Not ${d}: there is already a ${d} in this column (shown in red). Try another number.`,
      dupBox: (d) => `Not ${d}: there is already a ${d} in this box (shown in red). Try another number.`,
      noRow: (d) => `Not here: this row already has a ${d} (shown in red). Try another cell.`,
      noCol: (d) => `Not here: this column already has a ${d} (shown in red). Try another cell.`,
      outside: 'Look inside the box with the thick blue outline.',
      left: (n) => n === 1 ? 'Correct! One empty cell left.' : `Correct! ${n} empty cells left.`,
      hintText: (d) => `Look at the blue cell. Its row, column and box already have every number except ${d}. Tap ${d}.`,
      steps: [
        { h: 'What is Sudoku?', p: ['Sudoku is a number puzzle. There is no arithmetic, only looking and thinking.',
          'The grid has 81 small squares, called <b>cells</b>. Some numbers are given at the start (black). You fill in the rest (blue).',
          'This is what a finished puzzle looks like. Every <b>row</b>, every <b>column</b> and every <b>3×3 box</b> has all the numbers from 1 to 9, each one <b>only once</b>.'] },
        { h: 'Rule 1: the row', p: ['A <b>row</b> goes from left to right. It must have the numbers 1 to 9, each one once.',
          'This row is missing one number. Count 1, 2, 3… and see which one is not there. <b>Tap it below.</b>'],
          ok: 'Well done! The row had every number except 5, so the empty cell is 5.' },
        { h: 'Rule 2: the column', p: ['A <b>column</b> goes from top to bottom. It also needs the numbers 1 to 9, each one once.',
          '<b>Which number is missing from this column?</b>'],
          ok: 'Correct! The only number missing from the column was 1.' },
        { h: 'Rule 3: the box', p: ['The thick lines divide the grid into nine <b>boxes</b> of 3×3 cells. Each box needs the numbers 1 to 9 too.',
          '<b>Which number is missing from this box?</b>'],
          ok: 'Correct! The missing number was 4. Those are all the rules of Sudoku.' },
        { h: 'All three rules together', p: ['Usually the row alone is not enough. Look at the blue cell and cross out every number you can see in its <b>row</b>, its <b>column</b> and its <b>box</b>.',
          '<b>Only one number is left. Which one?</b>'],
          ok: 'Excellent! The row has 1, 2, 6. The column has 3, 8, 9. The box has 4, 7. Only 5 is left.' },
        { h: 'Where does the number go?', p: ['Here is a second way: choose a number and look for its place. Let’s put a <b>7</b> in the box with the blue outline.',
          'Every 7 “closes” its own row and column, because a second 7 cannot go there. The closed cells are coloured.',
          '<b>Tap the only cell in the box where 7 can go.</b>'],
          ok: 'Exactly! All the other cells in the box were closed, so 7 goes here. You will use this trick all the time.' },
        { h: 'The buttons in the game', p: ['This is how you play on the screen:'], list: [
          ['<span class="lx-key sel"></span>', 'Tap an empty cell. It turns blue, and its row, column and box are lightly coloured to help you.'],
          ['<span class="lx-key">5</span>', 'Tap a number under the grid to put it in the cell.'],
          ['<span class="lx-key">⌫</span>', 'Erases the number in the cell, so you can change your mind.'],
          ['<span class="lx-key err">5</span>', 'A red number breaks a rule: the same number is already in the row, column or box.'],
          ['<span class="lx-key wide">Check</span>', 'Tells you whether your numbers so far are correct. Wrong ones turn red.'],
          ['<span class="lx-key wide">Restart</span>', 'Clears your numbers and starts the puzzle again.']],
          after: 'There is no clock. Your numbers are saved, so you can stop and continue another day.' },
        { h: 'Your turn!', p: ['Only 12 cells are empty. Tap an empty cell, then tap its number. If you get stuck, tap “Help me”.'],
          ok: 'Congratulations! You finished your first Sudoku.',
          tips: ['Start with the rows, columns or boxes that have the most numbers.', 'Do not guess. If you are not sure, leave the cell and look somewhere else.',
            'Every new number helps you find the next one, so look again at places you have already checked.'], tipsH: 'Three tips for later' },
      ],
    },
    el: {
      title: 'Πώς παίζεται το Sudoku', step: (n, of) => `Βήμα ${n} από ${of}`, back: 'Πίσω', next: 'Επόμενο', skip: 'Παράλειψη βήματος',
      hint: 'Βοήθεια', start: 'Παίξτε ένα εύκολο sudoku', again: 'Διαβάστε το ξανά από την αρχή',
      dupRow: (d) => `Όχι το ${d}: υπάρχει ήδη ${d} σε αυτή τη γραμμή (με κόκκινο). Δοκιμάστε άλλον αριθμό.`,
      dupCol: (d) => `Όχι το ${d}: υπάρχει ήδη ${d} σε αυτή τη στήλη (με κόκκινο). Δοκιμάστε άλλον αριθμό.`,
      dupBox: (d) => `Όχι το ${d}: υπάρχει ήδη ${d} σε αυτό το τετράγωνο (με κόκκινο). Δοκιμάστε άλλον αριθμό.`,
      noRow: (d) => `Όχι εδώ: αυτή η γραμμή έχει ήδη ${d} (με κόκκινο). Δοκιμάστε άλλο κελί.`,
      noCol: (d) => `Όχι εδώ: αυτή η στήλη έχει ήδη ${d} (με κόκκινο). Δοκιμάστε άλλο κελί.`,
      outside: 'Κοιτάξτε μέσα στο τετράγωνο με το χοντρό μπλε περίγραμμα.',
      left: (n) => n === 1 ? 'Σωστά! Μένει ένα άδειο κελί.' : `Σωστά! Μένουν ${n} άδεια κελιά.`,
      hintText: (d) => `Κοιτάξτε το μπλε κελί. Η γραμμή, η στήλη και το τετράγωνό του έχουν ήδη όλους τους αριθμούς εκτός από το ${d}. Πατήστε το ${d}.`,
      steps: [
        { h: 'Τι είναι το Sudoku;', p: ['Το Sudoku είναι ένας γρίφος με αριθμούς. Δεν έχει πράξεις, μόνο παρατήρηση και σκέψη.',
          'Ο πίνακας έχει 81 μικρά κουτάκια, που τα λέμε <b>κελιά</b>. Κάποιοι αριθμοί δίνονται από την αρχή (μαύροι). Τους υπόλοιπους τους συμπληρώνετε εσείς (μπλε).',
          'Έτσι είναι ένα λυμένο sudoku. Κάθε <b>γραμμή</b>, κάθε <b>στήλη</b> και κάθε <b>τετράγωνο 3×3</b> έχει όλους τους αριθμούς από το 1 ως το 9, τον καθένα <b>μόνο μία φορά</b>.'] },
        { h: 'Κανόνας 1: η γραμμή', p: ['Η <b>γραμμή</b> πηγαίνει από αριστερά προς τα δεξιά. Πρέπει να έχει τους αριθμούς από το 1 ως το 9, τον καθένα μία φορά.',
          'Από αυτή τη γραμμή λείπει ένας αριθμός. Μετρήστε 1, 2, 3… και δείτε ποιος δεν υπάρχει. <b>Πατήστε τον πιο κάτω.</b>'],
          ok: 'Μπράβο! Η γραμμή είχε όλους τους αριθμούς εκτός από το 5, άρα στο άδειο κελί μπαίνει το 5.' },
        { h: 'Κανόνας 2: η στήλη', p: ['Η <b>στήλη</b> πηγαίνει από πάνω προς τα κάτω. Θέλει κι αυτή τους αριθμούς από το 1 ως το 9, τον καθένα μία φορά.',
          '<b>Ποιος αριθμός λείπει από αυτή τη στήλη;</b>'],
          ok: 'Σωστά! Ο μόνος αριθμός που έλειπε από τη στήλη ήταν το 1.' },
        { h: 'Κανόνας 3: το τετράγωνο', p: ['Οι χοντρές γραμμές χωρίζουν τον πίνακα σε εννέα <b>τετράγωνα</b> με 3×3 κελιά. Κάθε τετράγωνο θέλει κι αυτό τους αριθμούς από το 1 ως το 9.',
          '<b>Ποιος αριθμός λείπει από αυτό το τετράγωνο;</b>'],
          ok: 'Σωστά! Έλειπε το 4. Αυτοί είναι όλοι οι κανόνες του Sudoku.' },
        { h: 'Και οι τρεις κανόνες μαζί', p: ['Συνήθως η γραμμή μόνη της δεν φτάνει. Κοιτάξτε το μπλε κελί και αποκλείστε κάθε αριθμό που βλέπετε στη <b>γραμμή</b>, στη <b>στήλη</b> και στο <b>τετράγωνό</b> του.',
          '<b>Μένει μόνο ένας αριθμός. Ποιος είναι;</b>'],
          ok: 'Εξαιρετικά! Η γραμμή έχει 1, 2, 6. Η στήλη έχει 3, 8, 9. Το τετράγωνο έχει 4, 7. Μένει μόνο το 5.' },
        { h: 'Πού μπαίνει ο αριθμός;', p: ['Υπάρχει και δεύτερος τρόπος: διαλέγετε έναν αριθμό και ψάχνετε τη θέση του. Ας βάλουμε ένα <b>7</b> στο τετράγωνο με το μπλε περίγραμμα.',
          'Κάθε 7 «κλείνει» τη γραμμή και τη στήλη του, γιατί εκεί δεν μπορεί να μπει δεύτερο 7. Τα κλειστά κελιά είναι χρωματισμένα.',
          '<b>Πατήστε το μόνο κελί του τετραγώνου όπου χωράει το 7.</b>'],
          ok: 'Ακριβώς! Όλα τα άλλα κελιά του τετραγώνου ήταν κλειστά, άρα το 7 μπαίνει εδώ. Αυτό το κόλπο θα το χρησιμοποιείτε συνέχεια.' },
        { h: 'Τα κουμπιά του παιχνιδιού', p: ['Έτσι παίζετε στην οθόνη:'], list: [
          ['<span class="lx-key sel"></span>', 'Πατήστε ένα άδειο κελί. Γίνεται μπλε, και η γραμμή, η στήλη και το τετράγωνό του χρωματίζονται ελαφρά για να σας βοηθούν.'],
          ['<span class="lx-key">5</span>', 'Πατήστε έναν αριθμό κάτω από τον πίνακα για να μπει στο κελί.'],
          ['<span class="lx-key">⌫</span>', 'Σβήνει τον αριθμό του κελιού, αν αλλάξετε γνώμη.'],
          ['<span class="lx-key err">5</span>', 'Ο κόκκινος αριθμός παραβαίνει έναν κανόνα: ο ίδιος αριθμός υπάρχει ήδη στη γραμμή, στη στήλη ή στο τετράγωνο.'],
          ['<span class="lx-key wide">Έλεγχος</span>', 'Σας λέει αν οι αριθμοί που βάλατε ως τώρα είναι σωστοί. Οι λάθος γίνονται κόκκινοι.'],
          ['<span class="lx-key wide">Από την αρχή</span>', 'Σβήνει τους αριθμούς σας και ξεκινά πάλι τον γρίφο.']],
          after: 'Δεν υπάρχει χρονόμετρο. Οι αριθμοί σας αποθηκεύονται, οπότε μπορείτε να σταματήσετε και να συνεχίσετε άλλη μέρα.' },
        { h: 'Η σειρά σας!', p: ['Μόνο 12 κελιά είναι άδεια. Πατήστε ένα άδειο κελί και μετά τον αριθμό του. Αν κολλήσετε, πατήστε «Βοήθεια».'],
          ok: 'Συγχαρητήρια! Τελειώσατε το πρώτο σας Sudoku.',
          tips: ['Ξεκινήστε από τις γραμμές, τις στήλες ή τα τετράγωνα που έχουν τους περισσότερους αριθμούς.', 'Μη μαντεύετε. Αν δεν είστε σίγουροι, αφήστε το κελί και ψάξτε αλλού.',
            'Κάθε νέος αριθμός βοηθάει να βρείτε τον επόμενο, γι’ αυτό ξανακοιτάξτε και σημεία που έχετε ήδη ελέγξει.'], tipsH: 'Τρεις συμβουλές για μετά' },
      ],
    },
  };

  let keyHandler = null;
  // opts: { lang, step (1-based), crumbs (html), playHref }
  function render(root, opts) {
    const L = T[opts.lang];
    const total = STEPS.length;
    const n = Math.min(total, Math.max(1, opts.step || 1));
    const S = STEPS[n - 1], X = L.steps[n - 1];
    const ask = new Set(S.ask || []);
    const area = new Set(S.area || []);
    const given = new Set(S.given || S.show || []);
    const vals = ALL.map((i) => (S.show && S.show.includes(i) && !ask.has(i) ? SOL[i] : ''));
    const last = n === total;
    let sel = S.ask && !S.practice ? S.ask[0] : -1;
    let clash = [], solved = false;

    const inBox = (i) => S.find && boxOf(i) === S.find.box;
    const cell = (i) => `<button type="button" tabindex="-1" class="sd-cell${given.has(i) ? ' given' : ''}${rowOf(i) === 2 || rowOf(i) === 5 ? ' row3' : ''}${rowOf(i) === 8 ? ' last' : ''}" data-i="${i}"></button>`;
    const grid = S.controls ? '' : `<div class="sd-wrap"><div class="sd-grid lx-grid${S.ask || S.find ? '' : ' still'}" id="lx">${ALL.map(cell).join('')}</div>${S.find ? '<div class="lx-frame"></div>' : ''}</div>`;
    const pad = S.ask ? `<div class="pad lx-pad" id="lxpad">${line(9, (k) => `<button type="button" data-d="${k + 1}">${k + 1}</button>`).join('')}${S.practice ? `<button type="button" class="hint" data-hint="1">${L.hint}</button>` : ''}</div>` : '';
    const mustDo = !!(S.ask || S.find);

    root.innerHTML = `${opts.crumbs}<div class="lesson">
      <p class="lx-step">${L.step(n, total)}</p>
      <div class="lx-bar" aria-hidden="true"><span style="width:${(n / total) * 100}%"></span></div>
      <h1>${X.h}</h1>
      ${X.p.map((p) => `<p>${p}</p>`).join('')}
      ${X.list ? `<ul class="lx-list">${X.list.map(([k, v]) => `<li><span class="k">${k}</span><span>${v}</span></li>`).join('')}</ul><p>${X.after}</p>` : ''}
      ${grid}
      ${mustDo ? '<p class="lx-msg" id="lxmsg" role="status"></p>' : ''}
      ${pad}
      <div class="lx-nav">
        ${n > 1 ? `<a class="btn" href="#/learn/${n - 1}">${L.back}</a>` : ''}
        ${last ? `<a class="btn" id="lxnext" href="${opts.playHref}">${L.start}</a>` : `<a class="btn${mustDo ? '' : ' primary'}" id="lxnext" href="#/learn/${n + 1}">${mustDo ? L.skip : L.next}</a>`}
      </div>
      ${X.tips ? `<h2>${X.tipsH}</h2><ol class="lx-tips">${X.tips.map((s) => `<li>${s}</li>`).join('')}</ol><p><a class="lx-link" href="#/learn/1">${L.again}</a></p>` : ''}
    </div>`;

    const box = document.getElementById('lx');
    const msg = document.getElementById('lxmsg');
    const peers = (a, b) => a !== b && (rowOf(a) === rowOf(b) || colOf(a) === colOf(b) || boxOf(a) === boxOf(b));

    function paint() {
      if (!box) return;
      ALL.forEach((i) => {
        const el = box.children[i];
        el.textContent = vals[i];
        el.classList.toggle('selected', i === sel && !solved);
        el.classList.toggle('peer', S.practice ? sel >= 0 && !solved && peers(i, sel) : area.has(i) && i !== sel);
        el.classList.toggle('error', clash.includes(i));
        el.classList.toggle('right', !given.has(i) && !!vals[i] && !!(ask.has(i) || (S.find && i === S.find.cell)));
        el.classList.toggle('mine', !!S.given && !S.ask && !given.has(i));
      });
    }
    function say(text, cls) { msg.textContent = text; msg.className = 'lx-msg ' + (cls || ''); }
    function finish() {
      solved = true;
      say(X.ok, 'ok');
      const next = document.getElementById('lxnext');
      next.classList.add('primary');
      if (!last) next.textContent = L.next;
    }
    // Which rule stops digit d from going into cell i? Returns [kind, clashing cell].
    function why(i, d) {
      const hit = (same) => ALL.find((j) => j !== i && vals[j] === String(d) && same(j));
      let j = hit((x) => rowOf(x) === rowOf(i)); if (j !== undefined) return ['Row', j];
      j = hit((x) => colOf(x) === colOf(i)); if (j !== undefined) return ['Col', j];
      j = hit((x) => boxOf(x) === boxOf(i)); if (j !== undefined) return ['Box', j];
      return null;
    }
    function put(d) {
      if (!S.ask || solved || sel < 0 || vals[sel]) return;
      if (SOL[sel] !== String(d)) {
        const w = why(sel, d);
        clash = [w[1]];
        say(L['dup' + w[0]](d), 'no');
      } else {
        vals[sel] = String(d);
        clash = [];
        const rest = S.ask.filter((i) => !vals[i]);
        if (!rest.length) finish(); else { say(L.left(rest.length), 'ok'); sel = -1; }
      }
      paint();
    }
    if (box) box.addEventListener('click', (e) => {
      const el = e.target.closest('.sd-cell');
      if (!el || solved) return;
      const i = +el.dataset.i;
      if (S.practice && ask.has(i) && !vals[i]) { sel = i; clash = []; say(''); paint(); }
      if (S.find) {
        const f = S.find;
        if (i === f.cell) { vals[i] = String(f.digit); clash = []; finish(); }
        else if (!inBox(i)) { clash = []; say(L.outside, 'no'); }
        else { const w = why(i, f.digit); clash = [w[1]]; say(L['no' + w[0]](f.digit), 'no'); }
        paint();
      }
    });
    const padEl = document.getElementById('lxpad');
    if (padEl) padEl.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b || solved) return;
      if (b.dataset.hint) {
        if (sel < 0) sel = S.ask.find((i) => !vals[i]);
        clash = [];
        say(L.hintText(SOL[sel]));
        paint();
      } else put(+b.dataset.d);
    });
    if (keyHandler) document.removeEventListener('keydown', keyHandler);
    keyHandler = (e) => { if (padEl && document.body.contains(padEl) && e.key >= '1' && e.key <= '9') put(+e.key); };
    document.addEventListener('keydown', keyHandler);
    paint();
  }

  window.SudokuLesson = { render, STEPS, SOL, title: (lang) => T[lang].title };
})();
