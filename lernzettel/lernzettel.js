/* Lernzettel: macht aus LERNZETTEL (Markdown, siehe inhalt.js) lesbare Seiten, Beispielfragen und Karteikarten. */
(function () {
  'use strict';
  var MA = window.MA, U = MA.U, C = MA.C, $ = U.$;

  /* ---------- Markdown (nur was der Lernzettel braucht) ---------- */
  function inline(s) {
    return s.split(/(`[^`]+`)/).map(function (p) {
      if (/^`[^`]+`$/.test(p)) return C.i(p.slice(1, -1).replace(/\\\|/g, '|'));
      return U.esc(p.replace(/\\([^\w\s])/g, '$1')).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    }).join('');
  }
  function cells(l) { return l.replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(function (c) { return inline(c.trim()); }); }
  function blocks(lines) {
    var out = '', i = 0, m;
    while (i < lines.length) {
      var l = lines[i];
      if (!l.trim()) { i++; continue; }
      if ((m = /^### (.*)/.exec(l))) { out += '<h3>' + inline(m[1]) + '</h3>'; i++; continue; }
      if (/^```/.test(l)) {
        var code = []; i++;
        while (!/^```/.test(lines[i])) code.push(lines[i++]);
        i++; out += C.block(code, { nums: false }); continue;
      }
      if (/^\|/.test(l)) {
        var head = cells(l), rows = []; i += 2;
        while (i < lines.length && /^\|/.test(lines[i])) rows.push(cells(lines[i++]));
        out += '<div class="lz-tab"><table><thead><tr><th>' + head.join('</th><th>') + '</th></tr></thead><tbody>' +
          rows.map(function (r) { return '<tr><td>' + r.join('</td><td>') + '</td></tr>'; }).join('') + '</tbody></table></div>';
        continue;
      }
      if ((m = /^(- |\d+\. )/.exec(l))) {
        var tag = m[1] === '- ' ? 'ul' : 'ol', re = tag === 'ul' ? /^- (.*)/ : /^\d+\. (.*)/, it;
        out += '<' + tag + '>';
        while (i < lines.length && (it = re.exec(lines[i]))) { out += '<li>' + inline(it[1]) + '</li>'; i++; }
        out += '</' + tag + '>'; continue;
      }
      out += '<p>' + inline(l) + '</p>'; i++;
    }
    return out;
  }

  /* ---------- Aufteilen: Einleitung, Stoffseiten, Fragen ---------- */
  var ICO = ['basis', 'fluss', 'algo', 'arrays', 'oop', 'erben', 'git', 'git'];
  var parts = window.LERNZETTEL.split(/\n(?=## )/);
  var intro = parts.shift().split('\n').slice(1).join('\n').trim();
  var quizIntro = '', groups = [], pages = [];
  parts.forEach(function (p) {
    var lines = p.split('\n'), title = lines.shift().slice(3), m = /^(.*?)(?: \((Folien? .*)\))?$/.exec(title);
    if (/^Beispielfragen/.test(title)) {
      quizIntro = lines.filter(function (l) { return l.trim(); })[0];
      lines.join('\n').split(/\n(?=### )/).slice(1).forEach(function (g) {
        var gl = g.split('\n'), qs = [];
        var gt = gl.shift().slice(4);
        gl.forEach(function (l) {
          if (/^- /.test(l)) qs.push({ key: l.slice(2), q: inline(l.slice(2)), a: '' });
          else if (l.trim()) qs[qs.length - 1].a += '<p>' + inline(l.trim()) + '</p>';
        });
        groups.push({ title: gt, qs: qs });
      });
      return;
    }
    var k = /^Kapitel (\d+)/.exec(title), ch = k ? ICO[k[1] - 1] : null;
    pages.push({ title: m[1], folien: m[2] || '', ch: ch, html: blocks(lines) });
  });
  var QUIZ = pages.length;
  var all = groups.reduce(function (a, g) { return a.concat(g.qs); }, []);

  MA.lern = { intro: intro, pages: pages, groups: groups, quizIntro: quizIntro, inline: inline, start: start };

  /* ---------- Anzeige ---------- */
  var cur = 0;
  function known() { var s = MA.store.d; return (s.lern = s.lern || {}); }
  function countKnown(qs) { var k = known(); return qs.filter(function (q) { return k[q.key]; }).length; }
  function syncMenu() {
    $('#lzCount').textContent = all.length;
    var n = countKnown(all);
    $('#lzKnown').textContent = n ? n + ' von ' + all.length + ' gewusst' : '';
  }
  function chapter(id) { return MA.chapters.filter(function (c) { return c.id === id; })[0]; }
  function color(ch) { var c = chapter(ch) || { c1: '#9ff5c9', c2: '#16b6a0' }; return '--c1:' + c.c1 + ';--c2:' + c.c2; }
  function navButtons(i) {
    function b(j, cls, back) {
      var t = j === QUIZ ? 'Beispielfragen' : pages[j].title;
      return '<button class="btn ' + cls + '" type="button" data-lern="' + (j === QUIZ ? 'fragen' : j) + '">' + (back ? U.icon('i-next', 'lz-back') : '') + '<span>' + U.esc(t) + '</span>' + (back ? '' : U.icon('i-next')) + '</button>';
    }
    return '<nav class="lz-nav" aria-label="Blättern">' + (i > 0 ? b(i - 1, 'ghost', true) : '') + (i < QUIZ ? b(i + 1, 'primary') : '') + '</nav>';
  }
  function head(icon, small, title, ch) {
    return '<header class="lz-head" style="' + color(ch) + '"><span class="ch-ico">' + U.icon(icon) + '</span><div>' + (small ? '<small>' + U.esc(small) + '</small>' : '') + '<h2>' + U.esc(title) + '</h2></div></header>';
  }
  function paint(html) {
    $('#lzPick').value = cur === QUIZ ? 'fragen' : String(cur);
    $('#lzBody').innerHTML = html;
    MA.show('learn');
  }
  function renderPage(i) {
    var p = pages[i], c = chapter(p.ch);
    paint(head(p.ch ? 'c-' + p.ch : 'i-book', p.folien, p.title, p.ch) +
      (i === 0 ? '<p class="note">' + inline(intro) + '</p>' : '') +
      '<article class="lz-text">' + p.html + '</article>' +
      (c ? '<button class="btn ghost lz-play" type="button" data-mode="ch-' + c.id + '">' + U.icon('i-play') + '<span>Passende Minispiele spielen</span></button>' : '') + navButtons(i));
  }
  function renderQuiz() {
    paint(head('i-brain', countKnown(all) + ' von ' + all.length + ' gewusst', 'Beispielfragen zum Üben') +
      '<p class="note">' + inline(quizIntro) + '</p>' +
      '<button class="btn primary big lz-play" type="button" data-cards="all">' + U.icon('i-play') + '<span>Alle als Karteikarten</span></button>' +
      groups.map(function (g, gi) {
        return '<section class="lz-group"><div class="lz-gh"><h3>' + U.esc(g.title) + '</h3><button class="btn ghost small" type="button" data-cards="' + gi + '">' + U.icon('i-brain') + '<span>Karteikarten</span></button></div>' +
          g.qs.map(function (q) { return '<details class="lz-q"><summary><span>' + q.q + '</span>' + U.icon('i-down', 'chev') + '</summary><div class="lz-a">' + q.a + '</div></details>'; }).join('') + '</section>';
      }).join('') + navButtons(QUIZ));
  }

  /* ---------- Karteikarten: Nicht Gewusstes kommt wieder ans Ende ---------- */
  function cards(which) {
    var set = which === 'all' ? all : groups[which].qs;
    var queue = U.shuffle(set.slice()), right = 0, k = known();
    function next() {
      if (!queue.length) {
        paint(head('i-check', set.length + ' Fragen', 'Alle Karten gewusst') +
          '<p class="note">Beim ersten Versuch gewusst: ' + right + ' von ' + set.length + '.</p>' +
          '<nav class="lz-nav"><button class="btn ghost" type="button" data-lern="fragen"><span>Zur Fragenliste</span></button><button class="btn primary" type="button" data-cards="' + which + '">' + U.icon('i-restart') + '<span>Noch einmal</span></button></nav>');
        return;
      }
      var q = queue[0];
      paint('<p class="lz-left" role="status">Noch ' + queue.length + (queue.length === 1 ? ' Karte' : ' Karten') + '</p>' +
        '<section class="lz-card"><span class="fact-k">Frage</span><div class="lz-cq">' + q.q + '</div><div class="lz-ca" hidden><span class="fact-k">Antwort</span>' + q.a + '</div></section>' +
        '<div class="lz-nav"><button class="btn primary" type="button" data-turn>Antwort zeigen</button>' +
        '<button class="btn ghost" type="button" data-no hidden>' + U.icon('i-restart') + '<span>Nochmal</span></button><button class="btn primary" type="button" data-yes hidden>' + U.icon('i-check') + '<span>Gewusst</span></button></div>' +
        '<button class="btn ghost small lz-play" type="button" data-lern="fragen">Karteikarten beenden</button>');
      var b = $('#lzBody');
      $('[data-turn]', b).focus();
      $('[data-turn]', b).onclick = function () {
        this.hidden = true; $('.lz-ca', b).hidden = $('[data-no]', b).hidden = $('[data-yes]', b).hidden = false;
        $('[data-yes]', b).focus();
      };
      $('[data-yes]', b).onclick = function () { queue.shift(); if (!q.seen) right++; k[q.key] = 1; MA.store.save(); next(); };
      $('[data-no]', b).onclick = function () { queue.push(queue.shift()); q.seen = true; delete k[q.key]; MA.store.save(); next(); };
    }
    set.forEach(function (q) { q.seen = false; });
    next();
  }

  /* ---------- Navigation über die Adresse, damit „Zurück“ am Handy funktioniert ---------- */
  function route() {
    var m = /^#lernzettel\/(\d+|fragen)$/.exec(location.hash);
    if (m) {
      if (!$('#play').hidden) return;
      cur = m[1] === 'fragen' ? QUIZ : Math.min(+m[1], QUIZ - 1);
      if (cur === QUIZ) renderQuiz(); else renderPage(cur);
    } else if (!$('#learn').hidden) { syncMenu(); MA.show('menu'); }
  }
  function go(to) {
    var h = '#lernzettel/' + to;
    if (location.hash === h) route(); else location.hash = h;
  }
  function start() {
    syncMenu();
    $('#lzPick').innerHTML = pages.map(function (p, i) { return '<option value="' + i + '">' + U.esc(p.title) + '</option>'; }).join('') + '<option value="fragen">Beispielfragen zum Üben</option>';
    $('#lzPick').addEventListener('change', function () { go(this.value); });
    /* In der Fangphase: Beim Start eines Spiels die Lernzettel-Adresse entfernen */
    document.addEventListener('click', function (e) {
      if (e.target.closest('#learn [data-mode]')) history.replaceState(null, '', location.pathname + location.search);
    }, true);
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-lern]'); if (t) { go(t.dataset.lern); return; }
      var c = e.target.closest('[data-cards]'); if (c) { cards(c.dataset.cards); return; }
      if (e.target.closest('[data-lern-home]')) { history.pushState(null, '', location.pathname + location.search); route(); }
    });
    window.addEventListener('hashchange', route);
    window.addEventListener('popstate', route);
    route();
  }
})();
