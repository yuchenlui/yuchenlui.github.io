(function () {
  var S = window.SITE;
  if (!S) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var ext = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 17 17 7M9 7h8v8"/></svg>';

  /* ---------- head bits ---------- */
  var p = S.profile;
  document.title = p.nameZh + ' — 研究展示';
  var md = document.createElement('meta');
  md.name = 'description';
  md.content = p.role + '。' + p.tagline;
  document.head.appendChild(md);

  /* ---------- hero ---------- */
  $('#brand-mark').textContent = p.monogram;
  $('#brand-zh').textContent = p.nameZh;
  $('#brand-en').textContent = p.brandEn || p.nameEn;
  $('#hero-zh').textContent = p.nameZh;
  $('#hero-en').textContent = p.nameEn;
  $('#hero-role').textContent = p.role;
  $('#hero-tagline').textContent = p.tagline;
  $('#hero-intro').innerHTML = p.intro.map(function (t) { return '<p class="intro">' + esc(t) + '</p>'; }).join('');
  $('#hero-kw').innerHTML = p.keywords.map(function (k) { return '<span>' + esc(k) + '</span>'; }).join('');
  $('#hero-mail').href = 'mailto:' + S.links.email;

  $('#facts').innerHTML = [
    { n: S.topics.length, b: '在研课题', s: 'Research topics' },
    { n: S.projects.length, b: '开源项目', s: 'GitHub projects' },
    { n: S.publications.length, b: '发表文章', s: 'Publications' }
  ].filter(function (f) { return f.n > 0; }).map(function (f) {
    return '<div class="fact"><div class="num">' + f.n + '</div><div class="lbl"><b>' + f.b + '</b>' + f.s + '</div></div>';
  }).join('');

  /* ---------- topics ---------- */
  $('#topics-list').innerHTML = S.topics.map(function (t) {
    var body = '';
    if (t.summary) body += '<p class="sum">' + esc(t.summary) + '</p>';
    if (t.points && t.points.length) body += '<ul>' + t.points.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    if (t.tags && t.tags.length) body += '<div class="tags">' + t.tags.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>';
    return '<article class="topic reveal' + (body ? '' : ' terse') + '">' +
      '<div class="idx">' + esc(t.index) + '</div>' +
      '<div>' +
        '<div class="head"><h3>' + esc(t.title) + '</h3>' +
          '<span class="en">' + esc(t.en || '') + '</span>' +
          (t.status ? '<span class="pill' + (t.statusType === 'dev' ? ' dev' : '') + '">' + esc(t.status) + '</span>' : '') +
        '</div>' + body +
      '</div></article>';
  }).join('');

  /* ---------- projects ---------- */
  $('#projects-list').innerHTML = S.projects.map(function (r) {
    return '<a class="proj reveal" href="' + esc(r.url) + '" target="_blank" rel="noopener">' +
      '<div class="top"><span class="dot" style="background:' + esc(r.langColor || '#888') + '"></span>' +
        '<span class="lang">' + esc(r.lang || '') + '</span>' +
        '<span class="badge">' + esc(r.badge || '') + '</span></div>' +
      '<h3>' + esc(r.name) + ext + '</h3>' +
      '<p>' + esc(r.desc) + '</p>' +
      '<div class="meta">' + esc(r.meta || '') + '</div>' +
    '</a>';
  }).join('');

  /* ---------- publications（纯文字列表，每条末尾附 PubMed / 期刊官网链接） ---------- */
  function pubHTML(d) {
    var s = '<li class="ref">';
    if (d.authors) s += '<span class="au">' + esc(d.authors) + '</span> ';
    s += '<span class="ti">' + esc(d.title || '').replace(/[.\s]+$/, '') + '.</span> ';
    s += '<span class="src">' + esc(d.journal || '') + '. ' + esc(d.year || '') + (d.detail ? ';' + esc(d.detail) : '') + '.</span>';
    if (d.status) s += ' <span class="st">' + esc(d.status) + '</span>';
    var lk = [];
    if (d.pmid) {
      lk.push('<a class="plink" href="https://pubmed.ncbi.nlm.nih.gov/' + esc(d.pmid) + '/" target="_blank" rel="noopener" title="PubMed">PubMed</a>');
    } else if (d.url) {
      lk.push('<a class="plink" href="' + esc(d.url) + '" target="_blank" rel="noopener" title="期刊官网">期刊官网</a>');
    }
    if (d.doi) {
      var dlab = d.pmid || d.url ? 'DOI' : '期刊官网';
      lk.push('<a class="plink" href="https://doi.org/' + esc(d.doi) + '" target="_blank" rel="noopener" title="DOI">' + dlab + '</a>');
    }
    if (lk.length) s += ' <span class="lk">' + lk.join(' · ') + '</span>';
    s += '</li>';
    return s;
  }
  var L = S.links;
  var pubBox = $('#pub-box');
  if (S.publications && S.publications.length) {
    pubBox.innerHTML = '<ol class="refs">' + S.publications.map(pubHTML).join('') + '</ol>' +
      (S.publicationsNote ? '<p class="refs-note">' + esc(S.publicationsNote) + '</p>' : '');
  } else {
    var cards = [
      { k: 'ResearchGate', v: 'Yuchen Liu', h: L.researchgate },
      { k: 'Google Scholar', v: L.email, h: L.scholar },
      { k: 'GitHub', v: 'yuchenlui', h: L.github },
      { k: 'Email', v: L.email, h: 'mailto:' + L.email }
    ].filter(function (c) { return c.h; });
    pubBox.innerHTML = '<div class="pub-empty reveal">' +
      '<div class="l"><div class="lead">论文清单整理中</div><p>' + esc(S.publicationsNote || '') + '</p></div>' +
      '<div class="r">' + cards.map(function (c) {
        return '<a href="' + esc(c.h) + '"' + (/^https?:/.test(c.h) ? ' target="_blank" rel="noopener"' : '') + '>' +
          '<div class="n"><span class="k">' + esc(c.k) + '</span><i></i></div>' +
          '<div class="v">' + esc(c.v) + '</div></a>';
      }).join('') + '</div></div>';
  }

  /* ---------- contact ---------- */
  var rows = [
    { k: 'Email', v: L.email, h: 'mailto:' + L.email },
    { k: 'ResearchGate', v: 'Yuchen Liu', h: L.researchgate },
    { k: 'Google Scholar', v: L.email, h: L.scholar },
    { k: 'GitHub', v: '@yuchenlui', h: L.github },
    { k: 'ORCID', v: L.orcid, h: L.orcid ? 'https://orcid.org/' + L.orcid : '' }
  ].filter(function (r) { return r.h; });
  $('#contact-mail').textContent = L.email;
  $('#contact-mail').href = 'mailto:' + L.email;
  $('#contact-rows').innerHTML = rows.map(function (r) {
    return '<div><dt>' + esc(r.k) + '</dt><dd><a href="' + esc(r.h) + '"' + (/^https?:/.test(r.h) ? ' target="_blank" rel="noopener"' : '') + '>' + esc(r.v) + '</a></dd></div>';
  }).join('');
  $('#foot-year').textContent = new Date().getFullYear();

  /* ---------- nav state / reveal ---------- */
  var bar = $('.topbar');
  var onScroll = function () { bar.classList.toggle('scrolled', window.scrollY > 8); };
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  var secs = [].slice.call(document.querySelectorAll('section[id]'));
  var navs = [].slice.call(document.querySelectorAll('nav.links a'));
  var setActive = function () {
    var y = window.scrollY + 140, cur = '';
    secs.forEach(function (s) { if (s.offsetTop <= y) cur = s.id; });
    navs.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + cur); });
  };
  setActive(); window.addEventListener('scroll', setActive, { passive: true });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e, i) { if (e.isIntersecting) { e.target.style.transitionDelay = Math.min(i * 60, 180) + 'ms'; e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    [].slice.call(document.querySelectorAll('.reveal')).forEach(function (el) { io.observe(el); });
  } else {
    [].slice.call(document.querySelectorAll('.reveal')).forEach(function (el) { el.classList.add('in'); });
  }
})();
