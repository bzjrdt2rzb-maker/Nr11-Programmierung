/* Kapitel 3 – Algorithmen, Zahlensysteme, Beschreibungstechniken und Programmiersprachen
   Bit-Schalter, Hex-Tresor, Rest-Leiter, O-Rennen, Sprachen-Sortierer, PAP-Puzzle. */
(function () {
  'use strict';
  var MA = window.MA, U = MA.U, W = MA.W, C = MA.C, J = MA.J, $$ = U.$$;
  var c = C.i;
  var I = '    ', I2 = I + I;

  var sub = function (v, b) { return v + '<sub>' + b + '</sub>'; };
  var HEX = '0123456789ABCDEF';
  function toBase(n, b) { return n.toString(b).toUpperCase(); }
  /* Nachkommateil (exakt, endlich) → Ziffern */
  function fracDigits(f, b, max) { var s = ''; for (var i = 0; i < (max || 8) && f > 1e-12; i++) { f *= b; var d = Math.floor(f + 1e-12); s += HEX[d]; f -= d; } return s; }

  /* =============== Bit-Schalter =============== */
  function bitStep(host, x, n, bits, next) {
    W.q(host, 'Schalte die Bits so, dass sie <b class="big-n">' + sub(n, 10) + '</b> ergeben.');
    var row = U.el('div', 'sk-bits'); host.appendChild(row);
    var bs = [];
    for (var i = bits - 1; i >= 0; i--) {
      var b = U.el('button', 'bit', '<span>0</span><b>' + Math.pow(2, i) + '</b>'); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b._w = Math.pow(2, i);
      b.setAttribute('aria-label', 'Bit mit Wert ' + Math.pow(2, i));
      b.addEventListener('click', function () { if (x.isDone() || this.disabled) return; x.sfx.tap(); var on = this.getAttribute('aria-pressed') !== 'true'; this.setAttribute('aria-pressed', String(on)); this.firstChild.textContent = on ? '1' : '0'; upd(); });
      row.appendChild(b); bs.push(b);
    }
    var sum = U.el('p', 'sk-poly'); host.appendChild(sum);
    function val() { return bs.reduce(function (s, b) { return s + (b.getAttribute('aria-pressed') === 'true' ? b._w : 0); }, 0); }
    function upd() { var on = bs.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; }).map(function (b) { return b._w; }); sum.innerHTML = on.length ? on.join(' + ') + ' = <b>' + val() + '</b>' : '0'; }
    upd();
    x.budget(2);
    x.onReveal(function () { bs.forEach(function (b) { var want = (n & b._w) ? true : false; if ((b.getAttribute('aria-pressed') === 'true') !== want) b.classList.add('reveal'); b.setAttribute('aria-pressed', String(want)); b.firstChild.textContent = want ? '1' : '0'; b.disabled = true; }); upd(); });
    W.checkBtn(host, 'Prüfen', function () {
      if (x.isDone()) return;
      if (val() === n) { x.sfx.ok(); bs.forEach(function (b) { b.disabled = true; }); x.status(sub(n, 10) + ' = ' + sub(toBase(n, 2), 2), 'good'); x.timeout(next, x.reduce() ? 300 : 900); }
      else { x.miss('Dezimal → Binär: größte Zweierpotenz ≤ Zahl nehmen, abziehen, mit dem Rest weitermachen. ' + n + ' = ' + toBase(n, 2) + '₂.'); x.shake(row); x.status('Das ergibt ' + val() + ', nicht ' + n + '.', 'bad'); }
    });
  }
  MA.register({
    id: 'binaer', ch: 'algo', tags: ['muss'], calc: true, name: 'Bit-Schalter', short: 'Dezimal ↔ Binär, auch mit Komma', par: 55,
    how: function (l) { return l === 3 ? 'Rechne Binärzahlen mit Nachkommastellen um.' : 'Schalte Bits ein oder tippe die Dezimalzahl.'; },
    tip: '<b>Stellenwerte (Basis 2):</b> … 128 64 32 16 8 4 2 1 , ½ ¼ ⅛<br><b>Binär → Dezimal:</b> Ziffern mit den Zweierpotenzen multiplizieren und addieren: 10011,101₂ = 16 + 2 + 1 + 0,5 + 0,125 = 19,625<br><b>Dezimal → Binär:</b> fortlaufend durch 2 teilen, Reste <b>von unten nach oben</b> lesen.<br><b>Nachkommateil:</b> fortlaufend mit 2 multiplizieren, die ganzzahligen Anteile <b>von oben nach unten</b> lesen.<br>Mit n Bit: 2ⁿ Zeichen. 1 Byte = 8 Bit = 256 Werte.',
    make: function (board, level, x) {
      var steps = [];
      var bits = level === 1 ? 5 : level === 2 ? 7 : 8;
      var n1 = U.range(Math.pow(2, bits - 2), Math.pow(2, bits) - 1);
      steps.push(function (host, next) { bitStep(host, x, n1, bits, next); });
      var n2 = U.range(level === 1 ? 9 : 40, level === 1 ? 31 : 250);
      steps.push(function (host, next) {
        W.q(host, 'Welche Dezimalzahl ist <b class="big-n">' + sub(toBase(n2, 2), 2) + '</b>?');
        W.num(host, x, 'Dezimal', n2, { onOk: next, frac: false, comma: false, neg: false, note: toBase(n2, 2) + '₂ = ' + toBase(n2, 2).split('').map(function (d, i, a) { return d === '1' ? Math.pow(2, a.length - 1 - i) : null; }).filter(function (v) { return v != null; }).join(' + ') + ' = ' + n2 + '.' });
      });
      if (level >= 2) {
        var n3 = U.range(20, 120);
        steps.push(function (host, next) {
          W.q(host, 'Schreibe <b class="big-n">' + sub(n3, 10) + '</b> als Binärzahl.');
          W.pad(host, x, [{ el: (function () { var r = U.el('div', 'numrow', '<span class="numlab">Binär</span><span class="nfwrap"></span>'); host.appendChild(r); var f = U.el('span', 'nf big wide'); r.lastChild.appendChild(f); return f; })(), text: toBase(n3, 2) }], { mode: 'bin', onOk: next, note: n3 + ' = ' + toBase(n3, 2) + '₂ (Reste der Division durch 2 von unten nach oben).' });
        });
      }
      if (level === 3) {
        var ip = U.range(2, 31), fr = U.pick([0.5, 0.25, 0.75, 0.125, 0.375, 0.625, 0.875]);
        var bin = toBase(ip, 2) + ',' + fracDigits(fr, 2);
        var dir = U.pick(['b2d', 'd2b']);
        steps.push(function (host, next) {
          if (dir === 'b2d') {
            W.q(host, 'Welche Dezimalzahl ist <b class="big-n">' + sub(bin, 2) + '</b>? (Komma mit , oder .)');
            W.num(host, x, 'Dezimal', ip + fr, { onOk: next, frac: false, neg: false, note: 'Vorkomma ' + toBase(ip, 2) + ' = ' + ip + ', Nachkomma: ' + fracDigits(fr, 2).split('').map(function (d, i) { return d === '1' ? '1/' + Math.pow(2, i + 1) : null; }).filter(Boolean).join(' + ') + ' = ' + String(fr).replace('.', ',') + '.' });
          } else {
            W.q(host, 'Schreibe <b class="big-n">' + sub(String(ip + fr).replace('.', ','), 10) + '</b> als Binärzahl mit Komma.');
            var r = U.el('div', 'numrow', '<span class="numlab">Binär</span><span class="nfwrap"></span>'); host.appendChild(r); var f = U.el('span', 'nf big wide'); r.lastChild.appendChild(f);
            W.pad(host, x, [{ el: f, text: bin }], { mode: 'bin', comma: true, onOk: next, note: 'Nachkommateil: ' + String(fr).replace('.', ',') + ' · 2 … ganzzahlige Anteile von oben nach unten lesen → ' + bin + '₂.' });
          }
        });
      }
      W.steps(board, x, steps);
    }
  });

  /* =============== Hex-Tresor =============== */
  function hexField(host, label) { var r = U.el('div', 'numrow', '<span class="numlab">' + label + '</span><span class="nfwrap"></span>'); host.appendChild(r); var f = U.el('span', 'nf big wide'); r.lastChild.appendChild(f); return f; }
  MA.register({
    id: 'hex', ch: 'algo', tags: ['muss'], calc: true, name: 'Hex-Tresor', short: 'Hexadezimal ↔ Dezimal ↔ Binär', par: 60,
    how: 'Knacke den Tresor: Rechne zwischen Hex, Dezimal und Binär um.',
    tip: '<b>Hex-Ziffern:</b> 0–9, A=10, B=11, C=12, D=13, E=14, F=15<br><b>Stellenwerte:</b> 16² = 256, 16¹ = 16, 16⁰ = 1, 16⁻¹ = 1/16<br>AF3₁₆ = 10·256 + 15·16 + 3 = 2803<br><b>Dezimal → Hex:</b> durch 16 teilen, Reste von unten nach oben (745 = 2E9₁₆)<br><b>Nachkomma:</b> mit 16 multiplizieren: 0,90625 · 16 = 14,5 → E, 0,5 · 16 = 8 → 0,E8₁₆<br><b>Hex ↔ Binär:</b> jede Hexziffer = 4 Bit (Nibble): F = 1111, A = 1010, 7 = 0111',
    make: function (board, level, x) {
      var steps = [];
      var h1 = U.range(level === 1 ? 17 : 256, level === 1 ? 255 : 4095);
      steps.push(function (host, next) {
        W.q(host, 'Welche Dezimalzahl ist <b class="big-n">' + sub(toBase(h1, 16), 16) + '</b>?');
        var ds = toBase(h1, 16).split('');
        W.num(host, x, 'Dezimal', h1, { onOk: next, frac: false, comma: false, neg: false, note: ds.map(function (d, i) { return HEX.indexOf(d) + '·' + Math.pow(16, ds.length - 1 - i); }).join(' + ') + ' = ' + h1 + '.' });
      });
      var h2 = U.range(level === 1 ? 20 : 200, level === 1 ? 255 : 3000);
      steps.push(function (host, next) {
        W.q(host, 'Schreibe <b class="big-n">' + sub(h2, 10) + '</b> hexadezimal.');
        W.pad(host, x, [{ el: hexField(host, 'Hex'), text: toBase(h2, 16) }], { mode: 'hex', onOk: next, note: h2 + ' = ' + toBase(h2, 16) + '₁₆ (durch 16 teilen, Reste von unten nach oben).' });
      });
      if (level >= 2) {
        var h3 = U.range(16, 255), toBin = Math.random() < 0.5;
        steps.push(function (host, next) {
          if (toBin) {
            W.q(host, 'Jede Hexziffer sind 4 Bit. Schreibe <b class="big-n">' + sub(toBase(h3, 16), 16) + '</b> binär.');
            W.pad(host, x, [{ el: hexField(host, 'Binär'), text: toBase(h3, 2) }], { mode: 'bin', onOk: next, note: toBase(h3, 16).split('').map(function (d) { return d + ' = ' + ('000' + toBase(HEX.indexOf(d), 2)).slice(-4); }).join(', ') + '.' });
          } else {
            var b = ('0000000' + toBase(h3, 2)).slice(-8);
            W.q(host, 'Bilde 4er-Gruppen: Welche Hexzahl ist <b class="big-n">' + sub(b.slice(0, 4) + ' ' + b.slice(4), 2) + '</b>?');
            W.pad(host, x, [{ el: hexField(host, 'Hex'), text: toBase(h3, 16) }], { mode: 'hex', onOk: next, note: b.slice(0, 4) + ' = ' + HEX[parseInt(b.slice(0, 4), 2)] + ', ' + b.slice(4) + ' = ' + HEX[parseInt(b.slice(4), 2)] + '.' });
          }
        });
      }
      if (level === 3) {
        var ip = U.range(17, 255), fr = U.pick([0.5, 0.25, 0.75, 0.125, 0.9375, 0.90625, 0.0625]);
        var hs = toBase(ip, 16) + ',' + fracDigits(fr, 16);
        steps.push(function (host, next) {
          W.q(host, 'Schreibe <b class="big-n">' + sub(String(ip + fr).replace('.', ','), 10) + '</b> hexadezimal mit Komma.');
          W.pad(host, x, [{ el: hexField(host, 'Hex'), text: hs }], { mode: 'hex', comma: true, onOk: next, note: 'Ganzzahl: ' + ip + ' = ' + toBase(ip, 16) + '. Nachkomma: ' + String(fr).replace('.', ',') + ' · 16 = … → ' + fracDigits(fr, 16) + '. Ergebnis ' + hs + '₁₆.' });
        });
      }
      W.steps(board, x, steps);
    }
  });

  /* =============== Rest-Leiter =============== */
  MA.register({
    id: 'restleiter', ch: 'algo', tags: ['muss'], calc: true, name: 'Rest-Leiter', short: 'Divisionsverfahren wie in der Klausur', par: 75,
    how: 'Fülle die Tabelle: Quotient und Rest in jeder Zeile, dann das Ergebnis von unten nach oben lesen.',
    tip: '<b>Divisionsverfahren:</b><br>Zahl ÷ Basis = Quotient, Rest<br>Quotient in die nächste Zeile übernehmen, bis der Quotient 0 ist.<br>Ergebnis: Reste <b>von unten nach oben</b> lesen.<br>109 ÷ 2 = 54 R1, 54 ÷ 2 = 27 R0, 27 ÷ 2 = 13 R1, 13 ÷ 2 = 6 R1, 6 ÷ 2 = 3 R0, 3 ÷ 2 = 1 R1, 1 ÷ 2 = 0 R1 → 1101101₂<br>Bei Basis 16: Reste 10–15 als A–F schreiben (745 → 2E9₁₆).',
    make: function (board, level, x) {
      var base = level === 3 ? 16 : 2;
      var n = level === 1 ? U.range(10, 40) : level === 2 ? U.range(41, 140) : U.range(300, 3000);
      var rows = [], m = n;
      while (m > 0) { rows.push({ a: m, q: J.div(m, base), r: m % base }); m = J.div(m, base); }
      var res = toBase(n, base);
      W.steps(board, x, [
        function (host, next) {
          W.q(host, 'Rechne ' + sub(n, 10) + ' ins ' + (base === 2 ? 'Binärsystem' : 'Hexadezimalsystem') + ' um.' + (base === 16 ? ' Reste als Zahl (z. B. 14) eintragen.' : ''));
          var t = U.el('table', 'ladder-t'); t.innerHTML = '<thead><tr><th>Rechenschritt</th><th>Quotient</th><th>Rest</th></tr></thead>';
          var tb = U.el('tbody'); t.appendChild(tb);
          var fields = [];
          rows.forEach(function (r, i) {
            var tr = U.el('tr', '', '<td class="lt-a">' + r.a + ' ÷ ' + base + '</td><td></td><td></td>');
            var fq = U.el('span', 'nf'), fr = U.el('span', 'nf');
            tr.children[1].appendChild(fq); tr.children[2].appendChild(fr);
            fields.push({ el: fq, ans: r.q, label: 'Quotient Zeile ' + (i + 1) }, { el: fr, ans: r.r, label: 'Rest Zeile ' + (i + 1) });
            tb.appendChild(tr);
          });
          var wrap = U.el('div', 'ladderwrap'); wrap.appendChild(t); host.appendChild(wrap);
          W.pad(host, x, fields, { frac: false, comma: false, neg: false, onOk: next, note: 'Jede Zeile: Zahl ÷ ' + base + ' = Quotient Rest. Der Quotient wird zur nächsten Zahl.' });
        },
        function (host, next) {
          W.q(host, 'Lies die Reste von unten nach oben: ' + sub(n, 10) + ' = ?');
          var wrap = U.el('div', 'ladderwrap', '<table class="ladder-t mini"><tbody>' + rows.map(function (r) { return '<tr><td class="lt-a">' + r.a + ' ÷ ' + base + '</td><td>' + r.q + '</td><td class="lt-r">' + r.r + (base === 16 && r.r > 9 ? ' (' + HEX[r.r] + ')' : '') + '</td></tr>'; }).join('') + '</tbody></table><span class="up-arrow" aria-hidden="true">↑</span>');
          host.appendChild(wrap);
          W.pad(host, x, [{ el: hexField(host, base === 2 ? 'Binär' : 'Hex'), text: res }], { mode: base === 2 ? 'bin' : 'hex', onOk: next, note: 'Von unten nach oben: ' + res + '.' });
        }
      ]);
    }
  });

  /* =============== O-Rennen =============== */
  var OCLS = ['O(1)', 'O(log n)', 'O(n)', 'O(n²)', 'O(2ⁿ)'];
  var SNIPS = [
    { o: 'O(1)', code: ['int first = arr[0];', 'IO.println(first);'], n: 'Ein Zugriff, unabhängig von der Länge: konstant.' },
    { o: 'O(1)', code: ['int mitte = arr[arr.length / 2];', 'arr[0] = mitte;'], n: 'Feste Anzahl Schritte, egal wie groß n ist.' },
    { o: 'O(n)', code: ['int sum = 0;', 'for (int i = 0; i < n; i++) {', I + 'sum += arr[i];', '}'], n: 'Eine Schleife über n Elemente: linear.' },
    { o: 'O(n)', code: ['for (int i = 0; i < n; i++) {', I + 'if (arr[i] == ziel) {', I2 + 'return i;', I + '}', '}', 'return -1;'], n: 'Lineare Suche: im schlechtesten Fall alle n Elemente.' },
    { o: 'O(n)', code: ['for (int i = 0; i < n; i++) {', I + 'for (int j = 0; j < 10; j++) {', I2 + 'count++;', I + '}', '}'], n: 'Die innere Schleife läuft immer 10-mal (Konstante): 10 · n → O(n).' },
    { o: 'O(n²)', code: ['for (int i = 0; i < n; i++) {', I + 'for (int j = 0; j < n; j++) {', I2 + 'count++;', I + '}', '}'], n: 'Zwei verschachtelte Schleifen über n: n · n.' },
    { o: 'O(n²)', code: ['for (int i = 0; i < n - 1; i++) {', I + 'for (int j = 0; j < n - 1 - i; j++) {', I2 + 'if (a[j] > a[j + 1]) {', I2 + I + 'tausche(a, j, j + 1);', I2 + '}', I + '}', '}'], n: 'Bubble Sort: verschachtelte Schleifen, ca. n²/2 Vergleiche → O(n²).' },
    { o: 'O(log n)', code: ['while (links <= rechts) {', I + 'int mitte = (links + rechts) / 2;', I + 'if (a[mitte] == ziel) return mitte;', I + 'if (a[mitte] < ziel) links = mitte + 1;', I + 'else rechts = mitte - 1;', '}'], n: 'Binäre Suche halbiert den Bereich in jedem Schritt: logarithmisch.' },
    { o: 'O(log n)', code: ['for (int i = 1; i < n; i *= 2) {', I + 'count++;', '}'], n: 'i verdoppelt sich: nur log₂ n Durchläufe.' },
    { o: 'O(2ⁿ)', code: ['static int fib(int n) {', I + 'if (n <= 1) return n;', I + 'return fib(n - 1) + fib(n - 2);', '}'], n: 'Jeder Aufruf erzeugt zwei weitere: exponentiell.' }
  ];
  MA.register({
    id: 'komplex', ch: 'algo', tags: ['muss'], name: 'O-Rennen', short: 'Komplexitätsklassen erkennen', par: 50,
    how: 'Welche Komplexitätsklasse hat der Code? n ist die Größe der Eingabe.',
    tip: '<b>Komplexitätsklassen (O-Notation):</b><br>O(1) konstant: unabhängig von n<br>O(log n) logarithmisch: halbieren (binäre Suche)<br>O(n) linear: eine Schleife über n<br>O(n²) quadratisch: zwei verschachtelte Schleifen über n (Bubble Sort, Insertion Sort im schlechtesten Fall)<br>O(2ⁿ) exponentiell: jeder Schritt verdoppelt die Arbeit<br>Konstanten fallen weg: 10 · n → O(n)<br>Bester und schlechtester Fall können verschieden sein.',
    make: function (board, level, x) {
      var pool = level === 1 ? SNIPS.filter(function (s) { return ['O(1)', 'O(n)', 'O(n²)'].indexOf(s.o) >= 0 && s.code.length < 7; }) : SNIPS;
      var ss = U.sample(pool, level === 1 ? 3 : 4);
      var steps = ss.map(function (s) {
        return function (host, next) {
          W.q(host, 'Wie wächst die Laufzeit mit n?');
          host.insertAdjacentHTML('beforeend', C.block(s.code));
          var cls = level === 1 ? ['O(1)', 'O(n)', 'O(n²)', 'O(2ⁿ)'] : OCLS;
          W.choice(host, x, cls.map(function (o) { return { html: '<b class="ocl">' + o + '</b>', ok: o === s.o }; }), { cols: cls.length === 5 ? 3 : 2, onOk: next, note: s.n });
        };
      });
      if (level >= 2) steps.push(function (host, next) {
        var k = U.pick([[2, 4], [3, 8], [4, 16], [8, 256], [5, 32]]);
        var ask = U.pick(['n', 'z']);
        if (ask === 'n') { W.q(host, 'Wie viele verschiedene Zeichen lassen sich mit <b>' + k[0] + ' Bit</b> darstellen?'); W.num(host, x, 'Zeichen', k[1], { onOk: next, frac: false, comma: false, neg: false, note: 'Mit n Bit lassen sich 2ⁿ Zeichen darstellen: 2^' + k[0] + ' = ' + k[1] + '.' }); }
        else { var z = U.pick([[100, 7], [26, 5], [60, 6], [10, 4], [200, 8]]); W.q(host, 'Wie viele Bit braucht man mindestens für <b>' + z[0] + ' Zeichen</b>?'); W.num(host, x, 'Bit', z[1], { onOk: next, frac: false, comma: false, neg: false, note: '2^' + (z[1] - 1) + ' = ' + Math.pow(2, z[1] - 1) + ' reicht nicht, 2^' + z[1] + ' = ' + Math.pow(2, z[1]) + ' reicht.' }); }
      });
      W.steps(board, x, steps);
    }
  });

  /* =============== Sprachen-Sortierer =============== */
  var GENS = ['1GL Maschinensprache (Zahlenkombinationen als Befehle)', '2GL Assemblersprache (Maschinensprache, besser lesbar)', '3GL Höhere Programmiersprachen (C, C++, Java)', '4GL Sprachen für spezielle Anwendungsgebiete (SQL)', '5GL Sprachen der künstlichen Intelligenz (Prolog)'];
  MA.register({
    id: 'sprachen', ch: 'algo', tags: ['memo'], name: 'Sprachen-Sortierer', short: 'Paradigmen, Ausführung, Generationen', par: 55,
    how: 'Sortiere Programmiersprachen und Beispiele in die passenden Fächer.',
    tip: '<b>Paradigmen:</b> imperativ = WIE (Reihenfolge, Kochrezept), deklarativ = WAS (Regeln, Spielregeln)<br>Prozedural: C · Objektorientiert: C++, Java, Eiffel, Python · Funktional: Haskell · Logisch: Prolog, Datalog · Anwendungsspezifisch: SQL<br><b>Ausführung:</b> Compiler (C, C++), Interpreter (JavaScript, PHP, Python), virtuelle Maschine mit Zwischencode (Java, .NET), JIT (Perl), Cross-Compiler (Scala)<br><b>Generationen:</b> 1 Maschinensprache, 2 Assembler, 3 höhere Sprachen, 4 spezielle Anwendungen (SQL), 5 KI (Prolog)',
    make: function (board, level, x) {
      var sets = [
        function (host, next) {
          W.q(host, 'Welches Paradigma unterstützt die Sprache (laut Folie)?');
          W.sort(host, x, U.sample([
            { html: '<b>C</b>', bin: 'pro' }, { html: '<b>Java</b>', bin: 'oo' }, { html: '<b>C++</b>', bin: 'oo' }, { html: '<b>Eiffel</b>', bin: 'oo' },
            { html: '<b>Haskell</b>', bin: 'fun' }, { html: '<b>Prolog</b>', bin: 'log' }, { html: '<b>Datalog</b>', bin: 'log' }, { html: '<b>SQL</b>', bin: 'anw' }
          ], level === 1 ? 5 : 7), [{ id: 'pro', label: 'Prozedural' }, { id: 'oo', label: 'Objekt&shy;orientiert' }, { id: 'fun', label: 'Funktional' }, { id: 'log', label: 'Logisch' }, { id: 'anw', label: 'Anwendungs&shy;spezifisch' }], { onOk: next });
        },
        function (host, next) {
          W.q(host, 'Wie wird das Programm typischerweise ausgeführt?');
          W.sort(host, x, U.sample([
            { html: '<b>C</b>', bin: 'comp' }, { html: '<b>C++</b>', bin: 'comp' }, { html: '<b>JavaScript</b>', bin: 'int' }, { html: '<b>PHP</b>', bin: 'int' },
            { html: '<b>Python</b>', bin: 'int' }, { html: '<b>Java</b>', bin: 'vm' }, { html: '<b>Microsoft .NET</b>', bin: 'vm' }, { html: 'programm.exe', bin: 'comp' }, { html: 'programm.py', bin: 'int' }
          ], level === 1 ? 5 : 7), [{ id: 'comp', label: 'Compiler' }, { id: 'int', label: 'Interpreter' }, { id: 'vm', label: 'Virtuelle Maschine (Bytecode)' }], { onOk: next });
        },
        function (host, next) {
          W.q(host, 'Imperativ (WIE) oder deklarativ (WAS)?');
          W.sort(host, x, U.sample([
            { html: 'Kochrezept: mischen, kneten, ruhen lassen', bin: 'imp' }, { html: 'Spielregeln von Mensch ärgere dich nicht', bin: 'dek' },
            { html: c('SELECT SUM(total) FROM orders WHERE cid = ?'), bin: 'dek' }, { html: c('for (…) { sum = sum + order.total; }'), bin: 'imp' },
            { html: 'Haskell: ' + c('ggt z1 0 = z1'), bin: 'dek' }, { html: 'Java mit while-Schleife für den GGT', bin: 'imp' },
            { html: 'Prolog: Fakten und Regeln', bin: 'dek' }, { html: 'C: Prozeduren ändern globale Daten', bin: 'imp' }
          ], level === 1 ? 4 : 6), [{ id: 'imp', label: 'Imperativ' }, { id: 'dek', label: 'Deklarativ' }], { onOk: next });
        },
        function (host, next) {
          W.q(host, 'Ordne die Sprachgenerationen von der ersten bis zur fünften.');
          W.order(host, x, GENS, { onOk: next, note: '1 Maschinensprache, 2 Assembler, 3 höhere Sprachen, 4 spezielle Anwendungen (SQL), 5 KI (Prolog).' });
        },
        function (host, next) {
          var q = U.pick([
            { s: c('z1 = Math.abs(z1)') + ' (Semikolon fehlt)', a: 'syn' },
            { s: c('String min = (z1 < z2) ? z2 : z1;') + ' mit int-Werten', a: 'sem' },
            { s: '„Der Student frisst die Vorlesung“', a: 'sem' },
            { s: '„Die Vorlesung frisst den Hund“ (falsche Wortart an Subjekt-Stelle)', a: 'syn' }
          ]);
          W.q(host, 'Syntaktischer oder semantischer Fehler?<div class="qbox">' + q.s + '</div>');
          W.choice(host, x, [{ html: 'Syntaxfehler', ok: q.a === 'syn' }, { html: 'Semantischer Fehler', ok: q.a === 'sem' }], { cols: 2, onOk: next, note: 'Syntax: Welche Sätze sind erlaubt (Grammatik)? Semantik: Hat der Satz eine (sinnvolle) Bedeutung?' });
        }
      ];
      var pick = level === 1 ? U.sample([sets[0], sets[1], sets[2]], 2) : level === 2 ? U.sample(sets, 3) : U.sample(sets, 4);
      W.steps(board, x, pick);
    }
  });

  /* =============== PAP-Puzzle =============== */
  var SHAPES = {
    start: '<rect x="20" y="28" width="120" height="44" rx="22"/><text x="80" y="56">Start</text>',
    op: '<rect x="20" y="28" width="120" height="44" rx="3"/><text x="80" y="56">sum := sum + i</text>',
    cond: '<path d="M80 14 140 50 80 86 20 50Z"/><text x="80" y="55">i &lt; n</text>',
    io: '<path d="M38 28h112l-26 44H12Z"/><text x="80" y="56">Eingabe: n</text>',
    call: '<rect x="20" y="28" width="120" height="44" rx="3"/><path d="M32 28v44M128 28v44"/><text x="80" y="56">ggt(z1, z2)</text>'
  };
  var SHAPE_A = { start: 'Start bzw. Stop (Beginn/Ende des Ablaufs)', op: 'Anweisung (Operation)', cond: 'Verzweigung mit Bedingung (true/false)', io: 'Ein- oder Ausgabe', call: 'Aufruf einer (statischen) Methode / eines Unterprogramms' };
  function shapeSvg(k) { return '<svg class="pap pap-s" viewBox="0 0 160 100" role="img" aria-label="PAP-Symbol">' + SHAPES[k] + '</svg>'; }
  /* Schemata für Konstrukte */
  var FLOW = {
    while: '<path class="pf" d="M80 6v18"/><path d="M80 24 120 46 80 68 40 46Z"/><text x="80" y="50">Ausdruck</text><path class="pf" d="M80 68v16"/><text class="sm" x="90" y="80">true</text><rect x="40" y="84" width="80" height="30" rx="3"/><text x="80" y="104">Anweisung</text><path class="pf" d="M80 114v10H20V15h58"/><path class="pf" d="M120 46h40v80"/><text class="sm" x="142" y="40">false</text>',
    dowhile: '<path class="pf" d="M80 6v14"/><rect x="40" y="20" width="80" height="30" rx="3"/><text x="80" y="40">Anweisung</text><path class="pf" d="M80 50v12"/><path d="M80 62 120 84 80 106 40 84Z"/><text x="80" y="88">Ausdruck</text><path class="pf" d="M40 84H18V13h60"/><text class="sm" x="22" y="78">true</text><path class="pf" d="M80 106v20"/><text class="sm" x="92" y="120">false</text>',
    if: '<path class="pf" d="M80 6v10"/><path d="M80 16 120 38 80 60 40 38Z"/><text x="80" y="42">Ausdruck</text><path class="pf" d="M80 60v12"/><text class="sm" x="90" y="70">true</text><rect x="40" y="72" width="80" height="30" rx="3"/><text x="80" y="92">Anweisung</text><path class="pf" d="M80 102v24"/><path class="pf" d="M120 38h30v74H82"/><text class="sm" x="140" y="32">false</text>',
    ifelse: '<path class="pf" d="M80 6v10"/><path d="M80 16 120 38 80 60 40 38Z"/><text x="80" y="42">Ausdruck</text><path class="pf" d="M40 38H22v34"/><text class="sm" x="22" y="32">true</text><path class="pf" d="M120 38h18v34"/><text class="sm" x="140" y="32">false</text><rect x="2" y="72" width="62" height="28" rx="3"/><text x="33" y="91">Anw. 1</text><rect x="96" y="72" width="62" height="28" rx="3"/><text x="127" y="91">Anw. 2</text><path class="pf" d="M33 100v14h94v-14M80 114v12"/>'
  };
  var FLOW_A = { while: c('while (…) { … }'), dowhile: c('do { … } while (…);'), if: c('if (…) { … }'), ifelse: c('if (…) { … } else { … }') };
  MA.register({
    id: 'pap', ch: 'algo', tags: ['memo'], name: 'PAP-Puzzle', short: 'Programmablaufplan lesen', par: 50,
    how: 'Was bedeutet das Symbol bzw. welches Java-Konstrukt zeigt der Ablaufplan?',
    tip: '<b>PAP (Programmablaufplan, DIN 66001):</b><br>Oval/abgerundet: Start, Stop<br>Rechteck: Anweisung<br>Raute: Bedingung mit Ausgängen true/false<br>Parallelogramm: Ein-/Ausgabe<br>Rechteck mit Doppelrand: Methodenaufruf<br><b>Schleifen im PAP:</b> while = Raute oben, Rücksprung vor die Raute · do-while = erst Anweisung, Raute unten · for = Init, Raute, Anweisung, Update, zurück<br><b>Struktogramm</b> = Nassi-Shneiderman (DIN 66261)',
    make: function (board, level, x) {
      var steps = [];
      var ks = U.sample(Object.keys(SHAPES), level === 1 ? 2 : 1);
      ks.forEach(function (k) {
        steps.push(function (host, next) {
          W.q(host, 'Was bedeutet dieses Symbol im Programmablaufplan?' + shapeSvg(k));
          var wrong = U.sample(Object.keys(SHAPE_A).filter(function (q) { return q !== k; }), 3);
          W.choice(host, x, U.shuffle([k].concat(wrong).map(function (q) { return { html: SHAPE_A[q], ok: q === k }; })), { onOk: next, note: 'Oval = Start/Stop, Rechteck = Anweisung, Raute = Bedingung, Parallelogramm = Ein-/Ausgabe, Doppelrand = Methodenaufruf.' });
        });
      });
      if (level >= 2) {
        var fk = U.sample(Object.keys(FLOW), level === 2 ? 1 : 2);
        fk.forEach(function (f) {
          steps.push(function (host, next) {
            W.q(host, 'Welches Java-Konstrukt zeigt der Ablaufplan?<svg class="pap pap-f" viewBox="0 0 170 130" role="img" aria-label="Ablaufplan">' + FLOW[f] + '</svg>');
            W.choice(host, x, U.shuffle(Object.keys(FLOW_A).map(function (q) { return { html: FLOW_A[q], ok: q === f }; })), { cols: 2, onOk: next, note: 'Raute oben mit Rücksprung = while (kopfgesteuert). Anweisung zuerst, Raute unten = do-while (fußgesteuert). Raute ohne Rücksprung = if bzw. if-else.' });
          });
        });
      }
      if (level === 3) steps.push(function (host, next) {
        var a = U.range(20, 90), b = U.range(6, 30), z1 = a, z2 = b, rest;
        while (z2 !== 0) { rest = z1 % z2; z1 = z2; z2 = rest; }
        W.q(host, 'Der PAP aus der Vorlesung (Euklid): Solange ' + c('z2 != 0') + ': ' + c('rest := z1 % z2; z1 := z2; z2 := rest') + '. Danach Ausgabe z1. Was wird für z1 = ' + a + ', z2 = ' + b + ' ausgegeben?');
        W.num(host, x, 'Ausgabe', z1, { onOk: next, frac: false, comma: false, neg: false, note: 'Euklidischer Algorithmus: GGT(' + a + ', ' + b + ') = ' + z1 + '.' });
      });
      W.steps(board, x, steps);
    }
  });
})();
