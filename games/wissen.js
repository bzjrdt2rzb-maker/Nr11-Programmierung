/* Wissen aus den Folien: je Kapitel ein Begriffs-Memory und ein Faktencheck.
   Inhalte: Vorlesung Programmieren 1 (DHBW Mannheim, WWI26AWIB). */
(function () {
  'use strict';
  var MA = window.MA, U = MA.U, W = MA.W, C = MA.C;
  var c = C.i;

  /* ---------- Begriffs-Paare: [Begriff, Bedeutung] ---------- */
  var MEMO = {
    basis: [
      ['JDK', 'Java Development Kit: Compiler zum Übersetzen plus Laufzeitumgebung und Bibliotheken'],
      ['JRE', 'Java Runtime Environment: führt das fertige Programm auf dem Endgerät aus'],
      ['JVM', 'Java Virtual Machine: führt den Bytecode aus'],
      ['IDE', 'Integrierte Entwicklungsumgebung, z. B. IntelliJ IDEA'],
      ['Compiler (' + c('javac') + ')', 'übersetzt Quelltext (.java) in Bytecode (.class)'],
      ['Bytecode', 'maschinenlesbare Zwischenform in der .class-Datei'],
      ['Quelltext', 'der geschriebene Programmtext, auch Sourcecode'],
      ['Deklaration', 'Variablennamen und Datentyp festlegen: ' + c('int age;')],
      ['Initialisierung', 'einer Variablen erstmals einen Wert zuweisen: ' + c('age = 35;')],
      ['Konstante', 'mit ' + c('final') + ', nur einmal zuweisbar, Name in GROSS_MIT_UNTERSTRICH'],
      ['Parsing', 'Text in einen Wert umwandeln: ' + c('Integer.parseInt("21")')],
      ['Referenzdatentyp', 'speichert eine Objektreferenz (Adresse), z. B. String, Arrays'],
      ['Primitiver Datentyp', 'speichert einen einfachen Wert direkt, z. B. int, boolean'],
      ['Debugger', 'führt Code schrittweise aus und zeigt Variablenwerte']
    ],
    fluss: [
      ['Ausdruck', 'Kombination aus Variablen, Literalen, Operatoren mit einem Ergebnis'],
      ['Anweisung', 'einzelne Vorschrift, endet mit Semikolon ;'],
      ['Block', 'Folge von Anweisungen in { … }, bildet einen Gültigkeitsbereich'],
      [c('%'), 'Modulo: Rest der ganzzahligen Division'],
      [c('&&'), 'bedingtes UND: bricht ab, wenn links false'],
      [c('||'), 'bedingtes ODER: bricht ab, wenn links true'],
      [c('^'), 'XOR: true, wenn genau einer true ist'],
      [c('a ? x : y'), 'Bedingungsoperator: x, wenn a true, sonst y'],
      [c('x++'), 'Postfix: erst Wert liefern, dann erhöhen'],
      [c('++x'), 'Präfix: erst erhöhen, dann Wert liefern'],
      [c('break'), 'verlässt die Schleife bzw. den switch sofort'],
      [c('continue'), 'springt zum nächsten Schleifendurchlauf'],
      ['do-while', 'fußgesteuert: Rumpf läuft mindestens einmal'],
      ['while', 'kopfgesteuert: Bedingung wird vor jedem Durchlauf geprüft'],
      ['JavaDoc', 'Kommentar ' + c('/** … */') + ' mit @param und @return, erzeugt HTML-Doku'],
      ['PascalCase', 'Schreibweise für Klassennamen: MyClass'],
      ['camelCase', 'Schreibweise für Methoden und Variablen: myMethod'],
      ['CAPS_SNAKE_CASE', 'Schreibweise für Konstanten: MAX_VALUE']
    ],
    algo: [
      ['Algorithmus', 'exakte, endliche Vorschrift zur Lösung eines Problems'],
      ['Allgemeinheit', 'löst eine Klasse von Problemen, nicht nur eine Instanz'],
      ['Endlichkeit', 'die Beschreibung ist endlich'],
      ['Determiniertheit', 'gleiche Eingabe liefert immer das gleiche Ergebnis'],
      ['Determinismus', 'die Abfolge der Schritte ist eindeutig festgelegt'],
      ['Ausführbarkeit', 'besteht aus elementaren, ausführbaren Schritten'],
      ['Terminiertheit', 'kommt nach endlich vielen Schritten zu einem Ende'],
      ['Entscheidungsproblem', 'Eigenschaft feststellen: Ist n eine Primzahl?'],
      ['Aufzählungsproblem', 'alle Daten mit einer Eigenschaft aufzählen: alle Primzahlen < 100'],
      ['Berechnungsproblem', 'Eingabe in Ausgabe umwandeln: zwei Zahlen addieren'],
      ['Syntax', 'welche Sätze in einer Sprache gebildet werden dürfen'],
      ['Semantik', 'ob ein Satz eine Bedeutung hat und welche'],
      ['Imperativ', 'beschreibt WIE ein Problem gelöst wird (Reihenfolge der Schritte)'],
      ['Deklarativ', 'beschreibt WAS zu lösen ist (Regeln, keine Reihenfolge)'],
      ['Compiler', 'übersetzt vor der Laufzeit in Maschinensprache (C, C++)'],
      ['Interpreter', 'wertet das Programm zur Laufzeit zeilenweise aus (Python, PHP, JavaScript)'],
      ['Struktogramm', 'Nassi-Shneiderman-Diagramm, DIN 66261'],
      ['Programmablaufplan', 'PAP bzw. Flussdiagramm, DIN 66001'],
      ['Bit', 'kleinste Speichereinheit: 0 oder 1 (binary digit)'],
      ['Byte', '8 Bit, 2⁸ = 256 Kombinationen']
    ],
    arrays: [
      ['Array', 'feste Anzahl Werte gleichen Datentyps, Größe nicht änderbar'],
      [c('a.length'), 'Größe eines Arrays (Eigenschaft, ohne Klammern)'],
      [c('list.size()'), 'Anzahl Elemente einer ArrayList'],
      ['Index', 'Position im Array, läuft von 0 bis length − 1'],
      [c('null'), 'Referenz, die auf kein Objekt zeigt'],
      ['Wrapper-Klasse', 'Integer, Double, Boolean: primitive Werte als Objekt, z. B. für ArrayList'],
      ['Flache Kopie', 'kopiert nur die Referenzen der Elemente, Objekte bleiben gemeinsam'],
      ['Tiefe Kopie', 'kopiert zusätzlich die enthaltenen veränderlichen Objekte'],
      [c('Arrays.equals(a, b)'), 'vergleicht Länge, Reihenfolge und Werte'],
      [c('Arrays.copyOf(a, n)'), 'erzeugt ein neues Array mit kopierten Werten'],
      ['Formaler Parameter', 'Parameter in der Methodendefinition: ' + c('int zahl1')],
      ['Aktual-Parameter', 'beim Aufruf übergebener Wert: ' + c('sum(15, 98)')],
      ['Rekursion', 'Methode ruft sich selbst mit kleinerem Problem auf'],
      ['Basisfall', 'Abbruchbedingung der Rekursion, ohne weiteren Aufruf lösbar'],
      ['Überladung', 'gleicher Methodenname, andere Parameterliste'],
      ['Binäre Suche', 'halbiert den Suchbereich in sortierten Daten: O(log n)']
    ],
    oop: [
      ['Klasse', 'Bauplan mit Attributen, Methoden und Beziehungen'],
      ['Objekt', 'Ausprägung (Instanz) einer Klasse mit eigenen Attributwerten'],
      ['Konstruktor', 'gleicher Name wie die Klasse, kein Rückgabetyp, wird mit new aufgerufen'],
      ['Standard-Konstruktor', 'automatisch vorhanden, wenn die Klasse keinen eigenen Konstruktor hat'],
      [c('this'), 'Referenz auf das aktuelle Objekt'],
      [c('this(...)'), 'ruft einen anderen Konstruktor derselben Klasse auf (als erste Anweisung)'],
      [c('static'), 'Klassenattribut bzw. -methode: existiert nur einmal für alle Objekte'],
      ['Abstraktion', 'gleichartige Objekte durch Klassen beschreiben, Fokus auf das Wesentliche'],
      ['Kapselung', 'Sichtbarkeit regelt, was andere Klassen sehen dürfen'],
      ['Modularisierung', 'System in unabhängige, wiederverwendbare Module zerlegen'],
      ['Vererbung', 'Gemeinsamkeiten in einer Oberklasse wiederverwenden'],
      ['Polymorphie', 'gleiche Methode, unterschiedliches Verhalten in der Vererbung'],
      ['Assoziation', 'allgemeine Beziehung zwischen zwei Klassen'],
      ['Aggregation', 'Teil-Ganzes, Teile können allein existieren (Universität – Fakultät)'],
      ['Komposition', 'Teil-Ganzes, Teil existiert nicht ohne das Ganze (Auto – Rad)'],
      ['Abhängigkeit', 'Klasse A nutzt Methoden von Klasse B (gestrichelter Pfeil)'],
      ['UML ' + c('+'), 'public'],
      ['UML ' + c('-'), 'private'],
      ['UML ' + c('#'), 'protected']
    ],
    erben: [
      [c('extends'), 'Klasse erbt von einer Oberklasse'],
      [c('implements'), 'Klasse implementiert ein oder mehrere Interfaces'],
      [c('super(...)'), 'ruft den Konstruktor der Oberklasse auf'],
      [c('@Override'), 'markiert eine überschriebene Methode'],
      ['Object', 'Wurzel der Vererbungshierarchie in Java'],
      ['Statischer Typ', 'durch die Deklaration gegeben: ' + c('Konto k;')],
      ['Dynamischer Typ', 'Klasse des tatsächlich erzeugten Objekts: ' + c('new Sparkonto()')],
      ['Upcast', 'implizit, Hierarchie aufwärts, immer sicher'],
      ['Downcast', 'explizit mit Cast, abwärts, kann fehlschlagen'],
      [c('instanceof'), 'prüft, ob ein Objekt zu einer Klasse kompatibel ist'],
      [c('abstract'), 'Klasse ohne Objekte bzw. Methode ohne Rumpf'],
      ['Interface', 'nur Methodenschnittstellen und public static final Attribute'],
      [c('final') + ' Klasse', 'von ihr kann nicht geerbt werden'],
      [c('final') + ' Methode', 'kann nicht überschrieben werden'],
      ['Exception', 'Objekt mit Informationen über einen Fehler zur Laufzeit'],
      [c('throw'), 'löst eine Exception aus'],
      [c('throws'), 'deklariert in der Signatur, dass eine Exception weitergegeben wird'],
      [c('finally'), 'Block, der immer ausgeführt wird'],
      ['Einfachvererbung', 'Java-Klassen haben genau eine direkte Oberklasse']
    ],
    git: [
      ['Repository', 'Sammlung von Dateien und Ordnern, die Git verwaltet'],
      ['Working Copy', 'lokale Arbeitskopie, in der man Dateien bearbeitet'],
      ['Commit', 'Schnappschuss mit Änderungen, Autor, Datum, Nachricht und Vorgänger'],
      ['History', 'Liste aller Commits eines Repositorys'],
      ['Tag', 'markiert einen bestimmten Commit, z. B. ein Release v1.0.0'],
      ['Branch', 'eigene Entwicklungslinie mit eigener History'],
      ['HEAD', 'Zeiger auf den letzten Commit im aktuellen Branch'],
      ['GitHub', 'Hosting-Dienst für Git-Repositories, nicht Git selbst'],
      [c('git init'), 'neues Repository anlegen (Ordner .git)'],
      [c('git add .'), 'alle Änderungen für den nächsten Commit vormerken (stagen)'],
      [c('git commit -m "…"'), 'Commit mit Nachricht erstellen'],
      [c('git push'), 'lokale Commits auf den Server hochladen'],
      [c('git pull'), 'Änderungen vom Server holen und einfügen'],
      [c('git clone <url>'), 'lokale Kopie eines bestehenden Repositorys erstellen'],
      [c('git merge feature-1'), 'Änderungen eines Branches in den aktuellen übernehmen'],
      ['HashMap', 'speichert Schlüssel-Wert-Paare, Zugriff im Schnitt O(1)'],
      [c('map.containsKey(k)'), 'prüft, ob ein Schlüssel existiert']
    ]
  };

  /* ---------- Faktencheck: { s: Aussage, t: stimmt?, n: Erklärung } ---------- */
  var FAKT = {
    basis: [
      { s: 'Java hat acht primitive Datentypen.', t: true, n: 'byte, short, int, long, float, double, char, boolean.' },
      { s: c('String') + ' ist ein primitiver Datentyp.', t: false, n: 'String ist ein Referenzdatentyp (eine Klasse).' },
      { s: 'Der Compiler ' + c('javac') + ' erzeugt aus Hello.java die Datei Hello.class mit Bytecode.', t: true, n: 'Danach startet ' + c('java Hello') + ' das Programm in der JVM.' },
      { s: 'Erfolgreich kompiliert heißt: Das Programm löst die Aufgabe richtig.', t: false, n: 'Der Compiler prüft nur die Sprachregeln. Logikfehler findet er nicht.' },
      { s: 'Derselbe Bytecode kann auf Windows, macOS und Linux laufen, wenn dort eine passende JVM installiert ist.', t: true, n: 'Für jedes Betriebssystem gibt es eine eigene JVM.' },
      { s: 'Ein Variablenname darf mit einer Ziffer beginnen, z. B. ' + c('1wert') + '.', t: false, n: 'Erstes Zeichen: Buchstabe, _ oder $. Danach auch Ziffern.' },
      { s: 'Java unterscheidet bei Bezeichnern Groß- und Kleinschreibung.', t: true, n: c('age') + ' und ' + c('Age') + ' sind zwei verschiedene Variablen.' },
      { s: 'Nicht initialisierte lokale Variablen dürfen in Berechnungen verwendet werden.', t: false, n: 'Der Compiler meldet einen Fehler: Variable might not have been initialized.' },
      { s: 'Eine Konstante mit ' + c('final') + ' darf genau einmal einen Wert bekommen, auch später als bei der Deklaration.', t: true, n: c('final char FEMALE; FEMALE = \'F\';') + ' ist erlaubt, eine zweite Zuweisung nicht.' },
      { s: c('(int) input') + ' wandelt einen String wie "21" in eine Zahl um.', t: false, n: 'Ein Cast funktioniert bei Strings nicht. Richtig: ' + c('Integer.parseInt(input)') + '.' },
      { s: c('Boolean.parseBoolean("ja")') + ' liefert true.', t: false, n: 'Nur "true" (Groß-/Kleinschreibung egal) ergibt true, alles andere false.' },
      { s: 'Für char gibt es keine parseChar-Methode, man nimmt ' + c('charAt(0)') + '.', t: true, n: c('"Alex".charAt(0)') + ' liefert \'A\'.' },
      { s: c('Integer.parseInt("3.5")') + ' ergibt 3.', t: false, n: 'Ungültiger Zahlentext für int führt zu einer NumberFormatException.' },
      { s: c('IO.readln()') + ' liest eine ganze Zeile als String ohne den Zeilenumbruch.', t: true, n: 'IO ist ab Java 25 ohne Import verfügbar.' },
      { s: 'Implizite Umwandlung ist von byte nach short, int, long, float und double möglich.', t: true, n: 'byte → short → int → long → float → double, char → int → …' },
      { s: 'Ein ' + c('double') + ' wird implizit in einen ' + c('int') + ' umgewandelt.', t: false, n: 'Von groß nach klein braucht man einen expliziten Cast: ' + c('(int) 3.9') + ' ergibt 3.' },
      { s: 'In der Vorlesung wird JDK 25 ohne Preview-Funktionen verwendet.', t: true, n: 'Sprachlevel 25, kompakte Quelldateien mit ' + c('void main()') + '.' }
    ],
    fluss: [
      { s: 'Ausdrücke werden von links nach rechts ausgewertet.', t: true, n: 'Bei mehreren Operatoren bestimmen Klammern und Vorrang die Reihenfolge.' },
      { s: 'Bei ' + c('a && b') + ' wird b immer ausgewertet.', t: false, n: 'Ist a false, steht das Ergebnis fest und b wird übersprungen (Kurzschluss).' },
      { s: 'Bei ' + c('a & b') + ' werden immer beide Seiten ausgewertet.', t: true, n: '& und | sind die nicht-bedingten Varianten ohne Kurzschluss.' },
      { s: 'Strings vergleicht man inhaltlich mit ' + c('equals') + ', nicht mit ' + c('==') + '.', t: true, n: c('==') + ' prüft nur, ob es dieselbe Referenz ist.' },
      { s: 'Im klassischen switch ohne break laufen alle folgenden case-Blöcke mit (Fall-through).', t: true, n: 'Darum steht nach jedem Fall ein ' + c('break;') + '.' },
      { s: 'Beim Pfeil-switch ' + c('case 1 ->') + ' gibt es kein Fall-through.', t: true, n: 'Der Block endet automatisch, mehrere Werte gehen mit Komma: ' + c('case 2, 3 ->') + '.' },
      { s: 'Als case-Werte sind int, String und enum möglich.', t: true, n: 'So steht es in den Folien zum switch.' },
      { s: 'Der default-Zweig muss im switch immer am Ende stehen.', t: false, n: 'Er ist optional und greift, wenn kein case passt.' },
      { s: 'Die do-while-Schleife ist kopfgesteuert.', t: false, n: 'Sie ist fußgesteuert: Die Bedingung wird nach dem Durchlauf geprüft.' },
      { s: 'Bei for wird die Abbruchbedingung vor jedem Durchlauf geprüft, das Update danach.', t: true, n: 'Init einmal, dann Bedingung → Rumpf → Update → Bedingung …' },
      { s: 'Bei verschachtelten if gehört ein else zum direkt vorhergehenden if ohne else.', t: true, n: 'Darum immer geschweifte Klammern setzen.' },
      { s: c('byte b3 = b1 + b2;') + ' mit zwei byte-Variablen kompiliert.', t: false, n: 'b1 + b2 ist ein int. Ohne Cast passt das nicht in ein byte.' },
      { s: c('float f = 10 / 3;') + ' speichert 3.3333333.', t: false, n: '10 / 3 ist Ganzzahldivision = 3, danach wird 3.0 gespeichert.' },
      { s: 'Gute Kommentare erklären den Zweck, nicht was der Code Zeile für Zeile tut.', t: true, n: 'Code soll sich möglichst selbst erklären.' },
      { s: 'Laut Coding Standard wird mit Tabs eingerückt.', t: false, n: 'Einrückung: 4 Leerzeichen, keine Tabs.' },
      { s: 'Wildcard-Imports wie ' + c('import java.util.*;') + ' sollen vermieden werden.', t: true, n: 'Benötigte Klassen einzeln importieren.' },
      { s: 'Eine Zeile Code sollte höchstens 80 bis 120 Zeichen lang sein.', t: true, n: 'So steht es bei den Konventionen zur Linienlänge.' },
      { s: 'Mehrzeilige Kommentare beginnen mit ' + c('//') + '.', t: false, n: 'Mehrzeilig: ' + c('/* … */') + '. Einzeilig: ' + c('//') + '. JavaDoc: ' + c('/** … */') + '.' },
      { s: 'Die drei häufigsten Fehlerarten sind Syntax-, Laufzeit- und Logikfehler.', t: true, n: 'So steht es im Kapitel Debugging.' },
      { s: c('return;') + ' kann eine void-Methode wie main vorzeitig beenden.', t: true, n: 'Beispiel: bei ungültiger Eingabe abbrechen.' }
    ],
    algo: [
      { s: 'Mit n Bit lassen sich 2ⁿ verschiedene Zeichen darstellen.', t: true, n: '1 Bit → 2, 2 Bit → 4, 3 Bit → 8, 8 Bit → 256.' },
      { s: 'Bei Dezimal → Binär liest man die Reste von oben nach unten.', t: false, n: 'Die Reste werden von unten nach oben gelesen. Nachkommastellen dagegen von oben nach unten.' },
      { s: 'Nachkommastellen rechnet man durch fortlaufende Multiplikation mit der Basis um.', t: true, n: 'Der ganzzahlige Anteil ist jeweils die nächste Ziffer.' },
      { s: 'Ein byte hat den Wertebereich −128 bis 127.', t: true, n: '8 Bit, das erste Bit steht für das Vorzeichen.' },
      { s: 'int ist 64 Bit groß.', t: false, n: 'int hat 32 Bit, long hat 64 Bit.' },
      { s: 'Die Hexadezimalziffer F steht für 15.', t: true, n: 'A=10, B=11, C=12, D=13, E=14, F=15.' },
      { s: 'Determiniertheit heißt: Die Abfolge der Schritte ist eindeutig festgelegt.', t: false, n: 'Das ist Determinismus. Determiniertheit: gleiche Eingabe → gleiches Ergebnis.' },
      { s: 'Ein Betriebssystem ist ein gewollt nicht-terminierender Algorithmus.', t: true, n: 'Ebenso eine Ampelsteuerung. Ungewollt: Endlosschleife.' },
      { s: 'Wurzelziehen ist eine elementare Operation.', t: false, n: 'Wurzelziehen setzt sich aus vielen elementaren Operationen zusammen.' },
      { s: 'Die exakte Berechnung von e ist nicht endlich, praktisch rechnet man mit endlicher Genauigkeit.', t: true, n: 'Beispiel für die Eigenschaft Endlichkeit.' },
      { s: 'Die O-Notation gibt die Laufzeit in Sekunden auf einem bestimmten Rechner an.', t: false, n: 'Sie beschreibt das Wachstum unabhängig von Sprache und Hardware.' },
      { s: 'Die binäre Suche hat eine Laufzeit von O(log n).', t: true, n: 'Sie halbiert den Suchbereich in jedem Schritt, braucht aber sortierte Daten.' },
      { s: 'Java ist eine Sprache der 3. Generation (höhere Programmiersprache).', t: true, n: '1 Maschinensprache, 2 Assembler, 3 Höhere (C, C++, Java), 4 Spezielle (SQL), 5 KI (Prolog).' },
      { s: 'SQL ist eine imperative Sprache.', t: false, n: 'SQL ist deklarativ und anwendungsspezifisch (4GL).' },
      { s: 'Java wird in Zwischencode (Bytecode) für eine virtuelle Maschine übersetzt.', t: true, n: 'Wie Microsoft .NET. Zur Laufzeit interpretiert bzw. per JIT übersetzt.' },
      { s: 'Python, PHP und JavaScript werden typischerweise von einem Interpreter ausgeführt.', t: true, n: 'C und C++ werden kompiliert.' },
      { s: 'Ein fehlendes Semikolon ist ein semantischer Fehler.', t: false, n: 'Das ist ein Syntaxfehler. ' + c('String min = z1 < z2 ? z2 : z1;') + ' mit int-Werten wäre semantisch falsch.' },
      { s: 'Struktogramme heißen auch Nassi-Shneiderman-Diagramme.', t: true, n: '1973 vorgeschlagen, DIN 66261. PAP: DIN 66001.' },
      { s: 'In einem PAP steht eine Bedingung in einer Raute.', t: true, n: 'Rechteck = Anweisung, Parallelogramm = Ein-/Ausgabe, abgerundet = Start/Stop.' },
      { s: 'Natürliche Sprachen sind eindeutig, formale Sprachen mehrdeutig.', t: false, n: 'Umgekehrt: Formale Sprachen sind eindeutig und automatisch auswertbar.' }
    ],
    arrays: [
      { s: 'Die Größe eines Arrays kann nach der Initialisierung geändert werden.', t: false, n: 'Arrays haben eine feste Größe. Für dynamische Listen: ArrayList.' },
      { s: 'Der erste Index eines Arrays ist 0, der letzte length − 1.', t: true, n: 'Bei 12 Elementen: Index 0 bis 11.' },
      { s: c('new int[5]') + ' füllt das Array mit Nullen.', t: true, n: 'Standardwerte: 0 bei Zahlen, false bei boolean, null bei Objekten.' },
      { s: 'Ein Zugriff auf ' + c('a[a.length]') + ' liefert 0.', t: false, n: 'Das ist außerhalb der Grenzen: ArrayIndexOutOfBoundsException.' },
      { s: 'Nach ' + c('int[] b = a;') + ' gibt es zwei unabhängige Arrays.', t: false, n: 'Es wird nur die Referenz kopiert. a und b zeigen auf dasselbe Array.' },
      { s: c('a == b') + ' vergleicht bei Arrays die Inhalte.', t: false, n: c('==') + ' prüft die Identität. Inhalte: ' + c('Arrays.equals(a, b)') + '.' },
      { s: 'Mehrdimensionale Arrays müssen nicht rechteckig sein.', t: true, n: 'Beispiel: ' + c('{{100, 200}, {99}, {1, 2, 3}}') + '.' },
      { s: 'Eine ArrayList kann direkt primitive Werte wie int speichern.', t: false, n: 'Nur Objekte: ' + c('ArrayList<Integer>') + ' statt ' + c('ArrayList<int>') + '.' },
      { s: 'Bei einer ArrayList liefert ' + c('.length') + ' die Anzahl der Elemente.', t: false, n: 'Bei ArrayList heißt es ' + c('.size()') + '.' },
      { s: c('final int[] a = {1, 2}; a[0] = 9;') + ' ist erlaubt.', t: true, n: 'final schützt nur die Variable, nicht den Inhalt des Arrays.' },
      { s: 'Java übergibt Argumente als Kopie des Werts. Bei Arrays wird die Referenz kopiert.', t: true, n: 'Darum sieht der Aufrufer Änderungen an Elementen, aber keine Neuzuweisung des Parameters.' },
      { s: 'Eine Methode mit Rückgabetyp void gibt einen Wert mit return zurück.', t: false, n: 'void liefert nichts. Ein leeres ' + c('return;') + ' beendet sie vorzeitig.' },
      { s: 'Methoden dürfen sich nur im Rückgabetyp unterscheiden, um sie zu überladen.', t: false, n: 'Unterschiedliche Rückgabetypen reichen nicht. Anzahl oder Typen der Parameter müssen sich unterscheiden.' },
      { s: 'Jede rekursive Methode braucht einen Basisfall.', t: true, n: 'Sonst ruft sie sich endlos auf (StackOverflowError).' },
      { s: 'Rekursion verbraucht durch den Aufrufstapel mehr Speicher.', t: true, n: 'Vorteil: eleganter Code. Nachteil: Speicher und Risiko ohne Basisfall.' },
      { s: 'Die binäre Suche funktioniert auch in unsortierten Arrays.', t: false, n: 'Sie setzt sortierte Daten voraus.' },
      { s: c('Arrays.copyOf') + ' und ' + c('clone()') + ' erzeugen ein neues Array.', t: true, n: c('System.arraycopy') + ' kopiert dagegen in ein vorhandenes Zielarray.' },
      { s: 'Der Datentyp des Aktual-Parameters muss zum formalen Parameter passen oder implizit umwandelbar sein.', t: true, n: 'Sonst braucht man einen Cast.' }
    ],
    oop: [
      { s: 'Eine Klasse ist der Bauplan, ein Objekt eine Ausprägung davon.', t: true, n: 'Objekt = Instanz mit eigenen Attributwerten.' },
      { s: 'Ein Konstruktor hat den Rückgabetyp void.', t: false, n: 'Konstruktoren haben gar keinen Rückgabetyp, auch nicht void.' },
      { s: 'Sobald man einen eigenen Konstruktor schreibt, gibt es den Standard-Konstruktor nicht mehr automatisch.', t: true, n: 'Der parameterlose Konstruktor existiert nur, wenn keine anderen definiert sind.' },
      { s: 'In einer Datei darf es mehrere public Klassen geben.', t: false, n: 'Nur eine public Klasse pro Datei, mit dem Dateinamen als Klassennamen.' },
      { s: c('this(...)') + ' muss die erste Anweisung im Konstruktor sein.', t: true, n: 'Es ruft einen anderen Konstruktor derselben Klasse auf.' },
      { s: 'Ein Parameter mit gleichem Namen wie ein Attribut überschattet das Attribut.', t: true, n: 'Darum ' + c('this.name = name;') + '.' },
      { s: 'Statische Attribute existieren für jedes Objekt einzeln.', t: false, n: 'Sie existieren nur einmal für alle Objekte der Klasse.' },
      { s: 'Eine statische Methode kann direkt auf Instanzattribute zugreifen.', t: false, n: 'Statische Methoden kennen nur statische Attribute und Methoden.' },
      { s: 'Auf statische Attribute greift man besser über den Klassennamen zu: ' + c('A380.count') + '.', t: true, n: 'Nicht über eine Referenzvariable oder this.' },
      { s: 'Wird ein Objekt-Array mit new erzeugt, sind alle Elemente null.', t: true, n: c('new A380[3]') + ' erzeugt drei leere Plätze, keine Flugzeuge.' },
      { s: 'Zugriffsrechte sollen so restriktiv wie möglich gesetzt werden.', t: true, n: 'Standard: private, nur bei Bedarf protected oder public, Zugriff über Getter/Setter.' },
      { s: 'protected-Elemente sind für Subklassen sichtbar.', t: true, n: 'public: überall, protected: Klasse und Subklassen, private: nur die Klasse.' },
      { s: 'In UML werden abstrakte Klassen und Methoden kursiv geschrieben.', t: true, n: 'Oft zusätzlich mit «abstract».' },
      { s: 'Die Vererbung wird in UML mit einem Pfeil mit leerer Dreiecksspitze dargestellt.', t: true, n: 'Der Pfeil zeigt zur Oberklasse.' },
      { s: 'Bei einer Komposition können die Teile ohne das Ganze existieren.', t: false, n: 'Das wäre Aggregation. Komposition: existenzabhängig (Auto – Räder).' },
      { s: 'Die Multiplizität 0..* heißt: keine oder beliebig viele.', t: true, n: '1 genau eins, 1..* mindestens eins, 0..1 keins oder eins.' },
      { s: 'Polymorphie und Überladung sind dasselbe.', t: false, n: 'Überladung: gleicher Name, andere Parameter. Polymorphie: gleicher Name und gleiche Parameter in der Vererbung.' },
      { s: 'Zwei Referenzvariablen mit ' + c('==') + ' zu vergleichen, prüft die Attributwerte.', t: false, n: c('==') + ' ist nur true bei demselben Objekt. Für Werte equals implementieren.' },
      { s: c('public static void main(String[] args)') + ' ist die vollständige Signatur der main-Methode.', t: true, n: 'args enthält die Startargumente.' }
    ],
    erben: [
      { s: 'Java unterstützt Mehrfachvererbung bei Klassen.', t: false, n: 'Bei Klassen nur Einfachvererbung. Interfaces können mehrere Interfaces erweitern.' },
      { s: 'Eine Subklasse kann direkt auf private Attribute der Oberklasse zugreifen.', t: false, n: 'Nur auf public und protected. Private nur über Getter/Setter.' },
      { s: 'Ohne expliziten super(...)-Aufruf wird automatisch ' + c('super()') + ' aufgerufen.', t: true, n: 'Dafür muss die Oberklasse einen parameterlosen Konstruktor haben.' },
      { s: 'Beim Erzeugen eines Subklassen-Objekts läuft zuerst der Konstruktor der obersten Klasse.', t: true, n: 'Reihenfolge: von oben nach unten in der Hierarchie.' },
      { s: 'Erbt eine Klasse von keiner anderen, erbt sie implizit von Object.', t: true, n: 'Object liefert toString(), equals(), getClass(), clone() …' },
      { s: c('IO.println(o)') + ' ruft automatisch ' + c('o.toString()') + ' auf.', t: true, n: 'Darum überschreibt man toString() für eine lesbare Ausgabe.' },
      { s: 'Über eine Variable vom statischen Typ Konto kann man Methoden aufrufen, die nur Sparkonto hat.', t: false, n: 'Sichtbar sind nur Attribute und Methoden des statischen Typs.' },
      { s: 'Welche überschriebene Methode läuft, entscheidet der dynamische Typ.', t: true, n: 'Das ist Subtyp-Polymorphie.' },
      { s: 'Ein Upcast braucht einen Cast-Operator.', t: false, n: 'Upcast ist implizit und sicher. Der Downcast braucht ' + c('(Festgeld) k') + '.' },
      { s: 'Ein Downcast kann zur Laufzeit fehlschlagen.', t: true, n: 'ClassCastException. Vorher mit instanceof prüfen.' },
      { s: 'private und final Methoden können überschrieben werden.', t: false, n: 'Weder private noch final Methoden lassen sich überschreiben.' },
      { s: 'Von einer abstrakten Klasse kann man mit new ein Objekt erzeugen.', t: false, n: 'Nur von konkreten Subklassen. Als statischer Typ ist sie erlaubt.' },
      { s: 'Abstrakte Klassen dürfen auch konkrete Methoden mit Rumpf enthalten.', t: true, n: 'Beispiel: einzahlen() in Konto, auszahlen() bleibt abstrakt.' },
      { s: 'Eine abstrakte Methode darf static sein.', t: false, n: 'abstract mit final, private oder static ist nicht erlaubt.' },
      { s: 'Alle Methoden in einem Interface sind standardmäßig public abstract.', t: true, n: 'Attribute sind standardmäßig public static final.' },
      { s: 'Eine Klasse kann mehrere Interfaces implementieren.', t: true, n: c('class Duck implements Bird, Swimming') + '.' },
      { s: 'Gleicher Methodenname und gleiche Parameter, aber anderer Rückgabetyp in zwei Interfaces ist erlaubt.', t: false, n: 'Das ist ein nicht auflösbarer Namenskonflikt.' },
      { s: 'Der finally-Block läuft nur, wenn eine Exception aufgetreten ist.', t: false, n: 'finally läuft immer, mit oder ohne Exception.' },
      { s: 'Eine nicht abgefangene geprüfte Exception muss mit throws deklariert werden.', t: true, n: 'Für RuntimeException gilt diese Pflicht nicht.' },
      { s: 'Eigene Exceptions erstellt man durch eine Klasse, die von Exception erbt.', t: true, n: c('class DivideByZeroException extends Exception') + '.' },
      { s: 'Mit ' + c('catch (Exception e)') + ' fängt man alle Exceptions ab.', t: true, n: 'Spezielle catch-Blöcke gehören davor, sonst sind sie unerreichbar.' }
    ],
    git: [
      { s: 'Git und GitHub sind dasselbe.', t: false, n: 'Git ist das Versionsverwaltungssystem, GitHub ein Hosting-Dienst (wie GitLab, Bitbucket).' },
      { s: 'Git wurde 2005 von Linus Torvalds entwickelt.', t: true, n: 'Git ist das am weitesten verbreitete Versionsverwaltungssystem.' },
      { s: 'Git ist ein zentrales Versionsverwaltungssystem.', t: false, n: 'Git ist verteilt: Daten liegen lokal und auf einem Server.' },
      { s: c('git init') + ' legt einen versteckten Ordner .git an.', t: true, n: 'Darin speichert Git alle Informationen über das Repository.' },
      { s: c('git commit') + ' lädt Änderungen auf den Server hoch.', t: false, n: 'commit speichert lokal. Hochladen: ' + c('git push') + '.' },
      { s: 'Vor dem ersten Commit konfiguriert man Name und E-Mail mit ' + c('git config --global') + '.', t: true, n: c('git config --global user.name "…"') + ' und user.email.' },
      { s: c('git add .') + ' merkt alle Änderungen für den nächsten Commit vor.', t: true, n: 'Die Dateien sind danach im Zustand Staged.' },
      { s: c('git reset <datei>') + ' nimmt eine Datei wieder aus dem Staging.', t: true, n: 'Staged → Modified.' },
      { s: 'Ein Tag markiert einen bestimmten Commit, z. B. ein Release.', t: true, n: 'Beispiel: v1.0.0, v1.0.1.' },
      { s: 'Es gibt in einem Repository immer mindestens einen Branch.', t: true, n: 'Meist main, früher master.' },
      { s: 'HEAD zeigt auf den ersten Commit eines Branches.', t: false, n: 'HEAD zeigt auf den letzten Commit im aktuellen Branch.' },
      { s: 'Mit ' + c('git switch feature-1') + ' wechselt man den Branch.', t: true, n: 'Neu anlegen: ' + c('git branch feature-1') + '.' },
      { s: 'Um feature-1 in main zu übernehmen, wechselt man auf main und ruft ' + c('git merge feature-1') + ' auf.', t: true, n: 'merge holt die Änderungen in den aktuellen Branch.' },
      { s: 'Eine HashMap greift über einen Index wie ein Array zu.', t: false, n: 'Zugriff über Schlüssel, z. B. "north" → Raum.' },
      { s: c('map.put(k, v)') + ' mit einem vorhandenen Schlüssel überschreibt den alten Wert.', t: true, n: 'Jeder Schlüssel kommt nur einmal vor.' },
      { s: c('map.get(k)') + ' liefert null, wenn der Schlüssel fehlt.', t: true, n: 'Vorher mit ' + c('containsKey(k)') + ' prüfen.' }
    ]
  };

  var NAMES = { basis: 'Einführung', fluss: 'Kontrollfluss', algo: 'Algorithmen', arrays: 'Arrays & Methoden', oop: 'OOP', erben: 'Vererbung', git: 'Git' };

  Object.keys(MEMO).forEach(function (ch) {
    var data = MEMO[ch];
    MA.register({
      id: 'memo-' + ch, ch: ch, tags: ['memo'], icon: 'g-memo', kind: 'memo', name: 'Begriffs-Memory', short: NAMES[ch] + ': Begriff ↔ Bedeutung', par: 50,
      how: 'Tippe links einen Begriff an, dann rechts die passende Bedeutung.',
      tip: '<ul class="tiplist">' + data.map(function (p) { return '<li><b>' + p[0] + '</b>: ' + p[1] + '</li>'; }).join('') + '</ul>',
      make: function (board, level, x) {
        var n = level === 1 ? 4 : level === 2 ? 5 : 6;
        W.steps(board, x, [function (host, next) { W.pairs(host, x, U.sample(data, n), { onOk: next }); }]);
      }
    });
  });

  Object.keys(FAKT).forEach(function (ch) {
    var data = FAKT[ch];
    MA.register({
      id: 'fakt-' + ch, ch: ch, tags: ['memo'], icon: 'g-fakt', kind: 'fakt', name: 'Faktencheck', short: NAMES[ch] + ': stimmt das?', par: 45, noSheet: true,
      how: 'Stimmt die Aussage aus der Vorlesung oder nicht? Nur ein Versuch pro Aussage.',
      tip: '<ul class="tiplist">' + data.map(function (f) { return '<li>' + (f.t ? '✓ ' : '✗ ') + f.s + (f.t ? '' : ' <i>Richtig: ' + f.n + '</i>') + '</li>'; }).join('') + '</ul>',
      make: function (board, level, x) {
        var n = level === 1 ? 3 : level === 2 ? 4 : 5;
        /* möglichst gemischt wahr/falsch */
        var tr = U.shuffle(data.filter(function (f) { return f.t; })), fa = U.shuffle(data.filter(function (f) { return !f.t; }));
        var pick = [], k = U.rnd(2);
        while (pick.length < n && (tr.length || fa.length)) { var src = (k++ % 2 && fa.length) || !tr.length ? fa : tr; pick.push(src.shift()); }
        W.steps(board, x, U.shuffle(pick).map(function (f) { return function (host, next) { W.fact(host, x, f, next); }; }));
      }
    });
  });

  MA.MEMO = MEMO; MA.FAKT = FAKT;
})();
