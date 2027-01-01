# Code-Arena: Programmieren 1

Programmieren 1 (Java, erstes Semester) spielend lernen: 32 Minispiele zu allen sieben Kapiteln der Vorlesung, dazu je Kapitel ein Begriffs-Memory und ein Faktencheck. Aufbau wie das BWL-Klausurtraining: Es gibt eigene Runden für das, was man **können muss** (Code im Kopf ausführen, umrechnen, Fehler finden), und für das, was man **auswendig wissen muss** (Begriffe, Syntax, Schlüsselwörter, Git-Befehle). Jede Aufgabe wird zufällig neu erzeugt, es gibt drei Schwierigkeitsstufen, Punkte, Sterne und Rekorde. Fehler landen mit einem Merksatz in der Liste **„Zum Wiederholen“** am Ende der Runde. Der **Spickzettel** fasst alle Regeln nach Kapiteln zusammen.

Spielen: <https://bzjrdt2rzb-maker.github.io/Nr11-Programmierung/>
Teil der [Spielesammlung](https://bzjrdt2rzb-maker.github.io/Nr5-spielesammlung/).

Läuft im Browser auf Handy, Tablet und Laptop: per Touch, Maus oder Tastatur. Bei den Umrechnungsaufgaben (Bit-Schalter, Hex-Tresor, Rest-Leiter) gibt es einen **Taschenrechner** mit `div` (ganzzahlig teilen), `mod` (Rest) und Potenzen.

## Lernzettel

Der komplette Lernzettel zum Skript steckt in der App: erst der Stoff nach Kapiteln, dann Begriffspaare und Beispielfragen (als Liste oder Karteikarten) und Übungsaufgaben mit Lösungen. Dasselbe gibt es als [PDF](lernzettel/Lernzettel-Programmieren-1.pdf).

Der Text steht nur in `lernzettel/inhalt.js`, die Aufgaben in `lernzettel/aufgaben.js`. Nach einer Änderung `lernzettel/druck.html` im Browser öffnen und als PDF speichern (A4), damit App und PDF gleich bleiben.

## Modi

- **Klausur-Mix**: 10 Aufgaben aus allen Kapiteln, die schwerer werden
- **Schnelltest**: 5 Aufgaben · **Endlos**: so lange du willst
- **Muss-können-Training**: 8 Aufgaben nur aus den Spielen mit rotem **!** (auch endlos)
- **Auswendiglern-Runde**: 8 Aufgaben aus Memory, Faktencheck, Syntax und Befehlen (auch endlos)
- **Kapitel spielen**: 6 Aufgaben aus einem Kapitel
- **Einzeln üben**: jedes Minispiel direkt auf Leicht, Mittel oder Schwer

Raten lohnt sich nicht: Nach zu vielen Fehlversuchen wird die Lösung aufgedeckt, der Schritt zählt nicht und die Aufgabe bekommt keine Sterne.

## Die Minispiele

| Kapitel | Minispiel | Worum es geht |
| --- | --- | --- |
| 1 Einführung | Vom Code zur Konsole | JDK, JRE, JVM, javac, Bytecode, IDE |
| | Datentyp-Regal | Literale den 8 primitiven Typen zuordnen, Größen in Byte |
| | Bezeichner-TÜV | gültige Namen, Schlüsselwörter, Namenskonventionen |
| | Parse-Werkstatt | `IO.readln`, `Integer.parseInt` & Co., NumberFormatException |
| 2 Operatoren & Kontrollfluss | Ausgabe-Orakel ! | Code im Kopf ausführen: `++`, Ganzzahldivision, `%`, Strings, Casts |
| | Schleifen-Zähler ! | for, while, do-while, break, continue, verschachtelt |
| | Kurzschluss-Detektiv ! | `&&`, `\|\|`, `&`, `\|`, `^`, `!`, Nebenwirkungen |
| | Typ-Waage ! | Ergebnistyp und Wert, implizite und explizite Typumwandlung, Überlauf |
| | Switch-Weiche ! | Fall-through, break, default, Pfeil-switch, String-switch |
| 3 Algorithmen & Zahlensysteme | Bit-Schalter ! | Dezimal ↔ Binär, Nachkommastellen |
| | Hex-Tresor ! | Hexadezimal ↔ Dezimal ↔ Binär |
| | Rest-Leiter ! | Divisionsverfahren Schritt für Schritt |
| | O-Rennen ! | Komplexitätsklassen O(1) bis O(2ⁿ) |
| | Sprachen-Sortierer | Paradigmen, Compiler/Interpreter, Generationen, Syntax vs. Semantik |
| | PAP-Puzzle | Symbole und Abläufe im Programmablaufplan |
| 4 Arrays, Methoden & Rekursion | Array-Labor ! | Index, `length`, 2D-Arrays, ArrayIndexOutOfBoundsException |
| | Referenz-Detektiv ! | Referenz- vs. Wertsemantik, Übergabe an Methoden |
| | ArrayList-Werkbank ! | add, get, set, remove, size |
| | Rekursions-Turm ! | Basisfall, Aufrufkette, Rückgabewerte |
| | Such- & Sortier-Lauf ! | binäre Suche, Bubble Sort, Insertion Sort |
| | Überladungs-Weiche ! | welche überladene Methode passt? |
| 5 Objektorientierung | Klassen-Baukasten | Lückencode: class, this, new, Konstruktoren, static |
| | UML-Leser ! | Klassendiagramm, Beziehungen, Kardinalitäten |
| | Sichtbarkeits-Matrix | public, protected, private (wie auf den Folien) |
| | Static oder Objekt? ! | Klassen- vs. Instanzattribute, Zähler |
| 6 Vererbung, Interfaces & Exceptions | Polymorphie-Orakel ! | dynamisches Binden, super, Überschreiben |
| | Cast-Check ! | Upcast, Downcast, instanceof, ClassCastException |
| | Abstrakt oder Interface? | abstract class vs. interface |
| | Exception-Jäger ! | welche Exception? try/catch/finally-Ablauf, throw/throws |
| | Fehler-Finder ! | Fehlerzeile finden: Syntax-, Laufzeit- oder Logikfehler |
| 7 Git & Text-Adventure | Git-Workflow ! | Befehle, Dateizustände, Abläufe mit Branches |
| | HashMap-Labor | put, get, containsKey, entrySet; Array vs. List vs. Map |
| alle | Begriffs-Memory | Fachbegriffe und Bedeutungen paaren |
| alle | Faktencheck | Stimmt die Aussage aus der Vorlesung? |

Die Inhalte folgen dem Skript zur Vorlesung Programmieren 1 (DHBW Mannheim, 2026). Ausgabe wie dort mit `IO.println`.

## Technik

Ohne Build-Schritt: `index.html`, `style.css` (Grundstil), `code.css` (Code-Ansicht und Bausteine), `app.js` (Menü, Runden, Punkte, Ton, Bausteine wie Antwortkarten, Zahlenfeld, Lückencode, Sortierfächer, Reihenfolge, Paare) und je Kapitel eine Datei in `games/`, dazu `games/wissen.js` mit Memory und Faktencheck. Alle Grafiken sind SVG, alle Töne werden per WebAudio erzeugt. „Animationen aus“ reduziert Bewegung. Fortschritt und Rekorde werden im Browser gespeichert.

Neues Minispiel: in der passenden Datei in `games/` ein `MA.register({ id, ch, tags, name, short, how, tip, par, make })` anlegen (`tags: ['muss']` oder `['memo']`) und in `index.html` ein Symbol `g-<id>` ergänzen.

## Veröffentlichen (GitHub Pages)

Repo → *Settings* → *Pages* → *Source: Deploy from a branch* → Branch wählen, Ordner `/ (root)` → *Save*.
