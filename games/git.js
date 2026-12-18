/* Kapitel 7 – Git und Text-Adventure: Git-Befehle, Dateizustände, HashMap */
(function () {
  'use strict';
  var MA = window.MA, U = MA.U, W = MA.W, C = MA.C;
  var c = C.i;
  var I = '    ';

  function choiceQ(host, x, q, right, wrongs, next, note, cols) {
    if (q) W.q(host, q);
    W.choice(host, x, U.shuffle([{ html: right, ok: true }].concat(wrongs.map(function (w) { return { html: w }; }))), { onOk: next, note: note, cols: cols || 1 });
  }

  /* =============== Git-Workflow =============== */
  var CMDS = [
    { cmd: 'git init', does: 'Neues Repository anlegen (versteckter Ordner .git)' },
    { cmd: 'git clone <url>', does: 'Bestehendes Repository vom Server kopieren' },
    { cmd: 'git add <datei>', does: 'Änderung für den nächsten Commit vormerken (Staging)' },
    { cmd: 'git commit -m "..."', does: 'Schnappschuss der vorgemerkten Änderungen speichern' },
    { cmd: 'git push', does: 'Lokale Commits auf den Server hochladen' },
    { cmd: 'git pull', does: 'Änderungen vom Server herunterladen' },
    { cmd: 'git branch <name>', does: 'Neuen Branch erstellen' },
    { cmd: 'git switch <name>', does: 'Auf einen anderen Branch wechseln' },
    { cmd: 'git merge <name>', does: 'Anderen Branch in den aktuellen zusammenführen' },
    { cmd: 'git reset <datei>', does: 'Datei wieder aus dem Staging nehmen' },
    { cmd: 'git config --global user.name "..."', does: 'Namen für alle Commits festlegen' }
  ];
  var STATES = ['Untracked', 'Unmodified', 'Modified', 'Staged', 'Repository'];
  var TRANS = [
    { from: 'Untracked', act: c('git add neu.txt'), to: 'Staged', n: 'Eine neue Datei ist zuerst Untracked. git add nimmt sie ins Staging.' },
    { from: 'Unmodified', act: 'Datei bearbeiten', to: 'Modified', n: 'Wer eine versionierte Datei ändert, macht sie Modified.' },
    { from: 'Modified', act: c('git add Main.java'), to: 'Staged', n: 'git add merkt die Änderung für den nächsten Commit vor.' },
    { from: 'Staged', act: c('git reset Main.java'), to: 'Modified', n: 'git reset nimmt die Datei aus dem Staging, die Änderung bleibt erhalten.' },
    { from: 'Staged', act: c('git commit -m "Fix"'), to: 'Repository', n: 'git commit speichert die vorgemerkten Änderungen im lokalen Repository.' },
    { from: 'Unmodified', act: 'Datei löschen oder ' + c('git rm'), to: 'Untracked', n: 'Laut Folie: Löschen oder git rm nimmt die Datei aus der Versionsverwaltung.' }
  ];
  var FLOWS = [
    { q: 'Neues Projekt lokal anlegen und das erste Mal sichern:', s: ['git init', 'git add .', 'git commit -m "Initial commit"'], trap: 'git pull' },
    { q: 'Projekt von GitHub holen, eine Datei ändern und hochladen:', s: ['git clone <url>', 'git add README.md', 'git commit -m "Update README"', 'git push'], trap: 'git init' },
    { q: 'Feature auf eigenem Branch bauen und in main übernehmen:', s: ['git branch feature-1', 'git switch feature-1', 'git commit -m "feat: ..."', 'git switch main', 'git merge feature-1'], trap: 'git clone <url>' },
    { q: 'Vor dem Arbeiten den neuesten Stand holen, dann eigene Änderung teilen:', s: ['git pull', 'git add .', 'git commit -m "..."', 'git push'], trap: 'git reset <datei>' }
  ];
  var GFACT = [
    { q: 'Wer hat Git entwickelt, und wann?', a: 'Linus Torvalds, 2005', w: ['GitHub Inc., 2008', 'Microsoft, 2015', 'James Gosling, 1995'], n: 'Git: 2005, Linus Torvalds. Java: James Gosling (Sun), 1995.' },
    { q: 'Was für ein Versionsverwaltungssystem ist Git?', a: 'Verteilt: lokal und auf einem zentralen Server', w: ['Nur lokal', 'Nur zentral auf einem Server', 'Ein Cloud-Speicher wie Dropbox'], n: 'Verteilt = Datenbank lokal und auf dem Server.' },
    { q: 'Wie hängen Git und GitHub zusammen?', a: 'GitHub ist ein Hosting-Dienst für Git-Repositories', w: ['GitHub ist der neue Name von Git', 'Git ist ein Plugin von GitHub', 'Ohne GitHub funktioniert Git nicht'], n: 'Git ≠ GitHub. Andere Hoster: GitLab, Bitbucket.' },
    { q: 'Was ist ein Commit?', a: 'Ein Schnappschuss mit Autor, Datum, Nachricht und Verweis auf den Vorgänger', w: ['Eine Kopie des Repositories auf dem Server', 'Ein neuer Branch', 'Eine lokale Arbeitskopie'], n: 'Commit = Schnappschuss + Metadaten + Referenz auf den vorherigen Commit.' },
    { q: 'Was ist die Working Copy?', a: 'Die lokale Kopie, in der man Dateien bearbeitet', w: ['Die Liste aller Commits', 'Der Server mit dem Repository', 'Der versteckte Ordner .git'], n: 'History = Liste aller Commits. Working Copy = lokal bearbeitbare Kopie.' }
  ];
  MA.register({
    id: 'gitflow', ch: 'git', tags: ['memo', 'muss'], name: 'Git-Workflow', short: 'add, commit, push, Branches, Zustände', par: 60,
    how: 'Ordne Git-Befehle zu, verfolge den Zustand einer Datei und bringe Befehle in die richtige Reihenfolge.',
    tip: '<b>Zustände:</b> Untracked → Unmodified → Modified → Staged → Repository (lokal) → push → Remote<br>' +
      c('git config --global user.name "…"') + ' / ' + c('user.email') + '<br>' +
      c('git init') + ' neues Repo (.git) · ' + c('git clone <url>') + ' vom Server<br>' +
      c('git add <datei>') + ' / ' + c('git add .') + ' vormerken · ' + c('git reset <datei>') + ' zurücknehmen<br>' +
      c('git commit -m "…"') + ' Schnappschuss · ' + c('git push') + ' hoch · ' + c('git pull') + ' runter<br>' +
      c('git branch x') + ' erstellen · ' + c('git switch x') + ' wechseln · ' + c('git merge x') + ' x in aktuellen Branch<br>' +
      'Git: verteilt, 2005, Linus Torvalds. GitHub = Hosting für Git.',
    make: function (board, level, x) {
      var steps = [];
      // 1) Befehl ↔ Wirkung
      steps.push(function (host, next) {
        W.q(host, 'Welcher Befehl macht was?');
        W.pairs(host, x, U.sample(CMDS, level === 1 ? 4 : 5).map(function (k) { return [c(k.cmd), k.does, '<b>' + U.esc(k.cmd) + '</b>: ' + k.does]; }), { onOk: next });
      });
      // 2) Zustandsübergang
      U.sample(TRANS, level === 3 ? 2 : 1).forEach(function (t) {
        steps.push(function (host, next) {
          W.q(host, 'Datei ist <b>' + t.from + '</b>. Nach „' + t.act + '“ ist sie …');
          W.choice(host, x, STATES.filter(function (s) { return s !== t.from; }).map(function (s) { return { html: s, ok: s === t.to }; }), { onOk: next, note: t.n, cols: 2 });
        });
      });
      // 3) Reihenfolge
      if (level >= 2) {
        var f = level === 2 ? U.pick(FLOWS.slice(0, 2)) : U.pick(FLOWS.slice(2));
        steps.push(function (host, next) {
          W.q(host, f.q);
          W.order(host, x, f.s.map(function (s) { return c(s); }), { onOk: next, trap: level === 3 ? [c(f.trap)] : null, note: f.s.join(' → ') });
        });
      }
      // 4) Grundbegriff
      var g = U.pick(GFACT);
      steps.push(function (host, next) { choiceQ(host, x, g.q, g.a, g.w, next, g.n); });
      W.steps(board, x, steps);
    }
  });

  /* =============== HashMap-Labor =============== */
  var KEYS = [['"north"', '"RoomA"'], ['"south"', '"RoomB"'], ['"east"', '"RoomC"'], ['"west"', '"RoomD"']];
  function simMap(ops) {
    var m = [], out = [];
    function idx(k) { for (var i = 0; i < m.length; i++) if (m[i][0] === k) return i; return -1; }
    ops.forEach(function (o) {
      var i = idx(o[1]);
      if (o[0] === 'put') { if (i >= 0) m[i][1] = o[2]; else m.push([o[1], o[2]]); }
      else if (o[0] === 'remove') { if (i >= 0) m.splice(i, 1); }
      else if (o[0] === 'get') out.push(i >= 0 ? m[i][1].replace(/"/g, '') : 'null');
      else if (o[0] === 'containsKey') out.push(i >= 0 ? 'true' : 'false');
      else if (o[0] === 'size') out.push(String(m.length));
      else if (o[0] === 'isEmpty') out.push(m.length ? 'false' : 'true');
    });
    return out;
  }
  function opLine(o) {
    if (o[0] === 'put') return 'exits.put(' + o[1] + ', ' + o[2] + ');';
    if (o[0] === 'remove') return 'exits.remove(' + o[1] + ');';
    if (o[0] === 'size' || o[0] === 'isEmpty') return 'IO.println(exits.' + o[0] + '());';
    return 'IO.println(exits.' + o[0] + '(' + o[1] + '));';
  }
  function makeOps(level) {
    var ks = U.sample(KEYS, 3), ops = [];
    ops.push(['put', ks[0][0], ks[0][1]]);
    ops.push(['put', ks[1][0], ks[1][1]]);
    if (level >= 2) ops.push(['put', ks[0][0], ks[2][1]]);          // überschreiben
    if (level >= 3) ops.push(['remove', ks[1][0]]);
    var q = U.pick([['get', ks[0][0]], ['get', ks[1][0]], ['containsKey', ks[1][0]], ['size'], ['get', ks[2][0]]]);
    if (level === 1 && q[0] === 'get' && q[1] === ks[2][0]) q = ['size'];
    ops.push(q);
    return ops;
  }
  var HFUN = [
    ['put(k, v)', 'Eintrag hinzufügen oder Wert überschreiben'],
    ['get(k)', 'Wert zum Schlüssel abrufen (sonst null)'],
    ['containsKey(k)', 'Prüfen, ob der Schlüssel existiert'],
    ['remove(k)', 'Eintrag löschen'],
    ['keySet()', 'Alle Schlüssel'],
    ['values()', 'Alle Werte'],
    ['size()', 'Anzahl der Einträge'],
    ['isEmpty()', 'Prüfen, ob die Map leer ist']
  ];
  var STRUCT = [
    { html: 'Feste Länge, Zugriff über Index', bin: 'arr' },
    { html: c('int[] noten = new int[5];'), bin: 'arr' },
    { html: 'Wächst dynamisch, Zugriff über Index', bin: 'list' },
    { html: c('list.add("A");'), bin: 'list' },
    { html: 'Zugriff über Schlüssel, z. B. Richtung → Raum', bin: 'map' },
    { html: c('exits.put("north", roomA);'), bin: 'map' },
    { html: 'Ø O(1) Zugriff über den Schlüssel', bin: 'map' },
    { html: c('.length') + ' gibt die Größe', bin: 'arr' },
    { html: c('.size()') + ' bei Liste mit Index', bin: 'list' }
  ];
  MA.register({
    id: 'hashmap', ch: 'git', tags: ['memo'], name: 'HashMap-Labor', short: 'put, get, containsKey, Array vs List vs Map', par: 60,
    how: 'Ordne Methoden zu, sortiere Datenstrukturen und sag voraus, was der Code ausgibt.',
    tip: '<b>HashMap</b> = Schlüssel → Wert, Zugriff Ø O(1).<br>' + c('HashMap<String, Room> exits = new HashMap<>();') + '<br>' +
      c('put(k, v)') + ' hinzufügen (gleicher Schlüssel überschreibt) · ' + c('get(k)') + ' Wert oder null · ' + c('containsKey(k)') + ' · ' + c('remove(k)') + '<br>' +
      c('keySet()') + ' Schlüssel · ' + c('values()') + ' Werte · ' + c('size()') + ' · ' + c('isEmpty()') + '<br>' +
      'Durchlaufen: ' + c('for (Map.Entry<String, Room> e : exits.entrySet())') + ' mit ' + c('e.getKey()') + ', ' + c('e.getValue()') + '<br>' +
      '<b>Array</b> feste Länge, Index · <b>List</b> dynamisch, Index · <b>Map</b> über Schlüssel',
    make: function (board, level, x) {
      var steps = [];
      if (level === 1) {
        steps.push(function (host, next) {
          W.q(host, 'Welche HashMap-Methode macht was?');
          W.pairs(host, x, U.sample(HFUN, 4).map(function (h) { return [c(h[0]), h[1]]; }), { onOk: next });
        });
      } else {
        steps.push(function (host, next) {
          W.q(host, 'Array, List oder HashMap?');
          W.sort(host, x, U.sample(STRUCT, level === 2 ? 5 : 7), [{ id: 'arr', label: 'Array' }, { id: 'list', label: 'List' }, { id: 'map', label: 'HashMap' }], { onOk: next });
        });
      }
      var ops = makeOps(level), outs = simMap(ops), ans = outs[outs.length - 1];
      steps.push(function (host, next) {
        W.q(host, 'Was gibt die letzte Zeile aus?');
        host.insertAdjacentHTML('beforeend', C.block(['HashMap<String, String> exits = new HashMap<>();'].concat(ops.map(opLine)), { nums: true }));
        var cand = ['RoomA', 'RoomB', 'RoomC', 'null', 'true', 'false', '1', '2', '3'];
        var wr = U.shuffle(cand.filter(function (v) { return v !== ans; })).slice(0, 3);
        W.choice(host, x, U.shuffle([ans].concat(wr)).map(function (v) { return { html: '<pre class="ocard">' + v + '</pre>', ok: v === ans }; }), { onOk: next, cols: 2, cls: 'outs', note: 'put mit gleichem Schlüssel überschreibt den Wert. get auf fehlenden Schlüssel liefert null. remove löscht den Eintrag.' });
      });
      if (level === 3) {
        steps.push(function (host, next) {
          W.q(host, 'Ergänze die Schleife über alle Einträge.');
          W.cloze(host, x, ['for (Map.Entry<String, Room> e : exits.▢()) {', I + 'String dir = e.▢();', I + 'Room room = e.▢();', I + 'IO.println(dir + " → " + room.getName());', '}'],
            ['entrySet', 'getKey', 'getValue'], ['keySet', 'values', 'get', 'size'], { onOk: next, note: 'entrySet() liefert alle Paare, jedes Entry hat getKey() und getValue().' });
        });
      }
      W.steps(board, x, steps);
    }
  });
})();
