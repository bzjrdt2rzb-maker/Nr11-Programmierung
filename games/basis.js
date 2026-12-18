/* Kapitel 1 – Einführung: Entwicklungsprozess, Datentypen, Bezeichner, Eingabe und Parsing. */
(function () {
  'use strict';
  var MA = window.MA, U = MA.U, W = MA.W, C = MA.C, J = MA.J;
  var c = C.i;

  /* =============== Vom Quelltext zur Ausgabe =============== */
  var DEV = [
    '<b>Quelltext schreiben</b> und als ' + c('Hello.java') + ' speichern',
    '<b>Übersetzen</b> mit dem Compiler: ' + c('javac Hello.java'),
    '<b>Bytecode</b> liegt in ' + c('Hello.class'),
    '<b>Ausführen</b>: ' + c('java Hello') + ' startet die JVM',
    '<b>Ausgabe prüfen</b> in der Konsole: Stimmt das Ergebnis?'
  ];
  var ROLE = [
    { q: 'Welches Werkzeug übersetzt ' + c('Hello.java') + ' in Bytecode?', a: 'Der Compiler ' + c('javac') + ' (aus dem JDK)', w: ['Die JVM', 'Die IDE IntelliJ', 'Der Interpreter ' + c('java')], n: 'javac (Compiler, Teil des JDK) erzeugt Hello.class mit Bytecode.' },
    { q: 'Was führt den Bytecode beim Start aus?', a: 'Die JVM (Java Virtual Machine)', w: ['Der Compiler javac', 'Das Betriebssystem direkt', 'Die IDE'], n: 'Die JVM ist der Teil der Laufzeitumgebung, der Bytecode ausführt.' },
    { q: 'Was braucht man zum <b>Entwickeln</b> (Übersetzen und Ausführen)?', a: 'Das JDK', w: ['Nur die JRE', 'Nur die JVM', 'Nur einen Texteditor'], n: 'JDK = Compiler + Laufzeitumgebung + Bibliotheken.' },
    { q: 'Was reicht auf dem Endgerät, um ein fertiges Java-Programm nur <b>auszuführen</b>?', a: 'Die JRE (Laufzeitumgebung)', w: ['Das JDK mit Compiler', 'IntelliJ IDEA', 'Der Quelltext .java'], n: 'Die JRE führt fertige Programme aus, sie enthält die JVM.' },
    { q: 'Welche Dateiendung hat der übersetzte Bytecode?', a: c('.class'), w: [c('.java'), c('.exe'), c('.jar')], n: 'Hello.java → javac → Hello.class.' },
    { q: 'Was bedeutet „erfolgreich übersetzt“?', a: 'Die Sprachregeln sind eingehalten, das Ergebnis kann trotzdem falsch sein', w: ['Das Programm löst die Aufgabe garantiert richtig', 'Das Programm läuft nur unter Windows', 'Es gibt keine Laufzeitfehler mehr'], n: 'Der Compiler findet Syntaxfehler, aber keine Logikfehler.' },
    { q: 'Was zeigt eine IDE mit „statischer Analyse“?', a: 'Mögliche Fehler schon beim Bearbeiten', w: ['Variablenwerte beim schrittweisen Ausführen', 'Die Git-History', 'Die Laufzeit in O-Notation'], n: 'Debugger = schrittweise ausführen. Statische Analyse = Fehler beim Tippen anzeigen.' },
    { q: 'Mit welchem Befehl startet man das Programm auf der Kommandozeile?', a: c('java Hello'), w: [c('javac Hello'), c('java Hello.java.class'), c('run Hello.class')], n: 'Übersetzen: javac Hello.java. Starten: java Hello.' }
  ];
  MA.register({
    id: 'entwicklung', ch: 'basis', tags: ['memo'], name: 'Vom Code zur Konsole', short: 'JDK, javac, Bytecode, JVM', par: 45,
    how: function (l) { return l === 1 ? 'Bring die Schritte des Entwicklungsprozesses in die richtige Reihenfolge.' : 'Erst die Reihenfolge, dann Fragen zu den Werkzeugen.'; },
    tip: '<b>Entwicklungsprozess:</b><br>1. Quelltext schreiben (Hello.java)<br>2. ' + c('javac Hello.java') + ' → Compiler prüft Regeln, erzeugt Bytecode<br>3. Hello.class enthält Bytecode<br>4. ' + c('java Hello') + ' → JVM führt aus<br>5. Ausgabe prüfen<br><br><b>JDK</b> = Compiler + Laufzeitumgebung + Bibliotheken (zum Entwickeln)<br><b>JRE</b> = Laufzeitumgebung zum Ausführen<br><b>JVM</b> = führt Bytecode aus, gibt es für jedes Betriebssystem<br><b>IDE</b> = IntelliJ IDEA: Editor, Run/Debug, Code-Vervollständigung, statische Analyse, Debugger, Refactoring, Git-Integration',
    make: function (board, level, x) {
      var steps = [function (host, next) { W.q(host, 'Sortiere: Was passiert vom Schreiben bis zur Ausgabe?'); W.order(host, x, DEV, { onOk: next, note: 'Schreiben → javac (übersetzen) → .class (Bytecode) → java (JVM führt aus) → Ausgabe prüfen.', trap: level === 3 ? ['<b>Linken</b> mit ' + c('gcc -o hello')] : null }); }];
      U.sample(ROLE, level === 1 ? 0 : level === 2 ? 2 : 3).forEach(function (r) {
        steps.push(function (host, next) {
          W.q(host, r.q);
          W.choice(host, x, U.shuffle([{ html: r.a, ok: true }].concat(r.w.map(function (w) { return { html: w }; }))), { onOk: next, note: r.n });
        });
      });
      W.steps(board, x, steps);
    }
  });

  /* =============== Datentyp-Regal =============== */
  function literals(level) {
    var n = U.range(2, 99), d = U.range(1, 9) + '.' + U.pick(['5', '25', '75', '2']);
    var L = [
      { html: c(String(n)), bin: 'int', note: 'Ganzzahl-Literale sind int.' },
      { html: c(d), bin: 'double', note: 'Kommazahl-Literale ohne Endung sind double.' },
      { html: c("'" + U.pick(['A', 'x', '7', '?']) + "'"), bin: 'char', note: 'Einfache Anführungszeichen: ein Zeichen (char).' },
      { html: c(U.pick(['true', 'false'])), bin: 'boolean', note: 'true und false sind boolean.' },
      { html: c('"' + U.pick(['Hallo', 'A', '42', 'true']) + '"'), bin: 'String', note: 'Doppelte Anführungszeichen: String, auch bei "42" oder "true".' },
      { html: c(d + 'f'), bin: 'float', note: 'Endung f: float.' },
      { html: c('3000000000L'), bin: 'long', note: 'Endung L: long (zu groß für int).' },
      { html: c(d + 'd'), bin: 'double', note: 'Endung d: double, z. B. 1.92d.' }
    ];
    return level === 1 ? U.sample(L.filter(function (l) { return ['int', 'double', 'char', 'boolean', 'String'].indexOf(l.bin) >= 0; }), 5) : U.sample(L, level === 2 ? 6 : 8);
  }
  var SIZES = [['byte', '8 Bit', '−128 bis 127'], ['short', '16 Bit', '−32.768 bis 32.767'], ['int', '32 Bit', '−2.147.483.648 bis 2.147.483.647'], ['long', '64 Bit', '≈ ±9,2 · 10¹⁸']];
  MA.register({
    id: 'datentypen', ch: 'basis', tags: ['memo'], name: 'Datentyp-Regal', short: 'Literale, 8 primitive Typen, Größen', par: 55,
    how: 'Lege jeden Wert in das Fach mit seinem Datentyp.',
    tip: '<b>8 primitive Datentypen:</b><br>Ganzzahl: byte (8 Bit), short (16), int (32), long (64)<br>Kommazahl: float, double<br>Zeichen: char · Wahrheitswert: boolean<br><b>Referenzdatentypen:</b> Klassen, Interfaces, Arrays, z. B. String, ArrayList<br><b>Literale:</b> 42 → int, 3.5 → double, 3.5f → float, 3000000000L → long, \'A\' → char, "A" → String<br><b>Implizit:</b> byte → short → int → long → float → double, char → int<br>byte: −128 bis 127',
    make: function (board, level, x) {
      var bins = level === 1 ? ['int', 'double', 'char', 'boolean', 'String'] : ['int', 'long', 'float', 'double', 'char', 'boolean', 'String'];
      var steps = [function (host, next) {
        W.q(host, 'Welcher Datentyp passt zum Literal?');
        var its = literals(level).filter(function (l) { return bins.indexOf(l.bin) >= 0; });
        W.sort(host, x, its, bins.map(function (b) { return { id: b, label: c(b) }; }), { onOk: next });
      }];
      if (level >= 2) steps.push(function (host, next) {
        var s = U.pick(SIZES);
        var ask = U.pick(['size', 'range']);
        W.q(host, ask === 'size' ? 'Wie viele Bit belegt ' + c(s[0]) + '?' : 'Welcher Wertebereich gehört zu ' + c(s[0]) + '?');
        var opts = SIZES.map(function (t) { return { html: ask === 'size' ? t[1] : t[2], ok: t[0] === s[0] }; });
        W.choice(host, x, U.shuffle(opts), { onOk: next, note: 'byte 8 Bit (−128 bis 127), short 16, int 32, long 64 Bit.' });
      });
      if (level === 3) steps.push(function (host, next) {
        var q = U.pick([
          { q: 'Welche Umwandlung passiert <b>implizit</b> (ohne Cast)?', a: c('int') + ' → ' + c('double'), w: [c('double') + ' → ' + c('int'), c('long') + ' → ' + c('int'), c('int') + ' → ' + c('byte')], n: 'Implizit nur vom kleineren zum größeren Typ: byte → short → int → long → float → double.' },
          { q: 'Welcher Typ ist <b>kein</b> primitiver Datentyp?', a: c('String'), w: [c('char'), c('boolean'), c('short')], n: 'String ist eine Klasse, also ein Referenzdatentyp.' },
          { q: 'Was speichert eine Referenzvariable?', a: 'Eine Adresse, die auf ein Objekt zeigt', w: ['Den Wert direkt, wie int', 'Immer eine Kopie des Objekts', 'Nur Zahlen'], n: 'Objektreferenz = Adresse im Speicher.' },
          { q: 'Wie viele primitive Datentypen hat Java?', a: '8', w: ['4', '6', '10'], n: 'byte, short, int, long, float, double, char, boolean.' }
        ]);
        W.q(host, q.q);
        W.choice(host, x, U.shuffle([{ html: q.a, ok: true }].concat(q.w.map(function (w) { return { html: w }; }))), { onOk: next, note: q.n });
      });
      W.steps(board, x, steps);
    }
  });

  /* =============== Bezeichner-TÜV =============== */
  var VALID = ['age', '_count', '$preis', 'maxValue', 'wert2', 'MAX_VALUE', 'zahl_1', 'Student', 'x', '$', 'isAdult'];
  var INVALID = [['1wert', 'beginnt mit einer Ziffer'], ['mein-wert', 'Bindestrich ist nicht erlaubt'], ['int', 'Schlüsselwort'], ['class', 'Schlüsselwort'], ['mein wert', 'Leerzeichen'], ['2te', 'beginnt mit einer Ziffer'], ['preis€', '€ ist kein erlaubtes Zeichen'], ['new', 'Schlüsselwort'], ['a+b', '+ ist ein Operator'], ['static', 'Schlüsselwort']];
  var CONV = [
    { q: 'Wie schreibt man eine <b>Konstante</b> laut Konvention?', a: 'MAX_SPEED', w: ['maxSpeed', 'MaxSpeed', 'max_speed'] },
    { q: 'Wie schreibt man einen <b>Klassennamen</b>?', a: 'BankKonto', w: ['bankKonto', 'BANK_KONTO', 'bank_konto'] },
    { q: 'Wie schreibt man eine <b>Methode</b>?', a: 'berechneSumme', w: ['BerechneSumme', 'BERECHNE_SUMME', 'berechne-summe'] },
    { q: 'Wie schreibt man eine <b>Variable</b>?', a: 'anzahlTage', w: ['AnzahlTage', 'ANZAHL_TAGE', 'anzahl tage'] }
  ];
  MA.register({
    id: 'namen', ch: 'basis', tags: ['memo'], name: 'Bezeichner-TÜV', short: 'Gültige Namen und Konventionen', par: 50,
    how: 'Markiere alle Namen, die Java als Variablennamen akzeptiert, dann prüfen.',
    tip: '<b>Regeln für Bezeichner:</b><br>1. Zeichen: Buchstabe, _ oder $<br>danach: Buchstaben, Ziffern, _, $<br>Groß-/Kleinschreibung zählt<br>Keine Schlüsselwörter (int, class, new, static …), keine Leerzeichen, keine Bindestriche<br><b>Konventionen:</b> Klassen PascalCase, Methoden/Variablen camelCase, Konstanten CAPS_SNAKE_CASE (MAX_VALUE)<br>Namen sollen aussagekräftig sein.',
    make: function (board, level, x) {
      var nv = level === 1 ? 3 : 4, ni = level === 1 ? 3 : 4;
      var inv = U.sample(INVALID, ni);
      var steps = [function (host, next) {
        W.q(host, 'Welche Namen sind <b>gültige</b> Bezeichner?');
        var opts = U.sample(VALID, nv).map(function (v) { return { html: c(v), ok: true }; }).concat(inv.map(function (v) { return { html: c(v[0]), ok: false }; }));
        W.toggles(host, x, U.shuffle(opts), { onOk: next, cols: 2, note: 'Ungültig: ' + inv.map(function (v) { return v[0] + ' (' + v[1] + ')'; }).join(', ') + '.' });
      }];
      if (level >= 2) steps.push(function (host, next) {
        var q = U.pick(CONV);
        W.q(host, q.q);
        W.choice(host, x, U.shuffle([{ html: c(q.a), ok: true }].concat(q.w.map(function (w) { return { html: c(w) }; }))), { onOk: next, cols: 2, note: 'Klassen PascalCase, Methoden und Variablen camelCase, Konstanten CAPS_SNAKE_CASE.' });
      });
      W.steps(board, x, steps);
    }
  });

  /* =============== Eingabe & Parsing =============== */
  function parseTasks() {
    var n = U.range(10, 99);
    return [
      { q: 'Welcher Aufruf macht aus dem Text ' + c('"' + n + '"') + ' einen ' + c('int') + '?', a: c('Integer.parseInt("' + n + '")'), w: [c('(int) "' + n + '"'), c('Int.parse("' + n + '")'), c('"' + n + '".toInt()')], n: 'Integer.parseInt wandelt Zahlentext in int. Ein Cast funktioniert bei Strings nicht.' },
      { q: 'Welche Methode liefert einen ' + c('double') + ' aus ' + c('"3.5"') + '?', a: c('Double.parseDouble("3.5")'), w: [c('Double.parse("3.5")'), c('(double) "3.5"'), c('Integer.parseInt("3.5")')], n: 'Double.parseDouble. Dezimalzahlen mit Punkt eingeben.' },
      { q: 'Was passiert bei ' + c('Integer.parseInt("' + n + '.5")') + '?', a: 'NumberFormatException, das Programm bricht ohne Fehlerbehandlung ab', w: ['Ergebnis ' + n, 'Ergebnis ' + (n + 1), 'Compilerfehler'], n: 'Ungültiger Zahlentext → NumberFormatException zur Laufzeit.' },
      { q: 'Was liefert ' + c('Boolean.parseBoolean("ja")') + '?', a: c('false'), w: [c('true'), 'NumberFormatException', 'Compilerfehler'], n: 'Nur "true" (Groß-/Kleinschreibung egal) wird true. Es wird nicht geprüft, ob die Eingabe gültig ist.' },
      { q: 'Was liefert ' + c('Boolean.parseBoolean("TRUE")') + '?', a: c('true'), w: [c('false'), 'Exception', c('"TRUE"')], n: 'Groß-/Kleinschreibung ist egal.' },
      { q: 'Wie bekommt man das erste Zeichen eines Strings als ' + c('char') + '?', a: c('name.charAt(0)'), w: [c('Character.parseChar(name)'), c('(char) name'), c('name[0]')], n: 'Es gibt kein parseChar. charAt(0) liefert z. B. \'A\' aus "Alex".' },
      { q: 'Welcher Typ ist das Ergebnis von ' + c('IO.readln()') + '?', a: c('String'), w: [c('int'), c('char'), c('Object')], n: 'IO.readln liest immer eine ganze Zeile als String.' },
      { q: 'Welche Methode passt für ' + c('long') + '?', a: c('Long.parseLong("3000000000")'), w: [c('Integer.parseInt("3000000000")'), c('Long.parse("3000000000")'), c('(long) "3000000000"')], n: '3000000000 ist zu groß für int: Integer.parseInt würde eine NumberFormatException werfen.' }
    ];
  }
  MA.register({
    id: 'parsing', ch: 'basis', tags: ['memo'], name: 'Parse-Werkstatt', short: 'IO.readln, parseInt & Co.', par: 45,
    how: 'Wähle den richtigen Aufruf oder das richtige Ergebnis.',
    tip: '<b>Eingabe:</b> ' + c('String s = IO.readln();') + ' liest eine Zeile (ohne Zeilenumbruch). ' + c('IO.readln("Name: ")') + ' zeigt vorher eine Aufforderung.<br><b>Parsing:</b> Integer.parseInt, Double.parseDouble, Long.parseLong, Float.parseFloat, Short.parseShort, Byte.parseByte, Boolean.parseBoolean<br>Ungültiger Zahlentext → NumberFormatException<br>parseBoolean: nur "true" → true, sonst false<br>char: ' + c('"Alex".charAt(0)') + ' → \'A\'<br>Cast ' + c('(int) input') + ' geht bei String nicht.',
    make: function (board, level, x) {
      var t = U.sample(parseTasks(), level === 1 ? 2 : level === 2 ? 3 : 4);
      var steps = t.map(function (q) { return function (host, next) { W.q(host, q.q); W.choice(host, x, U.shuffle([{ html: q.a, ok: true }].concat(q.w.map(function (w) { return { html: w }; }))), { onOk: next, note: q.n }); }; });
      if (level === 3) steps.push(function (host, next) {
        var a = U.range(15, 60), b = U.range(2, 9);
        var code = ['void main() {', '    String input = IO.readln(); // Eingabe: ' + a, '    int age = Integer.parseInt(input);', '    IO.println(age + ' + b + ');', '    IO.println(input + ' + b + ');', '}'];
        W.q(host, 'Was gibt das Programm in Zeile 5 aus?' + C.block(code));
        W.choice(host, x, U.shuffle([{ html: c(String(a) + b), ok: true }, { html: c(String(a + b)) }, { html: 'Compilerfehler' }, { html: c(a + ' ' + b) }]), { onOk: next, note: 'input ist ein String: "' + a + '" + ' + b + ' verkettet zu "' + a + b + '". Mit der int-Variablen age wird gerechnet.' });
      });
      W.steps(board, x, steps);
    }
  });
})();
