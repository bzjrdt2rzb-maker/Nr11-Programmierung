/* Kapitel 5 – Objektorientierung: Klassen, Objekte, Konstruktoren, static, Zugriffsrechte, UML */
(function () {
  'use strict';
  var MA = window.MA, U = MA.U, W = MA.W, C = MA.C, $$ = U.$$;
  var c = C.i;
  var I = '    ', I2 = I + I;

  function choiceQ(host, x, q, right, wrongs, next, note, cols) {
    if (q) W.q(host, q);
    W.choice(host, x, U.shuffle([{ html: right, ok: true }].concat(wrongs.map(function (w) { return { html: w }; }))), { onOk: next, note: note, cols: cols || 1 });
  }

  /* =============== Klassen-Baukasten =============== */
  function clozes() {
    var cls = U.pick([['Student', 'name', 'String', 'matrikel'], ['Book', 'title', 'String', 'pages'], ['Konto', 'inhaber', 'String', 'nummer']]);
    var K = cls[0], A = cls[1], T = cls[2], B = cls[3];
    var getter = 'get' + A.charAt(0).toUpperCase() + A.slice(1);
    return [
      { src: ['public ▢ ' + K + ' {', I + '▢ ' + T + ' ' + A + ';', I + 'private int ' + B + ';', '', I + 'public ▢(' + T + ' ' + A + ', int ' + B + ') {', I2 + '▢.' + A + ' = ' + A + ';', I2 + 'this.' + B + ' = ' + B + ';', I + '}', '', I + 'public ' + T + ' ' + getter + '() {', I2 + '▢ ' + A + ';', I + '}', '}'],
        ans: ['class', 'private', K, 'this', 'return'], extra: ['void', 'static', 'new', 'extends'], n: 'Klasse: public class Name. Attribute private. Konstruktor: Name wie die Klasse, kein Rückgabetyp. this.attribut = parameter. Getter: return attribut.' },
      { src: ['void main() {', I + K + ' o1 = ▢ ' + K + '("Sam", 4711);', I + K + ' o2 = o1;', I + 'IO.println(o1 ▢ o2);   // dieselbe Referenz?', I + 'IO.println(o1.▢());', '}'],
        ans: ['new', '==', getter], extra: ['equals', 'this', 'class', 'length'], n: 'Objekte erzeugt new mit Konstruktoraufruf. == vergleicht Referenzen. Methoden über den Punktoperator aufrufen.' },
      { src: ['public class Person {', I + 'private ▢ int count = 0;', I + 'private String name;', '', I + 'public Person(String name) {', I2 + 'this.name = name;', I2 + '▢++;', I + '}', '', I + 'public ▢ int getCount() {', I2 + 'return count;', I + '}', '}'],
        ans: ['static', 'count', 'static'], extra: ['final', 'this', 'void', 'name'], n: 'Ein Zähler für alle Objekte ist static (Klassenattribut). Eine statische Methode darf auf statische Attribute zugreifen.' },
      { src: ['public class Main {', I + 'public ▢ void main(▢[] args) {', I2 + 'IO.println("Hello World!");', I + '}', '}'],
        ans: ['static', 'String'], extra: ['final', 'int', 'class', 'void'], n: 'Vollständige Signatur: public static void main(String[] args).' },
      { src: ['public class ' + K + ' {', I + 'private String ' + A + ';', '', I + 'public ' + K + '(String ' + A + ') {', I2 + 'this.' + A + ' = ' + A + ';', I + '}', '', I + 'public ' + K + '(String ' + A + ', String extra) {', I2 + '▢(' + A + ');   // anderer Konstruktor', I + '}', '', I + 'public ▢ clone() {', I2 + 'return new ' + K + '(this.' + A + ');', I + '}', '}'],
        ans: ['this', K], extra: ['super', 'void', 'new', 'Object'], n: 'this(...) ruft einen anderen Konstruktor derselben Klasse auf. clone gibt hier ein neues Objekt der eigenen Klasse zurück.' }
    ];
  }
  MA.register({
    id: 'klassenbau', ch: 'oop', tags: ['memo'], name: 'Klassen-Baukasten', short: 'Lückencode: class, this, new, static …', par: 70,
    how: 'Tippe eine Lücke an und wähle unten das passende Schlüsselwort. Dann prüfen.',
    tip: '<b>Klasse:</b> ' + c('public class Name { Attribute; Konstruktoren; Methoden }') + '<br>Nur eine public Klasse pro Datei (Dateiname = Klassenname).<br><b>Konstruktor:</b> Name = Klassenname, <b>kein</b> Rückgabetyp, Aufruf mit ' + c('new Name(...)') + '. Ohne eigenen Konstruktor gibt es den Standard-Konstruktor.<br><b>this</b>: aktuelles Objekt, ' + c('this.name = name;') + ' bei Überschattung. ' + c('this(...)') + ' = anderer Konstruktor, als erste Anweisung.<br><b>Zugriff:</b> ' + c('objekt.attribut') + ', ' + c('objekt.methode()') + '<br><b>main:</b> ' + c('public static void main(String[] args)'),
    make: function (board, level, x) {
      var all = clozes();
      var pick = level === 1 ? [all[1], all[3]] : level === 2 ? U.sample([all[0], all[2], all[1]], 2) : [all[0], U.pick([all[2], all[4]])];
      W.steps(board, x, pick.map(function (t) {
        return function (host, next) { W.cloze(host, x, t.src, t.ans, t.extra, { onOk: next, note: t.n }); };
      }));
    }
  });

  /* =============== UML-Leser =============== */
  var REL = {
    vererbung: { name: 'Vererbung (Generalisierung)', svg: '<path d="M20 40h150"/><path class="hollow" d="M170 28 194 40 170 52Z"/>', ex: ['Ein Hund ist ein Tier.', 'Ein Girokonto ist ein Konto.', 'TemporaryEmployee erweitert Employee.'] },
    assoziation: { name: 'Assoziation', svg: '<path d="M20 40h174"/><text x="28" y="30">0..*</text><text x="160" y="30">1</text>', ex: ['Eine Person hat eine Adresse.', 'Ein Kunde kennt seinen Berater.', 'Studierende besuchen Kurse.'] },
    aggregation: { name: 'Aggregation', svg: '<path d="M44 40h150"/><path class="hollow" d="M20 40 32 32 44 40 32 48Z"/>', ex: ['Eine Universität besteht aus Fakultäten, die auch allein existieren können.', 'Ein Team hat Spieler, die das Team wechseln können.', 'Eine Playlist enthält Songs, die auch ohne Playlist existieren.'] },
    komposition: { name: 'Komposition', svg: '<path d="M44 40h150"/><path class="filled" d="M20 40 32 32 44 40 32 48Z"/>', ex: ['Ein Auto besteht aus vier Rädern, die ohne das Auto nicht existieren.', 'Ein Haus besteht aus Räumen, die ohne das Haus nicht existieren.', 'Eine Rechnung besteht aus Rechnungspositionen.'] },
    abhaengigkeit: { name: 'Abhängigkeit', svg: '<path d="M20 40h168" stroke-dasharray="7 6"/><path d="M178 30 194 40 178 50"/>', ex: ['Customer ruft Methoden von EmailService auf.', 'Eine Klasse nutzt eine Hilfsklasse nur in einer Methode.', 'Eine Änderung an Klasse B kann Klasse A beeinflussen.'] }
  };
  var CARD = [['0..1', 'Ein Student hat keinen oder genau einen Mentor.'], ['1..1', 'Ein Land hat genau einen Präsidenten.'], ['1..*', 'Ein Kurs hat mindestens einen Studenten.'], ['0..*', 'Eine Person kann keine oder mehrere Telefonnummern haben.'], ['4..4', 'Ein Auto hat genau vier Räder.'], ['5..8', 'Ein Team hat mindestens 5 und höchstens 8 Spieler.']];
  function umlBox(name, attrs, meths, abstract) {
    return '<div class="umlbox' + (abstract ? ' abs' : '') + '"><div class="uml-n">' + (abstract ? '<small>«abstract»</small>' : '') + U.esc(name) + '</div><div class="uml-s">' + attrs.map(function (a) { return '<span>' + U.esc(a) + '</span>'; }).join('') + '</div><div class="uml-s">' + meths.map(function (m) { return '<span>' + U.esc(m) + '</span>'; }).join('') + '</div></div>';
  }
  MA.register({
    id: 'uml', ch: 'oop', tags: ['memo', 'muss'], name: 'UML-Leser', short: 'Klassendiagramm, Beziehungen, Kardinalität', par: 60,
    how: 'Lies das Klassendiagramm: Sichtbarkeit, Beziehungstyp und Kardinalität.',
    tip: '<b>Klasse in UML:</b> Name / Attribute / Methoden. ' + c('- name: String') + ', ' + c('+ getName(): String') + '<br><b>Sichtbarkeit:</b> + public, - private, # protected<br><b>Beziehungen:</b><br>Assoziation: einfache Linie<br>Vererbung: Pfeil mit leerem Dreieck zur Oberklasse<br>Aggregation: leere Raute am Ganzen (Teile können allein existieren)<br>Komposition: gefüllte Raute (Teile existieren nicht ohne das Ganze)<br>Abhängigkeit: gestrichelter Pfeil<br><b>Kardinalität:</b> 0..1, 1..1, 1..*, 0..*, n..m<br>Abstrakte Klassen und Methoden: kursiv',
    make: function (board, level, x) {
      function vis(host, next) {
        var mem = U.pick([['- name: String', 'private String name;'], ['+ getName(): String', 'public String getName()'], ['# saldo: double', 'protected double saldo;'], ['+ eat(): void', 'public void eat()'], ['- age: int', 'private int age;'], ['# calculate(): int', 'protected int calculate()']]);
        var wrongs = [mem[1].replace(/^(private|public|protected)/, function (m) { return m === 'private' ? 'public' : m === 'public' ? 'private' : 'public'; }), mem[1].replace(/^(private|public|protected)/, function (m) { return m === 'protected' ? 'private' : 'protected'; }), mem[1].replace(/^(\w+) /, '$1 static ')];
        W.q(host, 'Welche Java-Zeile entspricht dem UML-Eintrag?' + umlBox('Animal', mem[0].indexOf('(') < 0 ? [mem[0]] : ['…'], mem[0].indexOf('(') >= 0 ? [mem[0]] : ['…']));
        var seen = {}; var opts = [{ html: c(mem[1]), ok: true }]; seen[mem[1]] = 1;
        wrongs.forEach(function (w) { if (!seen[w]) { seen[w] = 1; opts.push({ html: c(w) }); } });
        W.choice(host, x, U.shuffle(opts), { onOk: next, note: '+ public, - private, # protected. In UML steht der Typ hinter dem Namen: name: String.' });
      }
      function rel(host, next) {
        var k = U.pick(Object.keys(REL)), r = REL[k];
        var bySvg = level >= 2 && Math.random() < 0.5;
        if (bySvg) W.q(host, 'Welche Beziehung zeigt diese Linie?<svg class="umlrel" viewBox="0 0 214 64" role="img" aria-label="UML-Beziehung">' + r.svg + '</svg>');
        else W.q(host, 'Welche Beziehung passt?<div class="qbox">' + U.pick(r.ex) + '</div>');
        W.choice(host, x, U.shuffle(Object.keys(REL).map(function (q) { return { html: REL[q].name, ok: q === k }; })).slice(0).filter(function (o, i, arr) { return true; }), { cols: 2, onOk: next, note: 'Vererbung: „ist ein“, leeres Dreieck. Aggregation: Teile unabhängig, leere Raute. Komposition: Teile existenzabhängig, gefüllte Raute. Assoziation: Linie. Abhängigkeit: gestrichelter Pfeil.' });
      }
      function card(host, next) {
        var k = U.pick(CARD);
        W.q(host, 'Welche Kardinalität passt?<div class="qbox">' + k[1] + '</div>');
        var opts = U.sample(CARD.filter(function (q) { return q[0] !== k[0]; }), 3).concat([k]);
        W.choice(host, x, U.shuffle(opts.map(function (q) { return { html: '<b class="ocl">' + q[0] + '</b>', ok: q[0] === k[0] }; })), { cols: 2, onOk: next, note: '0..1 keins oder eins, 1..1 genau eins, 1..* mindestens eins, 0..* beliebig viele.' });
      }
      function abs(host, next) {
        W.q(host, 'Was bedeutet es, wenn ein Klassenname im UML-Diagramm <i>kursiv</i> bzw. mit «abstract» steht?' + umlBox('Konto', ['# saldo: double'], ['+ einzahlen(betrag: double): void', '+ auszahlen(betrag: double): boolean'], true));
        W.choice(host, x, U.shuffle([{ html: 'Die Klasse ist abstrakt: Von ihr werden keine Objekte erzeugt', ok: true }, { html: 'Die Klasse ist final und kann nicht erweitert werden' }, { html: 'Alle Attribute sind static' }, { html: 'Die Klasse ist ein Interface' }]), { onOk: next, note: 'Abstrakte Klassen und Methoden werden in UML kursiv geschrieben.' });
      }
      var steps = level === 1 ? [vis, rel] : level === 2 ? [vis, rel, card] : [rel, card, abs, rel];
      W.steps(board, x, steps);
    }
  });

  /* =============== Sichtbarkeits-Matrix =============== */
  var MODS = [['public', [1, 1, 1]], ['protected', [1, 1, 0]], ['private', [1, 0, 0]]];
  MA.register({
    id: 'sichtbarkeit', ch: 'oop', tags: ['memo'], name: 'Sichtbarkeits-Matrix', short: 'public, protected, private', par: 55,
    how: 'Tippe die Felder an, in denen der Zugriff erlaubt ist (laut Vorlesung), dann prüfen.',
    tip: '<b>Zugriffsrechte (laut Folien):</b><br><b>public</b> (+): von überall<br><b>protected</b> (#): eigene Klasse und Subklassen<br><b>private</b> (-): nur die eigene Klasse<br>Von außen über Getter/Setter zugreifen.<br><b>Best Practice:</b> so restriktiv wie möglich (private), nur bei Bedarf lockern → protected → public.<br>Kapselung: Implementierungsdetails verstecken, Seiteneffekte vermeiden.<br><i>Hinweis: In echtem Java sind Elemente ohne Modifikator und protected zusätzlich im selben Paket sichtbar.</i>',
    make: function (board, level, x) {
      function matrix(host, next) {
        var rows = level === 1 ? U.sample(MODS, 2) : MODS;
        W.q(host, 'Wo ist ein Attribut mit diesem Zugriffsrecht sichtbar?');
        var t = U.el('table', 'vismat');
        t.innerHTML = '<thead><tr><th></th><th>eigene Klasse</th><th>Subklasse</th><th>andere Klasse</th></tr></thead>';
        var tb = U.el('tbody'); t.appendChild(tb);
        var cells = [];
        rows.forEach(function (r) {
          var tr = U.el('tr', '', '<th>' + c(r[0]) + '</th>');
          r[1].forEach(function (v, i) {
            var td = U.el('td'), b = U.el('button', 'tcell', '–'); b.type = 'button'; b._want = !!v; b.setAttribute('aria-label', r[0] + ', ' + ['eigene Klasse', 'Subklasse', 'andere Klasse'][i]);
            b.addEventListener('click', function () { if (x.isDone() || b.classList.contains('good')) return; x.sfx.tap(); var on = !b.classList.contains('on'); b.classList.toggle('on', on); b.classList.remove('bad'); b.innerHTML = on ? U.icon('i-check') : '–'; });
            td.appendChild(b); tr.appendChild(td); cells.push(b);
          });
          tb.appendChild(tr);
        });
        var wrap = U.el('div', 'ttwrap'); wrap.appendChild(t); host.appendChild(wrap);
        x.budget(2);
        x.onReveal(function () { cells.forEach(function (b) { if (b.classList.contains('on') !== b._want) b.classList.add('reveal'); b.classList.toggle('on', b._want); b.innerHTML = b._want ? U.icon('i-check') : '–'; b.disabled = true; }); });
        W.checkBtn(host, 'Prüfen', function () {
          if (x.isDone()) return;
          var bad = cells.filter(function (b) { return b.classList.contains('on') !== b._want; });
          if (!bad.length) { cells.forEach(function (b) { b.classList.add('good'); }); x.sfx.ok(); x.timeout(next, x.reduce() ? 200 : 500); return; }
          x.status(bad.length === 1 ? 'Ein Feld stimmt noch nicht.' : bad.length + ' Felder stimmen noch nicht.', 'bad');
          x.miss('public: überall. protected: Klasse und Subklassen. private: nur die eigene Klasse.'); x.shake(wrap);
        });
      }
      function code(host, next) {
        var m = U.pick(['private', 'protected', 'public']), where = U.pick(['sub', 'other']);
        var ok = m === 'public' || (m === 'protected' && where === 'sub');
        var src = ['public class Konto {', I + m + ' double saldo;', '}', ''].concat(where === 'sub' ? ['public class Sparkonto extends Konto {', I + 'public void zinsen() {', I2 + 'saldo = saldo * 1.02;', I + '}', '}'] : ['public class Bank {', I + 'public void pruefe(Konto k) {', I2 + 'IO.println(k.saldo);', I + '}', '}']);
        W.q(host, 'Ist der Zugriff auf ' + c('saldo') + ' erlaubt (laut Vorlesung)?');
        host.insertAdjacentHTML('beforeend', C.block(src));
        W.choice(host, x, [{ html: 'Ja, erlaubt', ok: ok }, { html: 'Nein, Compilerfehler', ok: !ok }], { cols: 2, onOk: next, note: m + ' ist sichtbar für: ' + (m === 'public' ? 'alle Klassen' : m === 'protected' ? 'die Klasse selbst und Subklassen' : 'nur die Klasse selbst') + '. Sonst über Getter/Setter zugreifen.' });
      }
      function best(host, next) {
        choiceQ(host, x, 'Welche Sichtbarkeit sollten Attribute laut Best Practice standardmäßig bekommen?', c('private') + ' mit Gettern und Settern', [c('public') + ', damit alle Klassen zugreifen können', c('protected') + ' für alle Attribute', 'gar keine Angabe, das ist am sichersten'], next, 'Zugriffsrechte so restriktiv wie möglich setzen (private), nur bei Bedarf lockern.', 1);
      }
      var steps = level === 1 ? [matrix, best] : level === 2 ? [matrix, code] : [matrix, code, code];
      W.steps(board, x, steps);
    }
  });

  /* =============== Static oder Objekt? =============== */
  MA.register({
    id: 'static', ch: 'oop', tags: ['muss'], name: 'Static oder Objekt?', short: 'Klassen- und Instanzattribute', par: 60,
    how: 'Verfolge, welche Werte zum Objekt und welche zur Klasse gehören.',
    tip: '<b>static</b> = Klassenattribut/-methode: existiert nur <b>einmal</b> für alle Objekte.<br>Ohne static = Instanzattribut: jedes Objekt hat seinen eigenen Wert.<br>Zugriff über die Klasse: ' + c('Person.count') + ', ohne Objekt.<br><b>Statische Methoden</b> können nur auf statische Attribute und Methoden zugreifen (kein this).<br>Nicht-statische Methoden dürfen beides.<br>Typisch: Zähler für erzeugte Objekte, Konstanten (' + c('public static final String MODEL = "A380";') + ').',
    make: function (board, level, x) {
      function counter(host, next) {
        var n = U.range(2, 5), names = U.sample(['Sam', 'Alex', 'Lea', 'Tom', 'Mia', 'Ben'], n);
        var src = ['public class Person {', I + 'private static int count = 0;', I + 'private int nr;', '', I + 'public Person() {', I2 + 'count++;', I2 + 'nr = count;', I + '}', I + 'public static int getCount() { return count; }', I + 'public int getNr() { return nr; }', '}', '', '// in main:'];
        names.forEach(function (nm, i) { src.push('Person p' + (i + 1) + ' = new Person();'); });
        var ask = level === 1 ? 'count' : U.pick(['count', 'nr']);
        var k = U.range(1, n);
        src.push(ask === 'count' ? 'IO.println(Person.getCount());' : 'IO.println(p' + k + '.getNr());');
        W.q(host, 'Was wird ausgegeben?');
        host.insertAdjacentHTML('beforeend', C.block(src, { title: 'Person.java' }));
        W.num(host, x, 'Ausgabe', ask === 'count' ? n : k, { onOk: next, frac: false, comma: false, neg: false, note: ask === 'count' ? 'count ist static: ein einziger Zähler für alle Objekte. Nach ' + n + ' Konstruktoraufrufen ist er ' + n + '.' : 'nr ist ein Instanzattribut: p' + k + ' bekam beim Erzeugen den damaligen Zählerstand ' + k + '.' });
      }
      function both(host, next) {
        var n = U.range(2, 4);
        var src = ['public class Z {', I + 'static int s = 0;', I + 'int i = 0;', '', I + 'public Z() {', I2 + 's++;', I2 + 'i++;', I + '}', '}', '', '// in main:'];
        for (var k = 1; k <= n; k++) src.push('Z z' + k + ' = new Z();');
        src.push('IO.println(z' + n + '.i + " " + Z.s);');
        W.q(host, 'Was wird ausgegeben?');
        host.insertAdjacentHTML('beforeend', C.block(src, { title: 'Z.java' }));
        var right = '1 ' + n;
        W.choice(host, x, U.shuffle([right, n + ' ' + n, '1 1', n + ' 1'].map(function (v) { return { html: '<pre class="ocard">' + v + '</pre>', ok: v === right }; })), { cols: 2, onOk: next, note: 'i gehört jedem Objekt einzeln (startet bei 0, wird 1). s ist static und zählt alle ' + n + ' Objekte.' });
      }
      function err(host, next) {
        var src = ['public class A380 {', I + 'private String name = "D-ABPE";', I + 'private static int count = 0;', '', I + 'public static void info() {', I2 + 'IO.println(name);', I + '}', '}'];
        W.q(host, 'Was passiert beim Übersetzen?');
        host.insertAdjacentHTML('beforeend', C.block(src));
        W.choice(host, x, U.shuffle([{ html: 'Compilerfehler: Eine statische Methode kann nicht auf das Instanzattribut name zugreifen', ok: true }, { html: 'Alles in Ordnung, Ausgabe D-ABPE' }, { html: 'Laufzeitfehler: NullPointerException' }, { html: 'Compilerfehler, weil count nicht benutzt wird' }]), { onOk: next, note: 'Statische Methoden kennen nur statische Attribute und Methoden. Welches Objekts name wäre gemeint?' });
      }
      function term(host, next) {
        choiceQ(host, x, 'Wie nennt man ein Attribut mit dem Modifikator ' + c('static') + '?', 'Klassenattribut', ['Instanzattribut', 'Objektattribut', 'Lokale Variable'], next, 'static: Klassenattribut / Klassenmethode. Ohne static: Instanz- bzw. Objektattribut.', 2);
      }
      var steps = level === 1 ? [term, counter] : level === 2 ? [counter, both] : [both, counter, err];
      W.steps(board, x, steps);
    }
  });
})();
