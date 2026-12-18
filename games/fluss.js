/* Kapitel 2 – Operatoren, Kontrollfluss und Codequalität
   Ausgabe-Orakel, Schleifen-Zähler, Kurzschluss-Detektiv, Typ-Waage, Switch-Weiche. */
(function () {
  'use strict';
  var MA = window.MA, U = MA.U, W = MA.W, C = MA.C, J = MA.J;
  var c = C.i;
  var I = '    ', I2 = I + I, I3 = I2 + I;

  function main(body) { return ['void main() {'].concat(body.map(function (l) { return I + l; })).concat(['}']); }
  /* Ausgabe als Antwortkarte */
  function outCard(lines) { return '<pre class="ocard">' + U.esc(lines.join('\n')) + '</pre>'; }
  function uniqOpts(right, wrongs) {
    var seen = {}, out = [];
    seen[right.join('\n')] = 1; out.push({ html: outCard(right), ok: true });
    wrongs.forEach(function (w) { var k = w.join('\n'); if (!seen[k] && out.length < 4) { seen[k] = 1; out.push({ html: outCard(w) }); } });
    return U.shuffle(out);
  }

  /* =============== Ausgabe-Orakel =============== */
  var TRACE = {
    inc: function (level) {
      var a = U.range(2, 9);
      if (level < 3) return {
        code: main(['int x = ' + a + ';', 'IO.println(x++);', 'IO.println(x);', 'IO.println(++x);']),
        out: [a, a + 1, a + 2], wrong: [[a + 1, a + 1, a + 2], [a, a, a + 1], [a + 1, a + 2, a + 3], [a, a + 1, a + 1]],
        note: 'x++ liefert erst den alten Wert und erhöht danach. ++x erhöht zuerst und liefert dann den neuen Wert.'
      };
      return {
        code: main(['int x = ' + a + ';', 'int y = x++ + ++x;', 'IO.println(y);', 'IO.println(x);']),
        out: [2 * a + 2, a + 2], wrong: [[2 * a + 1, a + 2], [2 * a, a + 1], [2 * a + 3, a + 2], [2 * a + 2, a + 1]],
        note: 'x++ liefert ' + a + ' (x wird ' + (a + 1) + '), danach ++x liefert ' + (a + 2) + '. Also y = ' + a + ' + ' + (a + 2) + ' = ' + (2 * a + 2) + '.'
      };
    },
    div: function () {
      var b = U.pick([2, 4, 5]), a; do { a = U.range(7, 29); } while (a % b === 0);
      var q = J.div(a, b), r = a % b;
      return {
        code: main(['int a = ' + a + ';', 'int b = ' + b + ';', 'IO.println(a / b);', 'IO.println(a % b);', 'IO.println((double) a / b);']),
        out: [q, r, J.d(a / b)], wrong: [[q, r, J.d(q)], [J.d(a / b), r, J.d(a / b)], [r, q, J.d(a / b)], [q + 1, r, J.d(a / b)]],
        note: 'int / int ist Ganzzahldivision: ' + a + ' / ' + b + ' = ' + q + ', Rest ' + r + '. Mit (double) wird vor der Division umgewandelt: ' + J.d(a / b) + '.'
      };
    },
    concat: function () {
      var a = U.range(1, 9), b = U.range(1, 9);
      return {
        code: main(['int a = ' + a + ';', 'int b = ' + b + ';', 'IO.println(a + b + "!");', 'IO.println("!" + a + b);', 'IO.println("!" + (a + b));']),
        out: [(a + b) + '!', '!' + a + b, '!' + (a + b)], wrong: [[a + '' + b + '!', '!' + a + b, '!' + (a + b)], [(a + b) + '!', '!' + (a + b), '!' + (a + b)], [a + '' + b + '!', '!' + (a + b), '!' + a + b]],
        note: 'Von links nach rechts: Solange beide Seiten Zahlen sind, wird addiert. Sobald ein String beteiligt ist, wird verkettet. Klammern werden zuerst berechnet.'
      };
    },
    compound: function () {
      var a = U.range(2, 9), b = U.range(1, 5), m = U.range(3, 7), t = U.range(2, 6);
      var x = a; x += b; x *= 2; x %= m;
      return {
        code: main(['int x = ' + a + ';', 'x += ' + b + ';', 'x *= 2;', 'x %= ' + m + ';', 'IO.println(x);', 'IO.println(x > ' + t + ' ? "groß" : "klein");']),
        out: [x, x > t ? 'groß' : 'klein'], wrong: [[(a + b) * 2, (a + b) * 2 > t ? 'groß' : 'klein'], [x, x > t ? 'klein' : 'groß'], [(a + b * 2) % m, (a + b * 2) % m > t ? 'groß' : 'klein'], [x + 1, x + 1 > t ? 'groß' : 'klein']],
        note: 'x += ' + b + ' → ' + (a + b) + ', x *= 2 → ' + ((a + b) * 2) + ', x %= ' + m + ' → ' + x + '. Der Bedingungsoperator a ? x : y liefert x, wenn a true ist.'
      };
    },
    chr: function () {
      var ch = U.pick(['A', 'C', 'K', 'b', 'm']), k = U.range(1, 3), code = ch.charCodeAt(0);
      return {
        code: main(['char c = \'' + ch + '\';', 'IO.println(c + ' + k + ');', 'IO.println((char) (c + ' + k + '));']),
        out: [code + k, String.fromCharCode(code + k)], wrong: [[String.fromCharCode(code + k), String.fromCharCode(code + k)], [ch + k, String.fromCharCode(code + k)], [code + k, code + k], [String.fromCharCode(code + k), code + k]],
        note: 'char + int ergibt int (Zeichencode): \'' + ch + '\' hat den Code ' + code + '. Erst der Cast (char) macht wieder ein Zeichen daraus.'
      };
    },
    cast: function () {
      var whole = U.range(5, 19), frac = U.pick([2, 5, 9]), d = whole + frac / 10;
      return {
        code: main(['double d = ' + d + ';', 'int i = (int) d;', 'IO.println(i);', 'IO.println(i / 2);', 'IO.println(i / 2.0);']),
        out: [whole, J.div(whole, 2), J.d(whole / 2)], wrong: [[Math.round(d), J.div(Math.round(d), 2), J.d(Math.round(d) / 2)], [whole, J.d(whole / 2), J.d(whole / 2)], [whole, J.div(whole, 2), J.d(J.div(whole, 2))], [J.d(whole), J.div(whole, 2), J.d(whole / 2)]],
        note: '(int) schneidet die Nachkommastellen ab (kein Runden): ' + d + ' → ' + whole + '. i / 2 ist Ganzzahldivision, i / 2.0 ist double.'
      };
    },
    ifelse: function () {
      var age = U.range(10, 70), g = U.pick(['F', 'M']);
      var status = 'C', adult = false;
      if (age >= 18) { adult = true; status = 'B'; if (age >= 30 && g === 'M') status = 'A'; }
      return {
        code: main(['int age = ' + age + ';', 'char gender = \'' + g + '\';', 'char status = \'C\';', 'boolean adult = false;', 'if (age >= 18) {', I + 'adult = true;', I + 'status = \'B\';', I + 'if (age >= 30 && gender == \'M\') {', I2 + 'status = \'A\';', I + '}', '}', 'IO.println("adult=" + adult);', 'IO.println("status=" + status);']),
        out: ['adult=' + adult, 'status=' + status], wrong: [['adult=' + !adult, 'status=' + status], ['adult=' + adult, 'status=' + (status === 'A' ? 'B' : 'A')], ['adult=' + adult, 'status=' + (status === 'C' ? 'B' : 'C')], ['adult=true', 'status=A']],
        note: 'age = ' + age + (age >= 18 ? ' ≥ 18, also adult=true und status=B. Innen: ' + (status === 'A' ? 'age ≥ 30 und gender == \'M\' → A.' : 'age ≥ 30 && gender == \'M\' ist false, status bleibt B.') : ' < 18, der Block wird übersprungen.')
      };
    },
    strings: function () {
      var w = U.pick(['Hallo', 'Java', 'DHBW']);
      return {
        code: main(['String a = "' + w + '";', 'String b = "' + w + '";', 'String c = new String("' + w + '");', 'IO.println(a == b);', 'IO.println(a == c);', 'IO.println(a.equals(c));']),
        out: ['true', 'false', 'true'], wrong: [['true', 'true', 'true'], ['false', 'false', 'true'], ['true', 'false', 'false'], ['false', 'true', 'true']],
        note: '== vergleicht Referenzen: a und b zeigen auf dasselbe String-Literal, c ist ein neues Objekt. equals vergleicht den Inhalt.'
      };
    },
    loop: function () {
      var n = U.range(3, 5), sum = 0, out = [];
      for (var i = 0; i < n; i++) { sum += i; out.push('sum = ' + sum); }
      var off = [], s2 = 0; for (var j = 1; j <= n; j++) { s2 += j; off.push('sum = ' + s2); }
      var pre = [], s3 = 0; for (var k = 0; k < n; k++) { pre.push('sum = ' + s3); s3 += k; }
      return {
        code: main(['int sum = 0;', 'for (int i = 0; i < ' + n + '; ++i) {', I + 'sum += i;', I + 'IO.println("sum = " + sum);', '}']),
        out: out, wrong: [off, pre, out.slice(0, n - 1)],
        note: 'i läuft von 0 bis ' + (n - 1) + ' (' + n + ' Durchläufe). Im ersten Durchlauf wird 0 addiert.'
      };
    }
  };
  var TRACE_L = { 1: ['inc', 'div', 'concat', 'loop', 'strings'], 2: ['inc', 'div', 'concat', 'compound', 'cast', 'ifelse', 'loop', 'strings', 'chr'], 3: ['inc', 'compound', 'cast', 'ifelse', 'chr', 'div', 'concat'] };
  MA.register({
    id: 'ausgabe', ch: 'fluss', tags: ['muss'], name: 'Ausgabe-Orakel', short: 'Code im Kopf ausführen', par: 60,
    how: 'Lies den Code und sag die Konsolenausgabe vorher. Nur ein Versuch!',
    tip: '<b>Code im Kopf ausführen:</b> Wertetabelle führen, Zeile für Zeile.<br><b>x++</b> liefert alten Wert, dann +1. <b>++x</b> erst +1, dann Wert.<br><b>int / int</b> = Ganzzahldivision (7 / 2 = 3), <b>%</b> = Rest (7 % 2 = 1).<br><b>(double) a / b</b> wandelt vor der Division um.<br><b>(int) 7.9</b> = 7 (abschneiden, nicht runden).<br><b>String-Verkettung:</b> 1 + 2 + "x" = "3x", "x" + 1 + 2 = "x12".<br><b>char + int</b> = int (\'A\' + 1 = 66).<br><b>Strings:</b> == vergleicht Referenzen, equals den Inhalt.<br>double wird mit .0 ausgegeben: 3.0',
    make: function (board, level, x) {
      var keys = U.sample(TRACE_L[level], level === 1 ? 2 : 3);
      W.steps(board, x, keys.map(function (k) {
        return function (host, next) {
          var t = TRACE[k](level);
          W.q(host, 'Was gibt das Programm aus?');
          host.insertAdjacentHTML('beforeend', C.block(t.code, { title: 'Main.java' }));
          W.choice(host, x, uniqOpts(t.out.map(String), t.wrong.map(function (w) { return w.map(String); })), { cols: 2, cls: 'outs', onOk: next, note: t.note });
        };
      }));
    }
  });

  /* =============== Schleifen-Zähler =============== */
  var LOOPS = {
    forsum: function (level) {
      var a = U.range(0, 3), b = U.range(a + 4, a + (level === 1 ? 7 : 12)), st = level === 1 ? 1 : U.pick([1, 2, 3]), le = level > 1 && Math.random() < 0.5;
      var sum = 0; for (var i = a; le ? i <= b : i < b; i += st) sum += i;
      return { code: main(['int sum = 0;', 'for (int i = ' + a + '; i ' + (le ? '<=' : '<') + ' ' + b + '; i ' + (st === 1 ? '++' : '+= ' + st) + ') {', I + 'sum += i;', '}', 'IO.println(sum);']), ans: sum, q: 'Welcher Wert wird ausgegeben?', note: 'Werte von i: ' + (function () { var v = []; for (var j = a; le ? j <= b : j < b; j += st) v.push(j); return v.join(' + '); })() + ' = ' + sum + '. Achte auf < oder <=.' };
    },
    count: function (level) {
      var a = U.range(0, 5), b = U.range(a + 3, a + 15), st = level === 1 ? 1 : U.pick([2, 3]), le = Math.random() < 0.5;
      var n = 0; for (var i = a; le ? i <= b : i < b; i += st) n++;
      return { code: main(['int count = 0;', 'for (int i = ' + a + '; i ' + (le ? '<=' : '<') + ' ' + b + '; i += ' + st + ') {', I + 'count++;', '}', 'IO.println(count);']), ans: n, q: 'Wie oft läuft der Schleifenrumpf? (Ausgabe)', note: 'i = ' + a + ', ' + (a + st) + ', … solange i ' + (le ? '<=' : '<') + ' ' + b + ' gilt: ' + n + ' Durchläufe.' };
    },
    halve: function () {
      var n = U.range(20, 200), c0 = n, cnt = 0;
      while (c0 > 1) { c0 = J.div(c0, 2); cnt++; }
      return { code: main(['int n = ' + n + ';', 'int steps = 0;', 'while (n > 1) {', I + 'n = n / 2;', I + 'steps++;', '}', 'IO.println(steps);']), ans: cnt, q: 'Welcher Wert wird ausgegeben?', note: 'Ganzzahldivision: ' + (function () { var v = [n], m = n; while (m > 1) { m = J.div(m, 2); v.push(m); } return v.join(' → '); })() + ': ' + cnt + ' Schritte.' };
    },
    dowhile: function () {
      var i0 = U.range(5, 15), lim = U.pick([i0 - U.range(1, 4), i0 + U.range(1, 3)]), cnt = 0, i = i0;
      do { cnt++; i++; } while (i < lim);
      return { code: main(['int i = ' + i0 + ';', 'int count = 0;', 'do {', I + 'count++;', I + 'i++;', '} while (i < ' + lim + ');', 'IO.println(count);']), ans: cnt, q: 'Welcher Wert wird ausgegeben?', note: 'do-while ist fußgesteuert: Der Rumpf läuft mindestens einmal, erst danach wird i < ' + lim + ' geprüft. Ergebnis: ' + cnt + '.' };
    },
    breakcont: function () {
      var n = U.range(7, 10), m = U.pick([3, 4, 5]), stop = U.range(m + 1, n - 1), kind = U.pick(['break', 'continue']);
      var sum = 0, vals = [];
      for (var i = 0; i < n; i++) { if ((i + 1) % m === 0) { if (kind === 'break') break; else continue; } sum += i; vals.push(i); }
      return { code: main(['int sum = 0;', 'for (int i = 0; i < ' + n + '; ++i) {', I + 'if ((i + 1) % ' + m + ' == 0) {', I2 + kind + ';', I + '}', I + 'sum += i;', '}', 'IO.println(sum);']), ans: sum, q: 'Welcher Wert wird ausgegeben?', note: (kind === 'break' ? 'break verlässt die Schleife beim ersten i mit (i + 1) % ' + m + ' == 0.' : 'continue überspringt nur die Durchläufe mit (i + 1) % ' + m + ' == 0.') + ' Addiert: ' + (vals.join(' + ') || '0') + ' = ' + sum + '.' };
    },
    nested: function () {
      var a = U.range(2, 5), b = U.range(2, 5), tri = Math.random() < 0.5, cnt = 0;
      for (var i = 0; i < a; i++) for (var j = 0; j < (tri ? i : b); j++) cnt++;
      return { code: main(['int count = 0;', 'for (int i = 0; i < ' + a + '; i++) {', I + 'for (int j = 0; j < ' + (tri ? 'i' : b) + '; j++) {', I2 + 'count++;', I + '}', '}', 'IO.println(count);']), ans: cnt, q: 'Welcher Wert wird ausgegeben?', note: tri ? 'Innen läuft j von 0 bis i − 1: 0 + 1 + … + ' + (a - 1) + ' = ' + cnt + '.' : a + ' · ' + b + ' = ' + cnt + ' Durchläufe des inneren Rumpfs.' };
    },
    whilecond: function () {
      var a = U.range(1, 4), lim = U.range(20, 60), f = U.pick([2, 3]), x0 = a, cnt = 0;
      while (x0 < lim) { x0 *= f; cnt++; }
      return { code: main(['int x = ' + a + ';', 'int count = 0;', 'while (x < ' + lim + ') {', I + 'x *= ' + f + ';', I + 'count++;', '}', 'IO.println(x + " " + count);']), ans: null, out: x0 + ' ' + cnt, q: 'Was wird ausgegeben?', note: 'x: ' + (function () { var v = [a], m = a; while (m < lim) { m *= f; v.push(m); } return v.join(' → '); })() + ', also ' + cnt + ' Durchläufe.', wrong: [[x0 / f + ' ' + (cnt - 1)], [x0 + ' ' + (cnt + 1)], [x0 * f + ' ' + (cnt + 1)]] };
    }
  };
  MA.register({
    id: 'schleifen', ch: 'fluss', tags: ['muss'], name: 'Schleifen-Zähler', short: 'for, while, do-while, break, continue', par: 60,
    how: 'Verfolge die Schleife und tippe das Ergebnis ein. Tipp: Wertetabelle im Kopf.',
    tip: '<b>for (Init; Bedingung; Update)</b>: Init einmal, Bedingung vor jedem Durchlauf, Update nach jedem Durchlauf.<br><b>while</b>: kopfgesteuert, eventuell 0 Durchläufe.<br><b>do { } while ();</b> fußgesteuert, mindestens 1 Durchlauf. Semikolon am Ende!<br><b>break</b>: Schleife sofort verlassen.<br><b>continue</b>: Rest des Durchlaufs überspringen, weiter mit Update.<br>Anzahl Durchläufe bei i = a; i < b; i++ → b − a, bei <= → b − a + 1.<br>Endlosschleifen vermeiden!',
    make: function (board, level, x) {
      var pool = level === 1 ? ['forsum', 'count', 'dowhile', 'forsum'] : level === 2 ? ['forsum', 'count', 'halve', 'dowhile', 'breakcont', 'nested'] : ['breakcont', 'nested', 'halve', 'whilecond', 'forsum', 'dowhile'];
      var ks = U.sample(pool, level === 1 ? 2 : 3);
      W.steps(board, x, ks.map(function (k) {
        return function (host, next) {
          var t = LOOPS[k](level);
          W.q(host, t.q);
          host.insertAdjacentHTML('beforeend', C.block(t.code, { title: 'Main.java' }));
          if (t.ans == null) W.choice(host, x, uniqOpts([t.out], t.wrong), { cols: 2, cls: 'outs', onOk: next, note: t.note });
          else W.num(host, x, 'Ausgabe', t.ans, { onOk: next, note: t.note, frac: false, comma: false });
        };
      }));
    }
  });

  /* =============== Kurzschluss-Detektiv =============== */
  MA.register({
    id: 'kurzschluss', ch: 'fluss', tags: ['muss'], name: 'Kurzschluss-Detektiv', short: '&&, ||, &, |, ^, !', par: 55,
    how: 'Werte die Bedingung aus und achte darauf, welche Teile überhaupt ausgewertet werden.',
    tip: '<b>Wahrheitstabelle:</b><br>a && b: nur true, wenn beide true<br>a || b: nur false, wenn beide false<br>a ^ b: true, wenn genau einer true (XOR)<br>!a: Wert umdrehen<br><b>Kurzschluss:</b> && wertet rechts nicht mehr aus, wenn links false. || wertet rechts nicht aus, wenn links true.<br>& und | werten immer beide Seiten aus.<br>Seiteneffekte wie ++i rechts werden beim Kurzschluss übersprungen!',
    make: function (board, level, x) {
      function stepVal(host, next) {
        var a = U.range(1, 9), b = U.range(1, 9);
        var P = [
          { s: '(x == ' + a + ') & (y == ' + (b + 1) + ')', v: true && false },
          { s: '(x == ' + a + ') | (y == ' + (b + 1) + ')', v: true },
          { s: '(x == ' + a + ') ^ (y == ' + (b + 1) + ')', v: true },
          { s: '!((x == ' + a + ') & (y == ' + (b + 1) + '))', v: true },
          { s: '(x > ' + (a - 1) + ') && (y < ' + b + ')', v: false },
          { s: '(x >= ' + a + ') ^ (y <= ' + b + ')', v: false },
          { s: '!(x != ' + a + ') || y > 100', v: true },
          { s: '(x + y) % 2 == 0 && x > 0', v: (a + b) % 2 === 0 }
        ];
        var p = U.pick(P);
        W.q(host, 'Mit ' + c('int x = ' + a + ';') + ' und ' + c('int y = ' + b + ';') + ': Welchen Wert hat der Ausdruck?<div class="expr code-expr">' + C.hl(p.s) + '</div>');
        W.choice(host, x, [{ html: c('true'), ok: p.v }, { html: c('false'), ok: !p.v }], { cols: 2, onOk: next, note: '&: beide true nötig. |: einer reicht. ^: genau einer. !: umdrehen.' });
      }
      function stepSide(host, next) {
        var a = U.range(2, 9), op = U.pick(['&&', '&', '||', '|']), leftTrue = Math.random() < 0.5;
        var cmp = leftTrue ? 'x > ' + (a - 1) : 'x > ' + (a + 1);
        var evalRight = op === '&' || op === '|' || (op === '&&' && leftTrue) || (op === '||' && !leftTrue);
        var i = evalRight ? 1 : 0;
        var code = main(['int x = ' + a + ';', 'int i = 0;', 'boolean r = (' + cmp + ') ' + op + ' (++i > 0);', 'IO.println(i);']);
        W.q(host, 'Welcher Wert von ' + c('i') + ' wird ausgegeben?');
        host.insertAdjacentHTML('beforeend', C.block(code, { title: 'Main.java' }));
        W.choice(host, x, [{ html: c('0'), ok: i === 0 }, { html: c('1'), ok: i === 1 }], { cols: 2, onOk: next,
          note: 'Links ist ' + (leftTrue ? 'true' : 'false') + '. ' + (op === '&' || op === '|' ? op + ' wertet immer beide Seiten aus, also läuft ++i.' : evalRight ? 'Das Ergebnis steht noch nicht fest, also wird rechts ++i ausgewertet.' : 'Bei ' + op + ' steht das Ergebnis schon fest (Kurzschluss), ++i wird übersprungen.') });
      }
      function stepTable(host, next) {
        var ops = [['a && b', function (a, b) { return a && b; }], ['a || b', function (a, b) { return a || b; }], ['a ^ b', function (a, b) { return a !== b; }], ['!a || b', function (a, b) { return !a || b; }]];
        var o = U.pick(level === 3 ? ops : ops.slice(0, 3));
        var rows = [[true, true], [true, false], [false, true], [false, false]];
        W.q(host, 'Welche Spalte gehört zu <span class="expr code-expr">' + C.hl(o[0]) + '</span>? (Zeilen: a/b = tt, tf, ft, ff)');
        var right = rows.map(function (r) { return o[1](r[0], r[1]); });
        var cand = [right];
        ops.forEach(function (q) { var col = rows.map(function (r) { return q[1](r[0], r[1]); }); if (col.join() !== right.join() && cand.length < 4 && !cand.some(function (cc) { return cc.join() === col.join(); })) cand.push(col); });
        while (cand.length < 4) { var rnd = rows.map(function () { return Math.random() < 0.5; }); if (!cand.some(function (cc) { return cc.join() === rnd.join(); })) cand.push(rnd); }
        var opts = cand.map(function (col, k) { return { html: '<span class="tfcol">' + col.map(function (v) { return '<i class="' + (v ? 'w' : 'f') + '">' + (v ? 'true' : 'false') + '</i>'; }).join('') + '</span>', ok: k === 0 }; });
        W.choice(host, x, U.shuffle(opts), { cols: 4, onOk: next, note: 'a && b nur bei tt true. a || b nur bei ff false. a ^ b bei tf und ft true.' });
      }
      var steps = level === 1 ? [stepTable, stepVal] : level === 2 ? [stepVal, stepSide, stepTable] : [stepSide, stepVal, stepSide];
      W.steps(board, x, steps.map(function (f) { return function (h, n) { f(h, n); }; }));
    }
  });

  /* =============== Typ-Waage =============== */
  function typeTasks() {
    var a = U.range(5, 19), b = U.pick([2, 4]), k = U.range(1, 3), ch = U.pick(['A', 'B', 'a']);
    var byteV = U.pick([130, 150, 200, 255, 300]);
    return [
      { e: a + ' / ' + b, t: 'int', v: String(J.div(a, b)), w: [['double', J.d(a / b)], ['int', String(Math.round(a / b))], ['double', J.d(J.div(a, b))]], n: 'int / int bleibt int (Ganzzahldivision).' },
      { e: a + ' / ' + b + '.0', t: 'double', v: J.d(a / b), w: [['int', String(J.div(a, b))], ['double', J.d(J.div(a, b))], ['float', J.d(a / b)]], n: 'Sobald ein double beteiligt ist, wird in double gerechnet.' },
      { e: a + ' % ' + (b + 1), t: 'int', v: String(a % (b + 1)), w: [['int', String(J.div(a, b + 1))], ['double', J.d(a / (b + 1))], ['int', String(a % (b + 1) + 1)]], n: '% liefert den Rest der Ganzzahldivision.' },
      { e: '(double) ' + a + ' / ' + b, t: 'double', v: J.d(a / b), w: [['double', J.d(J.div(a, b))], ['int', String(J.div(a, b))], ['int', String(Math.round(a / b))]], n: 'Der Cast gilt nur für ' + a + ', und zwar vor der Division.' },
      { e: '(double) (' + a + ' / ' + b + ')', t: 'double', v: J.d(J.div(a, b)), w: [['double', J.d(a / b)], ['int', String(J.div(a, b))], ['double', J.d(Math.round(a / b))]], n: 'Erst die Klammer: Ganzzahldivision, dann umwandeln.' },
      { e: '(int) ' + a + '.' + U.pick([5, 7, 9]), t: 'int', v: String(a), w: [['int', String(a + 1)], ['double', J.d(a)], ['long', String(a)]], n: 'Cast nach int schneidet ab, es wird nicht gerundet.' },
      { e: '\'' + ch + '\' + ' + k, t: 'int', v: String(ch.charCodeAt(0) + k), w: [['char', String.fromCharCode(ch.charCodeAt(0) + k)], ['String', ch + k], ['int', String(ch.charCodeAt(0))]], n: 'char + int ergibt int (Zeichencode). \'' + ch + '\' = ' + ch.charCodeAt(0) + '.' },
      { e: '(char) (\'' + ch + '\' + ' + k + ')', t: 'char', v: String.fromCharCode(ch.charCodeAt(0) + k), w: [['int', String(ch.charCodeAt(0) + k)], ['String', ch + k], ['char', ch]], n: 'Der Cast macht aus dem Zeichencode wieder ein Zeichen.' },
      { e: a + ' + ' + k + ' + "' + b + '"', t: 'String', v: '"' + (a + k) + b + '"', w: [['String', '"' + a + k + b + '"'], ['int', String(a + k + b)], ['String', '"' + (a + k + b) + '"']], n: 'Links zuerst: ' + a + ' + ' + k + ' = ' + (a + k) + ', dann Verkettung mit dem String.' },
      { e: '"' + b + '" + ' + a + ' + ' + k, t: 'String', v: '"' + b + a + k + '"', w: [['String', '"' + b + (a + k) + '"'], ['int', String(b + a + k)], ['String', '"' + (b + a) + k + '"']], n: 'Ab dem String wird alles verkettet.' },
      { e: '(byte) ' + byteV, t: 'byte', v: String(J.toByte(byteV)), w: [['byte', '127'], ['int', String(byteV)], ['byte', String(byteV - 128)]], n: 'byte geht nur von −128 bis 127. Die führenden Bits werden abgeschnitten: ' + byteV + ' − 256 = ' + J.toByte(byteV) + '.' },
      { e: 'b1 + b2  // byte b1 = ' + a + ', b2 = ' + b, t: 'int', v: String(a + b), w: [['byte', String(a + b)], ['short', String(a + b)], ['String', '"' + a + b + '"']], n: 'Bei Rechnungen wird mindestens in int umgewandelt. ' + c('byte b3 = b1 + b2;') + ' kompiliert deshalb nicht.' },
      { e: a + ' / ' + b + ' * 2.0', t: 'double', v: J.d(J.div(a, b) * 2), w: [['double', J.d(a / b * 2)], ['int', String(J.div(a, b) * 2)], ['double', J.d(a)]], n: 'Von links: erst ' + a + ' / ' + b + ' = ' + J.div(a, b) + ' (int), dann · 2.0.' },
      { e: a + 'L + ' + b, t: 'long', v: String(a + b), w: [['int', String(a + b)], ['double', J.d(a + b)], ['String', '"' + a + 'L' + b + '"']], n: 'long + int wird in den größeren Typ long umgewandelt.' }
    ];
  }
  MA.register({
    id: 'typwandel', ch: 'fluss', tags: ['muss'], name: 'Typ-Waage', short: 'Ergebnistyp und Wert bestimmen', par: 55,
    how: function (l) { return l === 1 ? 'Welchen Wert hat der Ausdruck?' : 'Welchen Typ und welchen Wert hat der Ausdruck?'; },
    tip: '<b>Implizit:</b> byte → short → int → long → float → double, char → int.<br>Rechnen mit byte/short/char → mindestens int.<br>Gemischt: der größere Typ gewinnt (int + double → double).<br><b>Explizit (Cast):</b> (int) 3.9 = 3 (Nachkommastellen weg), (byte) 200 = −56 (Bits abgeschnitten).<br>(double) a / b: erst Cast, dann Division. (double) (a / b): erst Ganzzahldivision.<br><b>Zuweisung:</b> rechte Seite wird in den Typ links umgewandelt: float f = 10 / 3 → 3.0',
    make: function (board, level, x) {
      var pool = typeTasks();
      if (level === 1) pool = pool.slice(0, 6).concat(pool.slice(8, 10));
      var ts = U.sample(pool, level === 1 ? 3 : 4);
      W.steps(board, x, ts.map(function (t) {
        return function (host, next) {
          W.q(host, 'Ausdruck:<div class="expr code-expr">' + C.hl(t.e) + '</div>');
          var right = level === 1 ? c(t.v) : '<b class="ty">' + t.t + '</b> ' + c(t.v);
          var seen = {}; seen[right] = 1;
          var opts = [{ html: right, ok: true }];
          t.w.forEach(function (w) { var h = level === 1 ? c(w[1]) : '<b class="ty">' + w[0] + '</b> ' + c(w[1]); if (!seen[h]) { seen[h] = 1; opts.push({ html: h }); } });
          W.choice(host, x, U.shuffle(opts), { cols: 2, onOk: next, note: t.n });
        };
      }));
    }
  });

  /* =============== Switch-Weiche =============== */
  function simSwitch(cases, v) {
    var start = -1;
    cases.forEach(function (cs, i) { if (start < 0 && cs.vals && cs.vals.indexOf(v) >= 0) start = i; });
    if (start < 0) cases.forEach(function (cs, i) { if (!cs.vals) start = i; });
    var r = 0, path = [];
    if (start < 0) return { r: 0, path: [] };
    for (var i = start; i < cases.length; i++) { if (cases[i].add != null) { r += cases[i].add; path.push(cases[i].add); } if (cases[i].brk) break; }
    return { r: r, path: path };
  }
  MA.register({
    id: 'switch', ch: 'fluss', tags: ['muss'], name: 'Switch-Weiche', short: 'Fall-through, break, Pfeil-switch', par: 55,
    how: 'Welcher Wert wird am Ende ausgegeben? Achte auf fehlende break-Anweisungen.',
    tip: '<b>Klassischer switch:</b> springt zum passenden case und läuft dann weiter bis zum nächsten <b>break</b> oder bis zum Ende (Fall-through).<br>' + c('case 4: case 11:') + ' = mehrere Werte für denselben Block.<br><b>default</b>: wenn kein case passt.<br><b>Pfeil-switch (seit Java 14):</b> ' + c('case 2, 3 -> { … }') + ', kein Fall-through, kein break nötig.<br>case-Werte: int, String, enum.',
    make: function (board, level, x) {
      function classic(host, next) {
        var n = U.range(3, 4), vals = U.sample([1, 2, 3, 4, 5, 6, 7], n).sort(function (a, b) { return a - b; });
        var cases = vals.map(function (v) { return { vals: [v], add: U.range(1, 9) * (Math.random() < 0.2 ? 10 : 1), brk: Math.random() < (level === 1 ? 0.5 : 0.35) }; });
        if (level >= 2 && Math.random() < 0.5) { cases[1].add = null; cases[1].brk = false; }
        cases.push({ vals: null, add: U.range(1, 9), brk: false });
        var v = Math.random() < 0.8 ? U.pick(vals) : 9;
        var res = simSwitch(cases, v);
        var code = ['int v = ' + v + ';', 'int r = 0;', 'switch (v) {'];
        cases.forEach(function (cs) {
          code.push(I + (cs.vals ? 'case ' + cs.vals[0] + ':' : 'default:'));
          if (cs.add != null) code.push(I2 + 'r += ' + cs.add + ';');
          if (cs.brk) code.push(I2 + 'break;');
        });
        code.push('}', 'IO.println(r);');
        W.q(host, 'Welcher Wert wird ausgegeben?');
        host.insertAdjacentHTML('beforeend', C.block(main(code), { title: 'Main.java' }));
        W.num(host, x, 'Ausgabe', res.r, { onOk: next, frac: false, comma: false, note: 'Start bei ' + (cases.some(function (cs) { return cs.vals && cs.vals[0] === v; }) ? 'case ' + v : 'default') + ', dann weiter bis break: ' + (res.path.join(' + ') || '0') + ' = ' + res.r + '.' });
      }
      function arrow(host, next) {
        var s = U.range(1, 5), names = ['Frühling', 'Sommer', 'Herbst', 'Winter'];
        var groups = U.pick([[[1], [2, 3], [4]], [[1, 2], [3], [4, 5]], [[1], [2], [3, 4]]]);
        var code = ['int season = ' + s + ';', 'String name;', 'switch (season) {'];
        var res = null;
        groups.forEach(function (g, i) { code.push(I + 'case ' + g.join(', ') + ' -> {', I2 + 'name = "' + names[i] + '";', I + '}'); if (g.indexOf(s) >= 0) res = names[i]; });
        code.push(I + 'default -> {', I2 + 'name = "' + names[3] + '";', I + '}', '}', 'IO.println(name);');
        if (!res) res = names[3];
        W.q(host, 'Pfeil-switch: Was wird ausgegeben?');
        host.insertAdjacentHTML('beforeend', C.block(main(code), { title: 'Main.java' }));
        W.choice(host, x, U.shuffle(names.map(function (n) { return { html: c(n), ok: n === res }; })), { cols: 2, onOk: next, note: 'Beim Pfeil-switch gibt es kein Fall-through. Mehrere Werte stehen mit Komma in einem case.' });
      }
      function str(host, next) {
        var op = U.pick(['+', '-', '*', '/']), a = U.range(6, 20), b = U.range(2, 5);
        var res = op === '+' ? a + b : op === '-' ? a - b : op === '*' ? a * b : J.div(a, b);
        var code = main(['String op = "' + op + '";', 'int a = ' + a + ', b = ' + b + ';', 'int r;', 'switch (op) {', I + 'case "+":', I2 + 'r = a + b;', I2 + 'break;', I + 'case "-":', I2 + 'r = a - b;', I2 + 'break;', I + 'case "*":', I2 + 'r = a * b;', I2 + 'break;', I + 'default:', I2 + 'r = a / b;', '}', 'IO.println(r);']);
        W.q(host, 'Switch mit String: Was wird ausgegeben?');
        host.insertAdjacentHTML('beforeend', C.block(code, { title: 'Rechner.java' }));
        W.num(host, x, 'Ausgabe', res, { onOk: next, frac: false, comma: false, note: op === '/' ? '"/" passt zu keinem case → default: ' + a + ' / ' + b + ' = ' + res + ' (Ganzzahldivision).' : 'case "' + op + '" passt, danach beendet break den switch.' });
      }
      var steps = level === 1 ? [classic, arrow] : level === 2 ? [classic, arrow, str] : [classic, classic, str];
      W.steps(board, x, steps);
    }
  });
})();
