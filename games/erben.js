/* Kapitel 6 – Vererbung, Polymorphie, Abstraktion, Interfaces, Fehlerbehandlung */
(function () {
  'use strict';
  var MA = window.MA, U = MA.U, W = MA.W, C = MA.C;
  var c = C.i;
  var I = '    ', I2 = I + I;
  function oc(t) { return '<pre class="ocard">' + U.esc(t) + '</pre>'; }
  function choiceQ(host, x, q, right, wrongs, next, note, cols) {
    if (q) W.q(host, q);
    var seen = {}; seen[right] = 1;
    var opts = [{ html: right, ok: true }];
    wrongs.forEach(function (w) { if (!seen[w] && opts.length < 4) { seen[w] = 1; opts.push({ html: w }); } });
    W.choice(host, x, U.shuffle(opts), { onOk: next, note: note, cols: cols || 1 });
  }

  /* =============== Polymorphie-Orakel =============== */
  var ANIM = [['Tier', 'Hund', 'Welpe', '...', 'Wuff', 'Kläff'], ['Fahrzeug', 'Auto', 'Sportwagen', 'Brumm', 'Tuut', 'Vroom'], ['Konto', 'Sparkonto', 'Festgeld', 'Konto', 'Sparkonto', 'Festgeld']];
  MA.register({
    id: 'poly', ch: 'erben', tags: ['muss'], name: 'Polymorphie-Orakel', short: 'Welche Methode läuft wirklich?', par: 70,
    how: 'Statischer Typ (Deklaration) oder dynamischer Typ (new …)? Sag die Ausgabe voraus.',
    tip: '<b>Statischer Typ:</b> aus der Deklaration (' + c('Tier t') + '). Bestimmt, welche Methoden man aufrufen <b>darf</b> (Compiler).<br><b>Dynamischer Typ:</b> aus ' + c('new Hund()') + '. Bestimmt, welche überschriebene Methode <b>läuft</b>.<br>Nicht überschriebene Methoden werden von der Oberklasse geerbt.<br>' + c('super.methode()') + ' ruft die Version der Oberklasse.<br><b>Konstruktoren:</b> zuerst die oberste Klasse, dann abwärts. Ohne super(...) wird super() automatisch aufgerufen.<br><b>Überschreiben</b> (gleiche Signatur, @Override) ≠ <b>Überladen</b> (andere Parameter).',
    make: function (board, level, x) {
      var h = U.pick(ANIM), A = h[0], B = h[1], Cc = h[2];
      var sA = h[3], sB = h[4], sC = h[5];
      var cls = ['class ' + A + ' {', I + 'String laut() { return "' + sA + '"; }', I + 'String art() { return "' + A + '"; }', '}', 'class ' + B + ' extends ' + A + ' {', I + '@Override', I + 'String laut() { return "' + sB + '"; }', '}', 'class ' + Cc + ' extends ' + B + ' {', I + '@Override', I + 'String laut() { return "' + sC + '"; }', I + 'String extra() { return "!"; }', '}'];
      var types = [A, B, Cc], snd = [sA, sB, sC];
      function dyn(host, next) {
        var st = U.range(0, 1), dy = U.range(st, 2);
        var m = level === 1 ? 'laut' : U.pick(['laut', 'laut', 'art']);
        var out = m === 'laut' ? snd[dy] : A;
        W.q(host, 'Was gibt ' + c(types[st] + ' v = new ' + types[dy] + '();') + ' gefolgt von ' + c('IO.println(v.' + m + '());') + ' aus?');
        host.insertAdjacentHTML('beforeend', C.block(cls));
        choiceQ(host, x, '', c(out), snd.concat([A, B]).map(c), next, m === 'laut' ? 'Entscheidend ist der dynamische Typ ' + types[dy] + ': dessen überschriebene Version von laut() läuft.' : 'art() wird nirgends überschrieben, also läuft die geerbte Version aus ' + A + '.', 2);
      }
      function compile(host, next) {
        var st = U.range(0, 1);
        W.q(host, 'Was passiert bei ' + c(types[st] + ' v = new ' + Cc + '();') + ' und ' + c('v.extra();') + '?');
        host.insertAdjacentHTML('beforeend', C.block(cls));
        choiceQ(host, x, '', 'Compilerfehler: extra() gibt es im statischen Typ ' + types[st] + ' nicht', ['Ausgabe !', 'ClassCastException zur Laufzeit', 'Ausgabe ' + sC], next, 'Über die Variable sind nur Methoden des statischen Typs sichtbar. Erst ' + c('((' + Cc + ') v).extra()') + ' würde gehen.', 1);
      }
      function loop(host, next) {
        var arr = U.shuffle([0, 1, 2, U.range(0, 2)]);
        var src = [A + '[] liste = {' + arr.map(function (k) { return 'new ' + types[k] + '()'; }).join(', ') + '};', 'for (' + A + ' v : liste) {', I + 'IO.println(v.laut());', '}'];
        W.q(host, 'Was gibt die Schleife aus?');
        host.insertAdjacentHTML('beforeend', C.block(cls.concat(['', '// in main:']).concat(src)));
        var right = arr.map(function (k) { return snd[k]; }).join('\n');
        choiceQ(host, x, '', oc(right), [oc(arr.map(function () { return sA; }).join('\n')), oc(arr.map(function (k) { return snd[Math.min(k + 1, 2)]; }).join('\n')), oc(arr.map(function (k) { return snd[2 - k]; }).join('\n'))], next, 'Subtyp-Polymorphie: Das Array hat den statischen Typ ' + A + '[], aber jedes Objekt ruft seine eigene laut()-Version auf.', 2);
      }
      function ctor(host, next) {
        var k = ['Employee', 'PermanentEmployee', 'BoardMember'];
        var src = ['class Employee {', I + 'Employee() { IO.println("Employee"); }', '}', 'class PermanentEmployee extends Employee {', I + 'PermanentEmployee() { IO.println("Permanent"); }', '}', 'class BoardMember extends PermanentEmployee {', I + 'BoardMember() { IO.println("Board"); }', '}', '', '// in main:', 'new BoardMember();'];
        W.q(host, 'Was wird ausgegeben?');
        host.insertAdjacentHTML('beforeend', C.block(src));
        choiceQ(host, x, '', oc('Employee\nPermanent\nBoard'), [oc('Board\nPermanent\nEmployee'), oc('Board'), oc('Board\nEmployee\nPermanent')], next, 'Jeder Konstruktor ruft zuerst implizit super() auf. Darum läuft der Konstruktor der obersten Klasse zuerst.', 2);
      }
      function sup(host, next) {
        var src = ['class ' + A + ' {', I + 'public String toString() { return "' + A + '"; }', '}', 'class ' + B + ' extends ' + A + ' {', I + '@Override', I + 'public String toString() { return "' + B + '(" + super.toString() + ")"; }', '}', '', '// in main:', A + ' v = new ' + B + '();', 'IO.println(v);'];
        W.q(host, 'Was wird ausgegeben?');
        host.insertAdjacentHTML('beforeend', C.block(src));
        choiceQ(host, x, '', c(B + '(' + A + ')'), [c(A), c(B + '(' + B + ')'), c(A + '(' + B + ')')], next, 'IO.println ruft toString() auf. Dynamischer Typ ' + B + ', darin ruft super.toString() die Version von ' + A + '.', 2);
      }
      var steps = level === 1 ? [dyn, ctor] : level === 2 ? [dyn, compile, loop] : [loop, sup, compile, dyn];
      W.steps(board, x, steps);
    }
  });

  /* =============== Cast-Check =============== */
  var KT = { Konto: null, Sparkonto: 'Konto', Festgeld: 'Sparkonto', Girokonto: 'Konto' };
  function isSub(a, b) { while (a) { if (a === b) return true; a = KT[a]; } return false; }
  MA.register({
    id: 'cast', ch: 'erben', tags: ['muss'], name: 'Cast-Check', short: 'Upcast, Downcast, instanceof', par: 55,
    how: 'Klappt die Zuweisung? Oder gibt es einen Compiler- oder Laufzeitfehler?',
    tip: '<b>Hierarchie:</b> Konto ← Sparkonto ← Festgeld, Konto ← Girokonto<br><b>Upcast</b> (aufwärts) implizit und sicher: ' + c('Konto k = new Festgeld();') + '<br><b>Downcast</b> (abwärts) nur mit Cast: ' + c('Festgeld f = (Festgeld) k;') + '<br>Ohne Cast → Compilerfehler.<br>Cast klappt nur, wenn der <b>dynamische Typ</b> gleich der Zielklasse oder eine Subklasse davon ist, sonst ClassCastException.<br><b>instanceof:</b> ' + c('k instanceof Sparkonto') + ' ist true bei Sparkonto und Festgeld.<br>Das Objekt selbst ändert sich beim Cast nicht, nur die Sichtbarkeit.',
    make: function (board, level, x) {
      var H = ['class Konto { }', 'class Sparkonto extends Konto { }', 'class Festgeld extends Sparkonto { }', 'class Girokonto extends Konto { }'];
      var names = Object.keys(KT);
      function castStep(host, next) {
        var d = U.pick(['Sparkonto', 'Festgeld', 'Girokonto']), t = U.pick(names.filter(function (n) { return n !== 'Konto'; })), withCast = level === 1 ? true : Math.random() < 0.7;
        var ok = isSub(d, t), res = !withCast ? 'comp' : ok ? 'ok' : 'cce';
        W.q(host, 'Was passiert?');
        host.insertAdjacentHTML('beforeend', C.block(H.concat(['', 'Konto k = new ' + d + '();', t + ' x = ' + (withCast ? '(' + t + ') ' : '') + 'k;'])));
        W.choice(host, x, [{ html: 'Funktioniert', ok: res === 'ok' }, { html: 'Compilerfehler', ok: res === 'comp' }, { html: 'ClassCastException', ok: res === 'cce' }], { cols: 3, onOk: next, note: !withCast ? 'Downcast vom statischen Typ Konto nach ' + t + ' geht nur mit Cast-Operator.' : ok ? 'Dynamischer Typ ' + d + ' ist ' + (d === t ? 'gleich ' : 'eine Subklasse von ') + t + ': der Cast klappt.' : d + ' ist keine Subklasse von ' + t + ': ClassCastException zur Laufzeit.' });
      }
      function instStep(host, next) {
        var d = U.pick(names), t = U.pick(names);
        var v = isSub(d, t);
        W.q(host, 'Was liefert ' + c('k instanceof ' + t) + '?');
        host.insertAdjacentHTML('beforeend', C.block(H.concat(['', 'Konto k = new ' + d + '();'])));
        W.choice(host, x, [{ html: c('true'), ok: v }, { html: c('false'), ok: !v }], { cols: 2, onOk: next, note: 'instanceof ist true, wenn der dynamische Typ (' + d + ') gleich ' + t + ' oder eine Subklasse davon ist.' });
      }
      function upStep(host, next) {
        var d = U.pick(['Sparkonto', 'Festgeld', 'Girokonto']);
        W.q(host, 'Braucht ' + c('Konto k = new ' + d + '();') + ' einen Cast?');
        W.choice(host, x, U.shuffle([{ html: 'Nein, Upcast ist implizit und sicher', ok: true }, { html: 'Ja, sonst Compilerfehler' }, { html: 'Ja, sonst ClassCastException' }]), { onOk: next, note: 'Aufwärts in der Hierarchie (Upcast) ist immer sicher und braucht keinen Cast-Operator.' });
      }
      var steps = level === 1 ? [upStep, castStep, instStep] : level === 2 ? [castStep, instStep, castStep] : [castStep, castStep, instStep, instStep];
      W.steps(board, x, steps);
    }
  });

  /* =============== Abstrakt oder Interface? =============== */
  var AIS = [
    { html: 'kann Methoden <b>mit Rumpf</b> enthalten (z. B. einzahlen)', bin: 'abs' },
    { html: 'kann Instanzattribute wie ' + c('protected double saldo;') + ' haben', bin: 'abs' },
    { html: 'wird von einer Klasse mit ' + c('extends') + ' geerbt', bin: 'abs' },
    { html: 'eine Klasse kann nur <b>eine</b> davon als Oberklasse haben', bin: 'abs' },
    { html: 'Attribute sind automatisch ' + c('public static final'), bin: 'int' },
    { html: 'Methoden sind automatisch ' + c('public abstract'), bin: 'int' },
    { html: 'wird von einer Klasse mit ' + c('implements') + ' eingebunden', bin: 'int' },
    { html: 'eine Klasse kann <b>mehrere</b> davon einbinden', bin: 'int' },
    { html: 'kann mit ' + c('extends') + ' von mehreren anderen dieser Art erben', bin: 'int' },
    { html: 'von ihr / ihm kann man <b>kein Objekt</b> mit ' + c('new') + ' erzeugen', bin: 'both' },
    { html: 'kann als <b>statischer Typ</b> einer Variablen dienen', bin: 'both' },
    { html: 'eine konkrete Unterklasse muss die abstrakten Methoden implementieren', bin: 'both' }
  ];
  MA.register({
    id: 'abstrakt', ch: 'erben', tags: ['memo'], name: 'Abstrakt oder Interface?', short: 'abstract class vs. interface', par: 60,
    how: 'Sortiere jede Eigenschaft: abstrakte Klasse, Interface oder beide?',
    tip: '<b>Abstrakte Klasse</b> (' + c('abstract class Konto') + '): keine Objekte, darf abstrakte Methoden (ohne Rumpf) und konkrete Methoden haben. Abstrakte Methoden nicht mit final, private oder static. Unterklassen implementieren sie (' + c('extends') + ', nur eine Oberklasse).<br><b>Interface</b> (' + c('interface Flying') + '): nur Methodenschnittstellen (public abstract) und Konstanten (public static final). Klasse: ' + c('implements A, B') + ' (mehrere). Interface erbt mit ' + c('extends A, B') + '.<br><b>Beide:</b> kein new, als statischer Typ nutzbar.',
    make: function (board, level, x) {
      var steps = [function (host, next) {
        W.q(host, 'Wozu passt die Eigenschaft?');
        W.sort(host, x, U.sample(AIS, level === 1 ? 5 : level === 2 ? 7 : 9), [{ id: 'abs', label: 'Abstrakte Klasse' }, { id: 'int', label: 'Interface' }, { id: 'both', label: 'Beide' }], { onOk: next });
      }];
      if (level >= 2) steps.push(function (host, next) {
        var t = U.pick([
          { src: ['public ▢ class Konto {', I + 'protected double saldo;', I + 'public ▢ boolean auszahlen(double betrag);', '}', 'public class Girokonto ▢ Konto {', I + '@Override', I + 'public boolean auszahlen(double betrag) {', I2 + 'saldo -= betrag;', I2 + 'return true;', I + '}', '}'], ans: ['abstract', 'abstract', 'extends'], extra: ['interface', 'implements', 'static', 'final'] },
          { src: ['public ▢ Flying {', I + 'int MAX_HEIGHT = 1000;', I + 'void fly();', '}', 'public interface Bird ▢ Flying, Walking { }', 'public class Duck ▢ Bird, Swimming {', I + '@Override', I + 'public void fly() { IO.println("Fly..."); }', I + '// …', '}'], ans: ['interface', 'extends', 'implements'], extra: ['abstract', 'class', 'super', 'static'] }
        ]);
        W.cloze(host, x, t.src, t.ans, t.extra, { onOk: next, note: 'abstract class … extends (eine Oberklasse). interface … implements (Klasse, mehrere) bzw. extends (Interface erbt von Interfaces).' });
      });
      W.steps(board, x, steps);
    }
  });

  /* =============== Exception-Jäger =============== */
  var EXS = ['ArrayIndexOutOfBoundsException', 'NullPointerException', 'NumberFormatException', 'ArithmeticException', 'ClassCastException', 'IndexOutOfBoundsException'];
  function exCases() {
    var n = U.range(2, 5);
    return [
      { code: ['int[] a = new int[' + n + '];', 'a[' + n + '] = 1;'], ex: 'ArrayIndexOutOfBoundsException', n: 'Gültige Indizes: 0 bis ' + (n - 1) + '.' },
      { code: ['String s = null;', 'IO.println(s.length());'], ex: 'NullPointerException', n: 's zeigt auf kein Objekt, Methodenaufruf darauf scheitert.' },
      { code: ['String input = "' + U.pick(['abc', '3.5', 'zwölf', '12a']) + '";', 'int z = Integer.parseInt(input);'], ex: 'NumberFormatException', n: 'Der Text ist keine gültige Ganzzahl.' },
      { code: ['int a = ' + U.range(1, 9) + ';', 'int b = 0;', 'IO.println(a / b);'], ex: 'ArithmeticException', n: 'Ganzzahldivision durch 0. (Bei double gäbe es Infinity.)' },
      { code: ['Konto k = new Sparkonto();', 'Girokonto g = (Girokonto) k;'], ex: 'ClassCastException', n: 'Der dynamische Typ Sparkonto ist kein Girokonto.' },
      { code: ['ArrayList<String> l = new ArrayList<>();', 'l.add("x");', 'l.get(' + U.range(1, 3) + ');'], ex: 'IndexOutOfBoundsException', n: 'Die Liste hat nur Index 0.' },
      { code: ['int[] werte = null;', 'werte[0] = 5;'], ex: 'NullPointerException', n: 'Kein Array zugewiesen: Zugriff wirft eine NullPointerException.' }
    ];
  }
  function tryCatch(level) {
    var kinds = ['none', 'caught', 'uncaught'];
    var k = level === 1 ? U.pick(kinds.slice(0, 2)) : U.pick(kinds);
    var thrown = k === 'none' ? null : k === 'caught' ? 'ArithmeticException' : 'NullPointerException';
    var body = k === 'none' ? 'int r = 10 / 2;' : k === 'caught' ? 'int r = 10 / 0;' : 'String s = null; s.length();';
    var src = ['try {', I + 'IO.println("A");', I + body, I + 'IO.println("B");', '} catch (ArithmeticException e) {', I + 'IO.println("C");', '} finally {', I + 'IO.println("D");', '}', 'IO.println("E");'];
    var out = k === 'none' ? 'A\nB\nD\nE' : k === 'caught' ? 'A\nC\nD\nE' : 'A\nD\n(Programmabbruch mit NullPointerException)';
    var wr = ['A\nB\nD\nE', 'A\nC\nD\nE', 'A\nD\n(Programmabbruch mit NullPointerException)', 'A\nC\nE', 'A\nB\nC\nD\nE', 'A\nC\nD\n(Programmabbruch mit NullPointerException)'].filter(function (w) { return w !== out; });
    var note = k === 'none' ? 'Keine Exception: try läuft komplett, catch wird übersprungen, finally läuft immer.' : k === 'caught' ? 'Bei 10 / 0 springt Java sofort in den passenden catch-Block (B wird übersprungen), dann finally, dann geht es normal weiter.' : 'Die NullPointerException passt zu keinem catch. finally läuft trotzdem, danach bricht das Programm ab: E erscheint nicht.';
    return { src: src, out: out, wr: U.sample(wr, 3), n: note };
  }
  MA.register({
    id: 'exception', ch: 'erben', tags: ['muss'], name: 'Exception-Jäger', short: 'Welche Exception? try, catch, finally', par: 65,
    how: 'Welche Exception fliegt, und was gibt try-catch-finally aus?',
    tip: '<b>Typische Exceptions:</b><br>ArrayIndexOutOfBoundsException: Index außerhalb 0 … length − 1<br>NullPointerException: Zugriff über null<br>NumberFormatException: ' + c('Integer.parseInt("abc")') + '<br>ArithmeticException: Ganzzahl ÷ 0<br>ClassCastException: falscher Downcast<br>IndexOutOfBoundsException: ArrayList.get mit falschem Index<br><b>Ablauf:</b> Exception im try → Rest des try übersprungen → passender catch → <b>finally immer</b> → weiter. Kein passender catch → finally, dann Abbruch.<br><b>throw</b> new X() löst aus, <b>throws</b> X in der Signatur gibt weiter. Geprüfte Exceptions müssen gefangen oder mit throws deklariert werden, RuntimeException nicht. Eigene: ' + c('class MyException extends Exception'),
    make: function (board, level, x) {
      function which(host, next) {
        var t = U.pick(exCases());
        W.q(host, 'Welche Exception wird geworfen?');
        host.insertAdjacentHTML('beforeend', C.block(t.code));
        var opts = U.sample(EXS.filter(function (e) { return e !== t.ex; }), 3).concat([t.ex]);
        W.choice(host, x, U.shuffle(opts.map(function (e) { return { html: c(e), ok: e === t.ex }; })), { cols: 1, onOk: next, note: t.n });
      }
      function flow(host, next) {
        var t = tryCatch(level);
        W.q(host, 'Was wird ausgegeben?');
        host.insertAdjacentHTML('beforeend', C.block(t.src, { title: 'Main.java' }));
        choiceQ(host, x, '', oc(t.out), t.wr.map(oc), next, t.n, 2);
      }
      function kw(host, next) {
        var q = U.pick([
          { q: C.block(['public static double divide(double a, double b) ▢ DivideByZeroException {', I + 'if (b == 0) {', I2 + '▢ new DivideByZeroException();', I + '}', I + 'return a / b;', '}']) + 'Welche Wörter gehören in die Lücken (der Reihe nach)?', a: c('throws') + ' … ' + c('throw'), w: [c('throw') + ' … ' + c('throws'), c('catch') + ' … ' + c('try'), c('throws') + ' … ' + c('return')], n: 'throws steht in der Signatur und kündigt an. throw löst die Exception im Rumpf aus.' },
          { q: 'Wann wird der <b>finally</b>-Block ausgeführt?', a: 'Immer, egal ob eine Exception auftritt oder nicht', w: ['Nur wenn eine Exception aufgetreten ist', 'Nur wenn keine Exception aufgetreten ist', 'Nur wenn kein catch-Block passt'], n: 'finally läuft immer, z. B. zum Aufräumen.' },
          { q: 'Eine <b>geprüfte</b> Exception wird in einer Methode nicht abgefangen. Was ist nötig?', a: 'Die Methode muss sie mit ' + c('throws') + ' deklarieren', w: ['Nichts, Java fängt sie automatisch', 'Ein ' + c('finally') + '-Block reicht', 'Sie muss in eine RuntimeException umbenannt werden'], n: 'Nicht abgefangene geprüfte Exceptions müssen mit throws deklariert werden. Für RuntimeException gilt das nicht.' },
          { q: 'Wie erstellt man eine eigene Exception-Klasse?', a: c('class MyException extends Exception { … }'), w: [c('class MyException implements Exception { … }'), c('exception MyException { … }'), c('class MyException throws Exception { … }')], n: 'Eigene Exceptions erben von Exception (oder einer Unterklasse).' },
          { q: C.block(['try {', I + '// …', '} catch (Exception e) {', I + 'IO.println("allgemein");', '} catch (NullPointerException e) {', I + 'IO.println("null");', '}']) + 'Was passiert beim Übersetzen?', a: 'Compilerfehler: Der zweite catch ist unerreichbar, weil Exception schon alles fängt', w: ['Alles in Ordnung', 'Bei einer NullPointerException wird „null“ ausgegeben', 'Laufzeitfehler'], n: 'Spezielle catch-Blöcke müssen vor allgemeineren stehen.' }
        ]);
        choiceQ(host, x, q.q, q.a, q.w, next, q.n, 1);
      }
      var steps = level === 1 ? [which, flow] : level === 2 ? [which, flow, kw] : [flow, which, kw, flow];
      W.steps(board, x, steps);
    }
  });

  /* =============== Fehler-Finder =============== */
  var BUGS = [
    { code: ['void main() {', I + 'int x = 5', I + 'IO.println(x);', '}'], line: 1, kind: 'syn', n: 'Das Semikolon fehlt: Syntaxfehler, der Compiler meldet die Stelle.' },
    { code: ['void main() {', I + 'final int MAX = 10;', I + 'MAX = 20;', I + 'IO.println(MAX);', '}'], line: 2, kind: 'syn', n: 'Einer final-Konstante darf kein zweites Mal ein Wert zugewiesen werden: Compilerfehler.' },
    { code: ['void main() {', I + 'byte b1 = 8;', I + 'byte b2 = 7;', I + 'byte b3 = b1 + b2;', '}'], line: 3, kind: 'syn', n: 'b1 + b2 ist int. Ohne Cast passt das nicht in byte: Compilerfehler.' },
    { code: ['void main() {', I + 'String text = 42;', I + 'IO.println(text);', '}'], line: 1, kind: 'syn', n: 'Ein int lässt sich nicht einem String zuweisen: Compilerfehler.' },
    { code: ['void main() {', I + 'int[] a = {1, 2, 3};', I + 'int sum = 0;', I + 'for (int i = 0; i <= a.length; i++) {', I2 + 'sum += a[i];', I + '}', '}'], line: 3, kind: 'run', n: 'i <= a.length greift zuletzt auf a[3] zu: ArrayIndexOutOfBoundsException. Richtig: i < a.length.' },
    { code: ['void main() {', I + 'String eingabe = "zwölf";', I + 'int zahl = Integer.parseInt(eingabe);', I + 'IO.println(zahl);', '}'], line: 2, kind: 'run', n: 'Kompiliert, aber zur Laufzeit NumberFormatException.' },
    { code: ['void main() {', I + 'int summe = 10;', I + 'int anzahl = 0;', I + 'int schnitt = summe / anzahl;', '}'], line: 3, kind: 'run', n: 'Division durch 0 bei int: ArithmeticException zur Laufzeit.' },
    { code: ['void main() {', I + 'int summe = 7;', I + 'int anzahl = 2;', I + 'double schnitt = summe / anzahl;', I + 'IO.println(schnitt);   // erwartet 3.5', '}'], line: 3, kind: 'log', n: 'int / int ist Ganzzahldivision: 3.0 statt 3.5. Kein Absturz, aber falsches Ergebnis: Logikfehler. Lösung: (double) summe / anzahl.' },
    { code: ['void main() {', I + 'String name = IO.readln();', I + 'if (name == "Alex") {', I2 + 'IO.println("Hallo Alex");', I + '}', '}'], line: 2, kind: 'log', n: 'Strings mit == vergleichen prüft die Referenz. Richtig: name.equals("Alex"). Kompiliert, liefert aber falsche Ergebnisse.' },
    { code: ['void main() {', I + 'int age = 20;', I + 'int preis;', I + 'if (age > 18) {', I2 + 'preis = 8;', I + '} else {', I2 + 'preis = 5;', I + '}', '}'], line: 3, kind: 'log', n: 'Ab 18 Jahren kostet es 8 Euro: Die Grenze muss age >= 18 sein. Bei genau 18 wäre das Ergebnis falsch.' },
    { code: ['abstract class Konto { }', '', 'void main() {', I + 'Konto k = new Konto();', '}'], line: 3, kind: 'syn', n: 'Von einer abstrakten Klasse kann man kein Objekt erzeugen: Compilerfehler.' },
    { code: ['void main() {', I + 'int month = 2;', I + 'int days = 31;', I + 'switch (month) {', I2 + 'case 2:', I2 + I + 'days = 28;', I2 + 'case 4:', I2 + I + 'days = 30;', I + '}', I + 'IO.println(days);   // erwartet 28', '}'], line: 5, kind: 'log', n: 'Nach days = 28 fehlt break: Fall-through setzt days auf 30.' }
  ];
  var KINDS = { syn: 'Syntax-/Compilerfehler', run: 'Laufzeitfehler (Exception)', log: 'Logikfehler (falsches Ergebnis)' };
  MA.register({
    id: 'fehler', ch: 'erben', tags: ['muss'], name: 'Fehler-Finder', short: 'Fehlerzeile finden und einordnen', par: 70,
    how: 'Tippe die fehlerhafte Zeile an und ordne den Fehler ein.',
    tip: '<b>Syntax-/Compilerfehler:</b> Programm wird nicht übersetzt (fehlendes ;, falscher Typ, final neu zugewiesen, new auf abstrakte Klasse).<br><b>Laufzeitfehler:</b> übersetzt, bricht beim Ausführen mit einer Exception ab (Index außerhalb, null, parseInt mit Text, int ÷ 0).<br><b>Logikfehler:</b> läuft ohne Absturz, liefert aber ein falsches Ergebnis (Ganzzahldivision, == bei Strings, > statt >=, fehlendes break).<br>Werkzeug: Debugger (schrittweise, Variablenwerte beobachten).',
    make: function (board, level, x) {
      var pool = level === 1 ? BUGS.filter(function (b) { return b.code.length <= 6; }) : BUGS;
      var bs = U.sample(pool, level === 1 ? 2 : level === 2 ? 2 : 3);
      var steps = [];
      bs.forEach(function (b) {
        steps.push(function (host, next) { W.q(host, 'In welcher Zeile steckt der Fehler?'); W.lines(host, x, b.code, b.line, { onOk: next, note: b.n, title: 'Main.java' }); });
        steps.push(function (host, next) {
          W.q(host, 'Welche Art von Fehler ist das?');
          host.insertAdjacentHTML('beforeend', C.block(b.code, { hl: [b.line] }));
          W.choice(host, x, Object.keys(KINDS).map(function (k) { return { html: KINDS[k], ok: k === b.kind }; }), { onOk: next, note: b.n });
        });
      });
      W.steps(board, x, steps);
    }
  });
})();
