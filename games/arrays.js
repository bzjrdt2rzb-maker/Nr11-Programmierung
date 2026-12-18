/* Kapitel 4 – Arrays, ArrayLists, statische Methoden, Referenzen, Rekursion, Suchen & Sortieren, Überladung */
(function () {
  'use strict';
  var MA = window.MA, U = MA.U, W = MA.W, C = MA.C, J = MA.J, $$ = U.$$;
  var c = C.i;
  var I = '    ', I2 = I + I;
  function main(body) { return ['void main() {'].concat(body.map(function (l) { return I + l; })).concat(['}']); }
  function choiceQ(host, x, q, right, wrongs, next, note, cols) {
    if (q) W.q(host, q);
    var seen = {}; seen[right] = 1;
    var opts = [{ html: right, ok: true }];
    wrongs.forEach(function (w) { if (!seen[w] && opts.length < 4) { seen[w] = 1; opts.push({ html: w }); } });
    W.choice(host, x, U.shuffle(opts), { onOk: next, note: note, cols: cols || 2 });
  }
  function arrLit(a) { return '{' + a.join(', ') + '}'; }

  /* =============== Array-Labor =============== */
  MA.register({
    id: 'arraylab', ch: 'arrays', tags: ['muss'], name: 'Array-Labor', short: 'Index, length, 2D-Arrays, Grenzen', par: 60,
    how: 'Beantworte die Fragen zum Array. Index beginnt bei 0!',
    tip: '<b>Deklaration:</b> ' + c('int[] a;') + ' oder ' + c('int a[];') + '<br><b>Initialisierung:</b> ' + c('new int[12]') + ' (Standardwerte 0 / false / null) oder ' + c('{31, 28, 31}') + '<br><b>Index:</b> 0 bis length − 1. ' + c('a[a.length]') + ' → ArrayIndexOutOfBoundsException<br><b>Größe:</b> ' + c('a.length') + ' (ohne Klammern), nicht änderbar<br><b>2D:</b> ' + c('int[][] m = new int[3][12];') + ', Zugriff ' + c('m[zeile][spalte]') + ', ' + c('m.length') + ' = Zeilen, ' + c('m[i].length') + ' = Länge der Zeile i, Zeilen dürfen verschieden lang sein<br><b>null:</b> kein Array → ' + c('values[0]') + ' gibt NullPointerException',
    make: function (board, level, x) {
      var n = U.range(5, 7), a = []; for (var i = 0; i < n; i++) a.push(U.range(1, 40));
      var code = 'int[] a = ' + arrLit(a) + ';';
      var qs = [
        function (host, next) { W.q(host, C.block([code]) + 'Welchen Wert hat ' + c('a.length') + '?'); W.num(host, x, 'a.length', n, { onOk: next, frac: false, comma: false, neg: false, note: 'length zählt die Elemente: ' + n + '. Der letzte Index ist ' + (n - 1) + '.' }); },
        function (host, next) { var k = U.range(1, n - 1); W.q(host, C.block([code]) + 'Welchen Wert hat ' + c('a[' + k + ']') + '?'); W.num(host, x, 'a[' + k + ']', a[k], { onOk: next, frac: false, comma: false, neg: false, note: 'Der Index beginnt bei 0: a[0] = ' + a[0] + ', a[' + k + '] = ' + a[k] + '.' }); },
        function (host, next) { W.q(host, C.block([code]) + 'Welchen Wert hat ' + c('a[a.length - 1]') + '?'); W.num(host, x, 'a[a.length - 1]', a[n - 1], { onOk: next, frac: false, comma: false, neg: false, note: 'a.length − 1 = ' + (n - 1) + ' ist der letzte Index.' }); },
        function (host, next) { choiceQ(host, x, C.block([code, 'IO.println(a[' + n + ']);']) + 'Was passiert?', 'ArrayIndexOutOfBoundsException', ['Ausgabe ' + a[n - 1], 'Ausgabe 0', 'Compilerfehler'], next, 'Index ' + n + ' liegt außerhalb von 0 bis ' + (n - 1) + '. Das merkt erst die Laufzeit.'); },
        function (host, next) { var m = U.range(3, 8), k = U.range(0, m - 1), t = U.pick(['int', 'boolean', 'String', 'double']); var dv = { int: '0', boolean: 'false', String: 'null', double: '0.0' }[t]; choiceQ(host, x, C.block([t + '[] werte = new ' + t + '[' + m + '];', 'IO.println(werte[' + k + ']);']) + 'Was wird ausgegeben?', c(dv), [c('0'), c('null'), c('false'), 'Compilerfehler', c('0.0')].filter(function (v) { return v !== c(dv); }), next, 'new füllt mit Standardwerten: 0 (int), 0.0 (double), false (boolean), null (Objekte wie String).'); },
        function (host, next) {
          var f = U.pick([['a[i] * 2', function (v) { return v * 2; }], ['a[i] + i', null], ['i * i', null]]), k = U.range(1, n - 1);
          var res = f[0] === 'a[i] * 2' ? a[k] * 2 : f[0] === 'a[i] + i' ? a[k] + k : k * k;
          W.q(host, C.block(main([code, 'for (int i = 0; i < a.length; i++) {', I + 'a[i] = ' + f[0] + ';', '}', 'IO.println(a[' + k + ']);'])) + 'Was wird ausgegeben?');
          W.num(host, x, 'Ausgabe', res, { onOk: next, frac: false, comma: false, neg: false, note: 'Für i = ' + k + ': a[' + k + '] = ' + f[0].replace(/a\[i\]/g, a[k]).replace(/i/g, k) + ' = ' + res + '.' });
        }
      ];
      var qs2 = [
        function (host, next) {
          var rows = U.range(2, 3), m = []; for (var r = 0; r < rows + 1; r++) { var len = level === 3 ? U.range(1, 4) : 3, row = []; for (var s = 0; s < len; s++) row.push(U.range(1, 9) * 10); m.push(row); }
          var r0 = U.range(0, m.length - 1), s0 = U.range(0, m[r0].length - 1);
          var ask = U.pick(['cell', 'len', 'rowlen']);
          var src = ['int[][] m = {'].concat(m.map(function (row, i) { return I + arrLit(row) + (i < m.length - 1 ? ',' : ''); })).concat(['};']);
          if (ask === 'cell') { W.q(host, C.block(src) + 'Welchen Wert hat ' + c('m[' + r0 + '][' + s0 + ']') + '?'); W.num(host, x, 'Wert', m[r0][s0], { onOk: next, frac: false, comma: false, neg: false, note: 'Erst Zeile ' + r0 + ' (0-basiert), dann Spalte ' + s0 + '.' }); }
          else if (ask === 'len') { W.q(host, C.block(src) + 'Welchen Wert hat ' + c('m.length') + '?'); W.num(host, x, 'm.length', m.length, { onOk: next, frac: false, comma: false, neg: false, note: 'm.length ist die Anzahl der Zeilen (der inneren Arrays).' }); }
          else { W.q(host, C.block(src) + 'Welchen Wert hat ' + c('m[' + r0 + '].length') + '?'); W.num(host, x, 'Länge', m[r0].length, { onOk: next, frac: false, comma: false, neg: false, note: 'm[' + r0 + '] ist ein eigenes Array mit ' + m[r0].length + ' Elementen.' }); }
        },
        function (host, next) { choiceQ(host, x, C.block(main(['int[] values = null;', 'IO.println(values.length);'])) + 'Was passiert?', 'NullPointerException', ['Ausgabe 0', 'ArrayIndexOutOfBoundsException', 'Ausgabe null'], next, 'values zeigt auf kein Array. Jeder Zugriff wie values.length oder values[0] wirft eine NullPointerException.'); }
      ];
      var pool = level === 1 ? U.sample(qs.slice(0, 3), 2).concat([qs[4]]) : level === 2 ? U.sample(qs, 3).concat([qs2[0]]) : U.sample(qs.slice(3), 2).concat(qs2);
      W.steps(board, x, pool);
    }
  });

  /* =============== Referenz-Detektiv =============== */
  function refTasks() {
    var p = U.range(1, 5), q = U.range(6, 9), z = U.range(10, 99);
    return [
      { code: main(['int[] a = {' + p + ', 2};', 'int[] b = a;', 'b[0] = ' + z + ';', 'IO.println(a[0]);']), ans: z, n: 'b = a kopiert nur die Referenz. Beide Variablen erreichen dasselbe Array.' },
      { code: ['import java.util.Arrays;', ''].concat(main(['int[] a = {' + p + ', 2};', 'int[] b = Arrays.copyOf(a, a.length);', 'b[0] = ' + z + ';', 'IO.println(a[0]);'])), ans: p, n: 'Arrays.copyOf erzeugt ein neues Array. a bleibt unverändert.' },
      { code: ['static void modify(int[] arr) {', I + 'arr[0] = ' + z + ';', '}', ''].concat(main(['int[] numbers = {' + p + ', 2};', 'modify(numbers);', 'IO.println(numbers[0]);'])), ans: z, n: 'Der Parameter bekommt eine Kopie der Referenz. Er erreicht dasselbe Array, die Änderung ist sichtbar.' },
      { code: ['static void replace(int[] arr) {', I + 'arr = new int[]{' + z + ', 2};', '}', ''].concat(main(['int[] numbers = {' + p + ', 2};', 'replace(numbers);', 'IO.println(numbers[0]);'])), ans: p, n: 'Die Neuzuweisung ändert nur den lokalen Parameter arr. numbers zeigt weiter auf das alte Array.' },
      { code: ['static void inc(int n) {', I + 'n = n + ' + q + ';', '}', ''].concat(main(['int x = ' + p + ';', 'inc(x);', 'IO.println(x);'])), ans: p, n: 'Primitive Werte werden kopiert. Die Methode ändert nur ihre Kopie.' },
      { code: main(['int x = ' + p + ';', 'int y = x;', 'y = ' + z + ';', 'IO.println(x);']), ans: p, n: 'Primitive Variablen speichern ihren Wert direkt. y = x kopiert den Wert.' },
      { code: main(['final int[] numbers = {' + p + ', 2};', 'numbers[0] = ' + z + ';', 'IO.println(numbers[0]);']), ans: z, n: 'final schützt nur die Variable vor Neuzuweisung, nicht den Inhalt des Arrays.' }
    ];
  }
  var REFQ = [
    { q: C.block(['import java.util.Arrays;', ''].concat(main(['int[] a = {1, 2};', 'int[] b = {1, 2};', 'IO.println(a == b);', 'IO.println(Arrays.equals(a, b));']))) + 'Was wird ausgegeben?', a: '<pre class="ocard">false\ntrue</pre>', w: ['<pre class="ocard">true\ntrue</pre>', '<pre class="ocard">false\nfalse</pre>', '<pre class="ocard">true\nfalse</pre>'], n: '== prüft, ob es dasselbe Array ist (zwei verschiedene Arrays → false). Arrays.equals vergleicht Inhalte → true.' },
    { q: C.block(main(['final int[] numbers = {1, 2};', 'numbers = new int[]{3, 4};'])) + 'Was passiert?', a: 'Compilerfehler: final-Variable darf nicht neu zugewiesen werden', w: ['numbers zeigt danach auf {3, 4}', 'Laufzeitfehler: NullPointerException', 'Die Werte 1 und 2 werden überschrieben'], n: 'final verhindert eine neue Zuweisung der Variablen. Den Inhalt darf man trotzdem ändern.' },
    { q: C.block(main(['int[] a = {1, 2};', 'int[] b = a;', 'IO.println(a == b);'])) + 'Was wird ausgegeben?', a: c('true'), w: [c('false'), 'Compilerfehler', c('[1, 2]')], n: 'Bei int[] b = a; zeigen beide auf dasselbe Array: == ist true.' },
    { q: 'Was bedeutet <b>flache Kopie</b> bei einem Array mit Objekten?', a: 'Nur die Referenzen werden kopiert, die Objekte selbst bleiben gemeinsam', w: ['Alle Objekte werden mitkopiert', 'Das Array wird nur halb kopiert', 'Die Elemente werden sortiert kopiert'], n: 'Tiefe Kopie: zusätzlich die veränderlichen Objekte kopieren.' }
  ];
  MA.register({
    id: 'referenz', ch: 'arrays', tags: ['muss'], name: 'Referenz-Detektiv', short: 'Zwei Variablen, ein Array?', par: 55,
    how: 'Zeichne im Kopf die Pfeile: Welche Variable zeigt auf welches Array?',
    tip: '<b>Primitive Variable</b> speichert den Wert direkt. ' + c('y = x') + ' kopiert den Wert.<br><b>Array-Variable</b> speichert eine Referenz. ' + c('b = a') + ' → beide zeigen auf dasselbe Array.<br><b>Unabhängige Kopie:</b> ' + c('Arrays.copyOf(a, a.length)') + ' oder ' + c('a.clone()') + '<br><b>Vergleich:</b> ' + c('a == b') + ' = dasselbe Array? ' + c('Arrays.equals(a, b)') + ' = gleiche Inhalte?<br><b>Methoden:</b> Java übergibt Werte. Bei Arrays wird die Referenz kopiert: Elemente ändern ist sichtbar, ' + c('arr = new int[]{…}') + ' bleibt lokal.<br><b>final int[]</b>: keine Neuzuweisung, Inhalt änderbar.',
    make: function (board, level, x) {
      var ts = refTasks();
      var pick = level === 1 ? [ts[0], ts[5]] : level === 2 ? U.sample(ts.slice(0, 4).concat(ts[6]), 3) : U.sample(ts.slice(2), 2);
      var steps = pick.map(function (t) { return function (host, next) { W.q(host, 'Was wird ausgegeben?'); host.insertAdjacentHTML('beforeend', C.block(t.code, { title: 'Main.java' })); W.num(host, x, 'Ausgabe', t.ans, { onOk: next, frac: false, comma: false, neg: false, note: t.n }); }; });
      if (level >= 2) U.sample(REFQ, level === 2 ? 1 : 2).forEach(function (r) { steps.push(function (host, next) { choiceQ(host, x, r.q, r.a, r.w, next, r.n, 1); }); });
      W.steps(board, x, steps);
    }
  });

  /* =============== ArrayList-Werkbank =============== */
  var NAMES = ['Hans', 'Peter', 'Klaus', 'Anna', 'Lea', 'Tom', 'Mia', 'Ben'];
  function listStr(l) { return '[' + l.join(', ') + ']'; }
  MA.register({
    id: 'arraylist', ch: 'arrays', tags: ['muss'], name: 'ArrayList-Werkbank', short: 'add, get, set, remove, size', par: 60,
    how: 'Führe die Methodenaufrufe nacheinander aus und sag den Inhalt bzw. die Ausgabe voraus.',
    tip: '<b>ArrayList:</b> dynamisch wachsende Liste, nur Objekte. Primitive Werte über Wrapper: Integer, Double, Boolean.<br>' + c('ArrayList<String> names = new ArrayList<String>();') + '<br>' + c('add(x)') + ' hinten anhängen · ' + c('get(i)') + ' lesen · ' + c('set(i, x)') + ' ersetzen · ' + c('remove(i)') + ' entfernen, Rest rückt nach vorne · ' + c('size()') + ' Anzahl (' + c('.length') + ' gibt es hier nicht!)<br>Ausgabe einer Liste: [Hans, Peter]<br>Falscher Index → IndexOutOfBoundsException',
    make: function (board, level, x) {
      function seq(host, next) {
        var pool = U.sample(NAMES, 6), l = [], code = ['ArrayList<String> names = new ArrayList<String>();'];
        var nAdd = level === 1 ? 3 : 4;
        for (var i = 0; i < nAdd; i++) { l.push(pool[i]); code.push('names.add("' + pool[i] + '");'); }
        var ops = level === 1 ? 1 : level === 2 ? 2 : 3;
        for (var k = 0; k < ops; k++) {
          var t = U.pick(['set', 'remove', 'add']), idx = U.range(0, l.length - 1);
          if (t === 'set') { var v = pool[4 + (k % 2)]; l[idx] = v; code.push('names.set(' + idx + ', "' + v + '");'); }
          else if (t === 'remove' && l.length > 2) { l.splice(idx, 1); code.push('names.remove(' + idx + ');'); }
          else { var v2 = pool[5 - (k % 2)]; l.push(v2); code.push('names.add("' + v2 + '");'); }
        }
        var ask = U.pick(['list', 'size', 'get']);
        var gi = U.range(0, l.length - 1);
        code.push(ask === 'list' ? 'IO.println(names);' : ask === 'size' ? 'IO.println(names.size());' : 'IO.println(names.get(' + gi + '));');
        W.q(host, 'Was wird ausgegeben?');
        host.insertAdjacentHTML('beforeend', C.block(main(code), { title: 'Main.java' }));
        if (ask === 'size') W.num(host, x, 'size()', l.length, { onOk: next, frac: false, comma: false, neg: false, note: 'Nach allen Aufrufen: ' + listStr(l) + ', also ' + l.length + ' Elemente.' });
        else if (ask === 'get') choiceQ(host, x, '', c(l[gi]), l.filter(function (v, i) { return i !== gi; }).map(c).concat(pool.map(c)), next, 'Liste am Ende: ' + listStr(l) + '. Index ' + gi + ' (0-basiert).');
        else {
          var wr = [];
          var alt = l.slice(); alt.reverse(); wr.push(listStr(alt));
          var alt2 = l.slice(); if (alt2.length > 1) { var tmp = alt2[0]; alt2[0] = alt2[1]; alt2[1] = tmp; } wr.push(listStr(alt2));
          wr.push(listStr(pool.slice(0, nAdd)));
          wr.push(listStr(l.concat([pool[5]])));
          choiceQ(host, x, '', '<pre class="ocard">' + listStr(l) + '</pre>', wr.map(function (w) { return '<pre class="ocard">' + w + '</pre>'; }), next, 'Schritt für Schritt: remove(i) lässt die folgenden Elemente nachrücken, set(i, x) ersetzt, add hängt hinten an. Ergebnis ' + listStr(l) + '.', 1);
        }
      }
      var QS = [
        { q: 'Welche Deklaration ist <b>korrekt</b>?', a: c('ArrayList<Integer> zahlen = new ArrayList<Integer>();'), w: [c('ArrayList<int> zahlen = new ArrayList<int>();'), c('ArrayList zahlen[] = new ArrayList[];'), c('ArrayList<Integer> zahlen = new int[10];')], n: 'ArrayLists speichern nur Objekte. Für int nimmt man die Wrapper-Klasse Integer.' },
        { q: 'Wie bekommt man die Anzahl der Elemente einer ArrayList ' + c('list') + '?', a: c('list.size()'), w: [c('list.length'), c('list.length()'), c('list.count')], n: '.length gibt es nur bei Arrays. ArrayList: size().' },
        { q: C.block(['ArrayList<String> l = new ArrayList<String>();', 'l.add("A");', 'IO.println(l.get(1));']) + 'Was passiert?', a: 'IndexOutOfBoundsException', w: ['Ausgabe A', 'Ausgabe null', 'Compilerfehler'], n: 'Die Liste hat nur Index 0. get(1) liegt außerhalb.' },
        { q: 'Was ist der wichtigste Unterschied zwischen Array und ArrayList?', a: 'Die ArrayList kann zur Laufzeit wachsen und schrumpfen', w: ['Ein Array kann nur Strings speichern', 'Eine ArrayList hat eine feste Größe', 'Arrays beginnen bei Index 1'], n: 'Array: feste Größe. ArrayList: add/remove zur Laufzeit, keine Größenbeschränkung.' }
      ];
      var steps = [seq];
      if (level >= 2) steps.push(function (host, next) { var q = U.pick(QS); choiceQ(host, x, q.q, q.a, q.w, next, q.n, 1); });
      if (level === 3) steps.push(seq);
      W.steps(board, x, steps);
    }
  });

  /* =============== Rekursions-Turm =============== */
  function fak(n) { return n <= 1 ? 1 : n * fak(n - 1); }
  MA.register({
    id: 'rekursion', ch: 'arrays', tags: ['muss'], name: 'Rekursions-Turm', short: 'Basisfall, Aufrufe, Rückgaben', par: 70,
    how: 'Verfolge die rekursiven Aufrufe bis zum Basisfall und wieder zurück.',
    tip: '<b>Rekursion:</b> Methode ruft sich selbst mit kleinerem Problem auf.<br><b>1. Basisfall</b> (Abbruchbedingung): ohne weiteren Aufruf lösbar.<br><b>2. Rekursiver Fall</b>: Aufruf mit verkleinerter Eingabe.<br>Ohne Basisfall: endlos → StackOverflowError.<br>' + c('fak(4) = 4 · fak(3) = 4 · 3 · fak(2) = 4 · 3 · 2 · fak(1) = 24') + '<br>GGT rekursiv: ' + c('ggt(z1, z2) = z2 == 0 ? z1 : ggt(z2, z1 % z2)') + '<br>Ausgabe <b>vor</b> dem Aufruf → absteigend, <b>nach</b> dem Aufruf → aufsteigend.',
    make: function (board, level, x) {
      var FAK = ['static int fak(int n) {', I + 'if (n <= 1) {', I2 + 'return 1;', I + '}', I + 'return n * fak(n - 1);', '}'];
      var steps = [];
      var n = level === 1 ? U.range(3, 5) : U.range(4, 6);
      steps.push(function (host, next) {
        W.q(host, 'Welchen Wert liefert ' + c('fak(' + n + ')') + '?');
        host.insertAdjacentHTML('beforeend', C.block(FAK));
        W.num(host, x, 'fak(' + n + ')', fak(n), { onOk: next, frac: false, comma: false, neg: false, note: 'fak(' + n + ') = ' + U.seq(n, 1).reverse().join(' · ') + ' = ' + fak(n) + '.' });
      });
      if (level === 1) steps.push(function (host, next) {
        W.q(host, 'Tippe die Zeile mit dem <b>Basisfall</b> (Abbruchbedingung) an.');
        W.lines(host, x, FAK, 1, { note: 'Der Basisfall ist if (n <= 1): hier endet die Rekursion ohne weiteren Aufruf.' , onOk: next });
      });
      if (level >= 2) {
        steps.push(function (host, next) {
          var k = U.range(3, 6);
          W.q(host, 'Wie oft wird ' + c('fak') + ' insgesamt aufgerufen, wenn man ' + c('fak(' + k + ')') + ' startet (den ersten Aufruf mitgezählt)?');
          host.insertAdjacentHTML('beforeend', C.block(FAK));
          W.num(host, x, 'Aufrufe', k, { onOk: next, frac: false, comma: false, neg: false, note: 'fak(' + k + ') → ' + U.seq(k - 1, 1).reverse().map(function (v) { return 'fak(' + v + ')'; }).join(' → ') + ': ' + k + ' Aufrufe, fak(1) ist der Basisfall.' });
        });
        var a = U.range(30, 99), b = U.range(8, 29), calls = 0;
        (function g(p, q) { calls++; if (q !== 0) g(q, p % q); })(a, b);
        var gg = (function g(p, q) { return q === 0 ? p : g(q, p % q); })(a, b);
        var mys = U.pick(['ggt', 'quer', 'print']);
        steps.push(function (host, next) {
          if (mys === 'ggt') {
            W.q(host, 'Welchen Wert liefert ' + c('ggt(' + a + ', ' + b + ')') + '?');
            host.insertAdjacentHTML('beforeend', C.block(['static int ggt(int z1, int z2) {', I + 'if (z2 == 0) {', I2 + 'return z1;', I + '} else {', I2 + 'return ggt(z2, z1 % z2);', I + '}', '}']));
            var trace = [], p = a, q = b; while (q !== 0) { trace.push('ggt(' + p + ', ' + q + ')'); var t = p % q; p = q; q = t; } trace.push('ggt(' + p + ', 0)');
            W.num(host, x, 'Ergebnis', gg, { onOk: next, frac: false, comma: false, neg: false, note: trace.join(' → ') + ' = ' + gg + '.' });
          } else if (mys === 'quer') {
            var z = U.range(100, 9999), qs = String(z).split('').reduce(function (s, d) { return s + Number(d); }, 0);
            W.q(host, 'Welchen Wert liefert ' + c('f(' + z + ')') + '?');
            host.insertAdjacentHTML('beforeend', C.block(['static int f(int n) {', I + 'if (n == 0) {', I2 + 'return 0;', I + '}', I + 'return n % 10 + f(n / 10);', '}']));
            W.num(host, x, 'Ergebnis', qs, { onOk: next, frac: false, comma: false, neg: false, note: 'n % 10 ist die letzte Ziffer, n / 10 schneidet sie ab: die Quersumme ' + String(z).split('').join(' + ') + ' = ' + qs + '.' });
          } else {
            var m = U.range(3, 4), before = Math.random() < 0.5;
            var down = U.seq(m, 1).reverse(), up = U.seq(m, 1);
            W.q(host, 'Was gibt ' + c('p(' + m + ')') + ' aus?');
            host.insertAdjacentHTML('beforeend', C.block(['static void p(int n) {', I + 'if (n == 0) {', I2 + 'return;', I + '}', before ? I + 'IO.println(n);' : I + 'p(n - 1);', before ? I + 'p(n - 1);' : I + 'IO.println(n);', '}']));
            var right = (before ? down : up).join('\n'), wrong = (before ? up : down).join('\n');
            choiceQ(host, x, '', '<pre class="ocard">' + right + '</pre>', ['<pre class="ocard">' + wrong + '</pre>', '<pre class="ocard">' + (before ? down : up).concat([0]).join('\n') + '</pre>', '<pre class="ocard">' + m + '</pre>'], next, before ? 'Die Ausgabe steht vor dem rekursiven Aufruf: zuerst ' + m + ', dann absteigend.' : 'Die Ausgabe steht nach dem Aufruf: Sie passiert erst auf dem Rückweg, also aufsteigend ab 1.', 2);
          }
        });
      }
      if (level === 3) steps.push(function (host, next) {
        choiceQ(host, x, 'Was passiert, wenn der Basisfall fehlt?', 'Die Methode ruft sich endlos auf, bis der Aufrufstapel überläuft (StackOverflowError)', ['Java ergänzt automatisch return 0', 'Der Compiler meldet immer einen Fehler', 'Die Methode läuft genau einmal'], next, 'Rekursion braucht einen Basisfall, sonst endlose Aufrufe. Nachteil der Rekursion: höherer Speicherverbrauch durch den Aufrufstapel.', 1);
      });
      W.steps(board, x, steps);
    }
  });

  /* =============== Such- & Sortier-Lauf =============== */
  function bubblePass(a) { a = a.slice(); for (var j = 0; j < a.length - 1; j++) if (a[j] > a[j + 1]) { var t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; } return a; }
  function insertStep(a, k) { a = a.slice(); for (var i = 1; i <= k; i++) { var v = a[i], j = i - 1; while (j >= 0 && a[j] > v) { a[j + 1] = a[j]; j--; } a[j + 1] = v; } return a; }
  MA.register({
    id: 'suche', ch: 'arrays', tags: ['muss'], name: 'Such- & Sortier-Lauf', short: 'Binäre Suche, Bubble & Insertion Sort', par: 70,
    how: 'Binäre Suche: Tippe jeweils das Element an, mit dem verglichen wird (die Mitte). Sortieren: Wie sieht das Array danach aus?',
    tip: '<b>Binäre Suche</b> (nur sortiert!): Mitte = (links + rechts) / 2 (ganzzahlig). Gesucht kleiner → links weitersuchen (rechts = mitte − 1), größer → rechts (links = mitte + 1). O(log n).<br><b>Lineare Suche:</b> vorne beginnen, jedes Element prüfen. O(n).<br><b>Bubble Sort:</b> benachbarte Paare vergleichen und tauschen. Nach dem 1. Durchlauf steht das Größte ganz rechts. O(n²).<br><b>Insertion Sort:</b> nächstes Element in den schon sortierten linken Teil einfügen. Best Case (schon sortiert) O(n), Worst Case O(n²).',
    make: function (board, level, x) {
      function bin(host, next) {
        var n = level === 1 ? 7 : level === 2 ? 11 : 15, a = [], v = U.range(1, 4);
        for (var i = 0; i < n; i++) { a.push(v); v += U.range(1, 5); }
        var ti = U.range(0, n - 1), t = a[ti];
        W.q(host, 'Gesucht wird <b class="big-n">' + t + '</b>. Tippe das Vergleichselement (die Mitte) an.');
        var row = U.el('div', 'arrrow'); host.appendChild(row);
        var cells = a.map(function (val, i) { var b = U.el('button', 'acell', '<b>' + val + '</b><small>' + i + '</small>'); b.type = 'button'; row.appendChild(b); return b; });
        var info = U.el('p', 'sk-poly'); host.appendChild(info);
        var l = 0, r = n - 1, mid = J.div(l + r, 2), steps = 0;
        function paint() { cells.forEach(function (b, i) { b.classList.toggle('out', i < l || i > r); b.classList.toggle('lb', i === l); b.classList.toggle('rb', i === r); }); info.innerHTML = 'links = ' + l + ', rechts = ' + r + ' → Mitte = (' + l + ' + ' + r + ') / 2 = ?'; }
        paint();
        x.budget(2);
        x.onReveal(function () { cells.forEach(function (b) { b.disabled = true; }); cells[ti].classList.add('reveal'); });
        cells.forEach(function (b, i) {
          if (window.MA_TEST) b._i = i;
          b.addEventListener('click', function () {
            if (x.isDone() || b.disabled || i < l || i > r) return;
            if (i !== mid) { b.classList.add('bad'); x.shake(b); x.timeout(function () { b.classList.remove('bad'); }, 600); x.miss('Mitte = (links + rechts) / 2 ganzzahlig: (' + l + ' + ' + r + ') / 2 = ' + mid + '.'); return; }
            steps++; x.sfx.tap(); b.classList.add('cmp');
            if (a[i] === t) { b.classList.add('good'); info.innerHTML = 'Gefunden nach ' + steps + ' Vergleich' + (steps === 1 ? '' : 'en') + '. Lineare Suche hätte ' + (ti + 1) + ' gebraucht.'; cells.forEach(function (q) { q.disabled = true; }); x.sfx.ok(); x.timeout(next, x.reduce() ? 500 : 1300); return; }
            if (t < a[i]) r = i - 1; else l = i + 1;
            mid = J.div(l + r, 2);
            x.timeout(function () { b.classList.remove('cmp'); paint(); }, 350);
          });
        });
      }
      function arrHtml(a) { return '<span class="arrlit">' + a.map(function (v) { return '<i>' + v + '</i>'; }).join('') + '</span>'; }
      function bubble(host, next) {
        var a = U.shuffle(U.sample(U.seq(30, 1), level === 1 ? 5 : 6));
        var res = bubblePass(a);
        var wr = [a.slice().sort(function (p, q) { return p - q; }), (function () { var b = a.slice(); var m = Math.max.apply(null, b); b.splice(b.indexOf(m), 1); b.push(m); return b; })(), bubblePass(bubblePass(a)), a.slice().reverse()];
        W.q(host, 'Bubble Sort: Wie sieht ' + arrHtml(a) + ' nach dem <b>ersten Durchlauf</b> aus?');
        var seen = {}; seen[res.join()] = 1;
        var opts = [{ html: arrHtml(res), ok: true }];
        wr.forEach(function (w) { if (!seen[w.join()]) { seen[w.join()] = 1; opts.push({ html: arrHtml(w) }); } });
        W.choice(host, x, U.shuffle(opts.slice(0, 4)), { cols: 1, onOk: next, note: 'Ein Durchlauf vergleicht jedes Nachbarpaar von links nach rechts und tauscht, wenn links größer ist. Das Größte wandert ganz nach rechts, der Rest ist noch nicht sortiert.' });
      }
      function insertion(host, next) {
        var a = U.shuffle(U.sample(U.seq(30, 1), 6)), k = U.range(2, 3);
        var res = insertStep(a, k);
        W.q(host, 'Insertion Sort auf ' + arrHtml(a) + ': Wie sieht das Array aus, nachdem die ersten <b>' + (k + 1) + '</b> Elemente sortiert sind?');
        var wr = [insertStep(a, k + 1), insertStep(a, k - 1), a.slice().sort(function (p, q) { return p - q; }), bubblePass(a)];
        var seen = {}; seen[res.join()] = 1;
        var opts = [{ html: arrHtml(res), ok: true }];
        wr.forEach(function (w) { if (!seen[w.join()]) { seen[w.join()] = 1; opts.push({ html: arrHtml(w) }); } });
        W.choice(host, x, U.shuffle(opts.slice(0, 4)), { cols: 1, onOk: next, note: 'Insertion Sort: Links wächst ein sortierter Teil. Das nächste Element wird an der passenden Stelle eingefügt, der Rest rechts bleibt unverändert.' });
      }
      var steps = level === 1 ? [bin, bubble] : level === 2 ? [bin, bubble, insertion] : [bin, insertion, bin];
      W.steps(board, x, steps);
    }
  });

  /* =============== Überladungs-Weiche =============== */
  MA.register({
    id: 'ueberladung', ch: 'arrays', tags: ['muss'], name: 'Überladungs-Weiche', short: 'Welche Methode wird aufgerufen?', par: 55,
    how: 'Java wählt die Variante anhand der Parametertypen. Welche wird aufgerufen, welche Überladung ist erlaubt?',
    tip: '<b>Überladung:</b> gleicher Methodenname, unterschiedliche Parameterliste (Anzahl oder Datentypen).<br>Nur ein anderer Rückgabetyp reicht <b>nicht</b>! Andere Parameternamen auch nicht.<br>Java wählt die Variante, deren Parametertypen am besten passen. Passt keine genau, wird implizit erweitert (char → int → long → float → double).<br>Beispiel: Math.max gibt es für int, long, float, double.<br>Statische Methode: ' + c('static int calcSum(int a, int b) { return a + b; }'),
    make: function (board, level, x) {
      var DEF = ['static void show(int v) { IO.println("int"); }', 'static void show(double v) { IO.println("double"); }', 'static void show(String v) { IO.println("String"); }'];
      var CALLS = [['show(' + U.range(2, 99) + ')', 'int', 'Ganzzahl-Literal → int passt genau.'], ['show(' + U.range(1, 9) + '.5)', 'double', 'Kommazahl-Literal ist double.'], ['show("' + U.range(1, 9) + '")', 'String', 'Anführungszeichen → String.'], ['show(\'A\')', 'int', 'Für char gibt es keine Variante. char wird implizit zu int erweitert (int ist näher als double).'], ['show(' + U.range(2, 9) + 'L)', 'double', 'Für long gibt es keine Variante. long kann nicht zu int, aber zu double erweitert werden.'], ['show(' + U.range(2, 9) + '.5f)', 'double', 'float wird zu double erweitert.']];
      var VALID = [
        { a: 'int sum(int a, int b)', b: 'int sum(int a, int b, int c)', ok: true, n: 'Andere Anzahl der Parameter: erlaubt.' },
        { a: 'double max(double a, double b)', b: 'int max(int a, int b)', ok: true, n: 'Andere Parametertypen: erlaubt.' },
        { a: 'int f(int x)', b: 'double f(int x)', ok: false, n: 'Nur der Rückgabetyp unterscheidet sich: nicht erlaubt.' },
        { a: 'void print(int zahl)', b: 'void print(int wert)', ok: false, n: 'Nur die Parameternamen unterscheiden sich, die Typen sind gleich: nicht erlaubt.' },
        { a: 'void m(int a, double b)', b: 'void m(double a, int b)', ok: true, n: 'Andere Reihenfolge der Typen: erlaubt.' }
      ];
      var steps = [];
      U.sample(level === 1 ? CALLS.slice(0, 3) : CALLS, level === 1 ? 2 : 2).forEach(function (cl) {
        steps.push(function (host, next) {
          W.q(host, 'Was gibt der Aufruf ' + c(cl[0] + ';') + ' aus?');
          host.insertAdjacentHTML('beforeend', C.block(DEF));
          W.choice(host, x, ['int', 'double', 'String'].map(function (t) { return { html: c(t), ok: t === cl[1] }; }), { cols: 3, onOk: next, note: cl[2] });
        });
      });
      if (level >= 2) steps.push(function (host, next) {
        var v = U.pick(VALID);
        W.q(host, 'Dürfen diese beiden Methoden in derselben Klasse stehen?' + C.block([v.a + ' { … }', v.b + ' { … }']));
        W.choice(host, x, [{ html: 'Ja, gültige Überladung', ok: v.ok }, { html: 'Nein, Compilerfehler', ok: !v.ok }], { cols: 2, onOk: next, note: v.n });
      });
      if (level === 3) steps.push(function (host, next) {
        W.q(host, 'Was gibt ' + c('IO.println(divide(1, 0));') + ' aus? (Beispiel aus der Vorlesung)');
        host.insertAdjacentHTML('beforeend', C.block(['public static double divide(double z1, double z2) {', I + 'if (z2 == 0) return Double.POSITIVE_INFINITY;', I + 'return z1 / z2;', '}', 'public static double divide(long z1, long z2) {', I + 'if (z2 == 0) return 0;', I + 'return z1 / z2;', '}']));
        W.choice(host, x, U.shuffle([{ html: c('0.0'), ok: true }, { html: c('Infinity') }, { html: c('0') }, { html: 'ArithmeticException' }]), { cols: 2, onOk: next, note: 'int-Argumente passen am besten zu long (int → long ist die engere Erweiterung). Die long-Variante liefert 0, als double ausgegeben 0.0. divide(1f, 0f) würde die double-Variante nehmen: Infinity.' });
      });
      W.steps(board, x, steps);
    }
  });
})();
