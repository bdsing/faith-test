'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { root, publicFiles } = require('./site-files.cjs');

const source = path.join(root, 'faith-map-v18');
const dist = path.join(root, 'dist');
const manifest = require('../package.json');

delete globalThis.FaithMapV18Data;
require('../faith-map-v18/data.js');
const koData = globalThis.FaithMapV18Data;
const koPeople = require('../faith-map-v18/people.js');

delete globalThis.FaithMapV18Data;
require('../faith-map-v18/en/data.js');
const enData = globalThis.FaithMapV18Data;
const enPeople = require('../faith-map-v18/en/people.js');

const htmlFiles = [
  'index.html', 'about.html', 'traditions.html', 'privacy.html',
  'en/index.html', 'en/about.html', 'en/traditions.html', 'en/privacy.html'
];

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function redirectSnippet() {
  return `  <script>
  (function () {
    var h = window.location.hostname;
    if (h === 'bdsing.github.io' || h === 'www.faith-testing.com') {
      var p = window.location.pathname.replace(/^\\/faith-test(?=\\/|$)/, '') || '/';
      window.location.replace('https://faith-testing.com' + p + window.location.search + window.location.hash);
    }
  })();
  </script>`;
}

function buildTraditionsHtml() {
  const toc = koData.traditions.map(tradition =>
    `<a href="#${escapeHtml(tradition.id)}">${escapeHtml(tradition.name)}</a>`
  ).join('');
  const cards = koData.traditions.map(tradition => {
    const keywords = tradition.keywords.map(keyword => `<span>${escapeHtml(keyword)}</span>`).join('');
    const figures = (koPeople.byTradition[tradition.id] || []).map(person => `<li>
      <strong>${escapeHtml(person.name)}</strong>
      <small>${escapeHtml(person.role)} · 함께 읽을 책 ${escapeHtml(person.work)}</small>
      <span>${escapeHtml(person.focus)}</span>
    </li>`).join('');
    const metaParts = [tradition.family, tradition.scope].filter(Boolean).map(escapeHtml).join(' · ');
    return `<article class="tradition-guide-card" id="${escapeHtml(tradition.id)}" style="--tradition:${escapeHtml(tradition.color)}">
      <div class="tradition-guide-head">
        <h2>${escapeHtml(tradition.name)}</h2>
        <span class="tradition-guide-meta">${metaParts}</span>
      </div>
      <div class="keyword-list">${keywords}</div>
      <div class="tradition-description">
        <p><b>소개</b>${escapeHtml(tradition.intro)}</p>
        <p><b>예배</b>${escapeHtml(tradition.worship)}</p>
        <p><b>믿음</b>${escapeHtml(tradition.belief)}</p>
      </div>
      <div class="guide-people-box">
        <h3>대표 인물과 함께 읽을 책</h3>
        <ul class="guide-people-list">${figures}</ul>
      </div>
    </article>`;
  }).join('\n      ');

  return `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f3f0e9">
  <meta name="description" content="가톨릭, 정교회, 성공회, 루터교, 장로교, 감리교, 성결교, 구세군, 오순절, 침례교 등 11개 기독교 교파의 예배·신앙 특징과 대표 인물 해설">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <title>11개 교파 해설 · 기독교 신앙 성향 TEST</title>
  <link rel="canonical" href="https://faith-testing.com/traditions.html">
  <link rel="alternate" hreflang="ko" href="https://faith-testing.com/traditions.html">
  <link rel="alternate" hreflang="en" href="https://faith-testing.com/en/traditions.html">
  <link rel="alternate" hreflang="x-default" href="https://faith-testing.com/traditions.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="기독교 신앙 성향 TEST">
  <meta property="og:title" content="11개 교파 해설 · 기독교 신앙 성향 TEST">
  <meta property="og:description" content="11개 기독교 전통의 예배와 신앙 강조점, 대표 인물과 추천 도서를 한눈에 살펴봅니다.">
  <meta property="og:url" content="https://faith-testing.com/traditions.html">
  <meta property="og:image" content="https://faith-testing.com/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
${redirectSnippet()}
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&display=swap">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
  <link rel="stylesheet" href="styles.css">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5930044324536486"
       crossorigin="anonymous"></script>
</head>
<body>
  <main id="app" class="page">
    <header class="site-header">
      <a class="site-brand" href="./">기독교 신앙 성향 TEST</a>
      <nav class="site-nav" aria-label="주요 메뉴">
        <a href="./">테스트</a>
        <a href="traditions.html" aria-current="page">11개 교파 해설</a>
        <a href="about.html">테스트 소개</a>
        <a href="privacy.html">개인정보처리방침</a>
        <span class="lang-switch" aria-label="언어 선택"><a href="traditions.html" aria-current="true">KO</a><span aria-hidden="true">/</span><a href="en/traditions.html">EN</a></span>
      </nav>
    </header>
    <article class="doc-page">
      <section class="doc-hero">
        <p class="doc-kicker">DENOMINATIONS GUIDE</p>
        <h1>11개 기독교 교파 해설</h1>
        <p>기독교 신앙 성향 TEST에서 비교하는 11개 교파 전통의 예배 분위기, 신앙의 강조점, 대표 인물과 추천 도서를 정리했습니다.</p>
        <div class="doc-toc" aria-label="교파 바로가기">${toc}</div>
        <div class="doc-cta">
          <a class="button button-primary" href="./">내 신앙 성향 테스트하기 ↗</a>
          <a class="button button-quiet" href="about.html">문항·좌표 안내 보기</a>
        </div>
      </section>
      <section class="tradition-guide-list" aria-label="교파별 상세 설명">
      ${cards}
      </section>
      <section class="doc-section">
        <h2>참고 안내</h2>
        <p>각 교파의 설명과 대표 인물 목록은 평신도 눈높이에서 전통의 핵심 흐름을 이해할 수 있도록 작성한 요약입니다. 실제 개별 교회나 세부 교단의 예배·신학 입장은 본 해설과 다를 수 있습니다.</p>
        <div class="doc-cta">
          <a class="button button-primary" href="./">31문항 테스트 시작하기 ↗</a>
        </div>
      </section>
    </article>
    <footer class="site-footer">
      <nav class="site-footer-nav" aria-label="하단 안내">
        <a href="./">테스트</a>
        <a href="traditions.html">11개 교파 해설</a>
        <a href="about.html">테스트 소개</a>
        <a href="privacy.html">개인정보처리방침</a>
        <a href="mailto:qor414681@gmail.com">문의</a>
      </nav>
      <p>문항 응답은 이 브라우저 안에서만 계산되며 서버로 전송되거나 저장되지 않습니다. 방문·시작·완료 횟수는 쿠키 없이 익명 집계되며, 광고 관련 쿠키 처리는 <a href="privacy.html">개인정보처리방침</a>을 따릅니다.</p>
    </footer>
  </main>
  <script>window.goatcounter = { path: function () { return window.location.pathname; } };</script>
  <script data-goatcounter="https://bdsing.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
</body>
</html>
`;
}

function buildEnTraditionsHtml() {
  const toc = enData.traditions.map(tradition =>
    `<a href="#${escapeHtml(tradition.id)}">${escapeHtml(tradition.name)}</a>`
  ).join('');
  const cards = enData.traditions.map(tradition => {
    const keywords = tradition.keywords.map(keyword => `<span>${escapeHtml(keyword)}</span>`).join('');
    const figures = (enPeople.byTradition[tradition.id] || []).map(person => `<li>
      <strong>${escapeHtml(person.name)}</strong>
      <small>${escapeHtml(person.role)} · Key work: ${escapeHtml(person.work)}</small>
      <span>${escapeHtml(person.focus)}</span>
    </li>`).join('');
    const metaParts = [tradition.family, tradition.scope].filter(Boolean).map(escapeHtml).join(' · ');
    return `<article class="tradition-guide-card" id="${escapeHtml(tradition.id)}" style="--tradition:${escapeHtml(tradition.color)}">
      <div class="tradition-guide-head">
        <h2>${escapeHtml(tradition.name)}</h2>
        <span class="tradition-guide-meta">${metaParts}</span>
      </div>
      <div class="keyword-list">${keywords}</div>
      <div class="tradition-description">
        <p><b>Overview</b>${escapeHtml(tradition.intro)}</p>
        <p><b>Worship</b>${escapeHtml(tradition.worship)}</p>
        <p><b>Belief</b>${escapeHtml(tradition.belief)}</p>
      </div>
      <div class="guide-people-box">
        <h3>Key Figures &amp; Essential Reading</h3>
        <ul class="guide-people-list">${figures}</ul>
      </div>
    </article>`;
  }).join('\n      ');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f3f0e9">
  <meta name="description" content="Explore 10 Catholic, Orthodox, and Protestant Christian traditions—worship style, theological convictions, key historical figures, and classic works.">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <title>10 Christian Traditions Guide · Christian Faith Orientation TEST</title>
  <link rel="canonical" href="https://faith-testing.com/en/traditions.html">
  <link rel="alternate" hreflang="ko" href="https://faith-testing.com/traditions.html">
  <link rel="alternate" hreflang="en" href="https://faith-testing.com/en/traditions.html">
  <link rel="alternate" hreflang="x-default" href="https://faith-testing.com/traditions.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Christian Faith Orientation TEST">
  <meta property="og:title" content="10 Christian Traditions Guide · Christian Faith Orientation TEST">
  <meta property="og:description" content="An accessible guide to ten historic Christian traditions, their worship, theology, and classic thinkers.">
  <meta property="og:url" content="https://faith-testing.com/en/traditions.html">
  <meta property="og:image" content="https://faith-testing.com/en/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
${redirectSnippet()}
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,600;0,6..72,700;1,6..72,400&display=swap">
  <link rel="stylesheet" href="../styles.css">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5930044324536486"
       crossorigin="anonymous"></script>
</head>
<body>
  <main id="app" class="page">
    <header class="site-header">
      <a class="site-brand" href="./">Christian Faith Orientation TEST</a>
      <nav class="site-nav" aria-label="Primary navigation">
        <a href="./">Test</a>
        <a href="traditions.html" aria-current="page">10 Traditions</a>
        <a href="about.html">About</a>
        <a href="privacy.html">Privacy</a>
        <span class="lang-switch" aria-label="Language"><a href="../traditions.html">KO</a><span aria-hidden="true">/</span><a href="traditions.html" aria-current="true">EN</a></span>
      </nav>
    </header>
    <article class="doc-page">
      <section class="doc-hero">
        <p class="doc-kicker">DENOMINATIONS GUIDE</p>
        <h1>10 Christian Traditions Guide</h1>
        <p>Compare the worship rhythm, theological emphases, representative figures, and classic works across the ten historic Christian traditions featured in the test.</p>
        <div class="doc-toc" aria-label="Jump to tradition">${toc}</div>
        <div class="doc-cta">
          <a class="button button-primary" href="./">Take the Test ↗</a>
          <a class="button button-quiet" href="about.html">Methodology &amp; Axes</a>
        </div>
      </section>
      <section class="tradition-guide-list" aria-label="Tradition summaries">
      ${cards}
      </section>
      <section class="doc-section">
        <h2>Note on Scope</h2>
        <p>These profiles offer concise introductions to major historic streams of Christianity. Individual parishes, synods, and local congregations within any tradition may emphasize distinct nuances in practice and theology.</p>
        <div class="doc-cta">
          <a class="button button-primary" href="./">Start the 31-Question Test ↗</a>
        </div>
      </section>
    </article>
    <footer class="site-footer">
      <nav class="site-footer-nav" aria-label="Footer navigation">
        <a href="./">Test</a>
        <a href="traditions.html">10 Traditions</a>
        <a href="about.html">About</a>
        <a href="privacy.html">Privacy</a>
        <a href="../traditions.html">한국어</a>
        <a href="mailto:qor414681@gmail.com">Contact</a>
      </nav>
      <p>Your quiz answers are scored locally in your browser and are never sent to or stored on any server. Anonymous visit, start, and completion counts use cookieless GoatCounter analytics; ad cookies are detailed in our <a href="privacy.html">Privacy Policy</a>.</p>
    </footer>
  </main>
  <script>window.goatcounter = { path: function () { return window.location.pathname; } };</script>
  <script data-goatcounter="https://bdsing.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
</body>
</html>
`;
}

function walkFiles(dir, prefix = '') {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let files = [];
  for (const entry of entries) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) files = files.concat(walkFiles(path.join(dir, entry.name), rel));
    else files.push(rel);
  }
  return files.sort();
}

function build() {
  fs.rmSync(dist, { recursive: true, force: true });
  fs.mkdirSync(dist, { recursive: true });
  const generated = new Set(['version.json', 'data.js', 'en/data.js', 'traditions.html', 'en/traditions.html']);
  for (const file of publicFiles.filter(name => !generated.has(name))) {
    const destPath = path.join(dist, file);
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    if (file === '.nojekyll') {
      fs.writeFileSync(destPath, '');
      continue;
    }
    const filePath = path.join(source, file);
    assert.ok(fs.existsSync(filePath), `배포 원본 파일이 없습니다: ${file}`);
    fs.copyFileSync(filePath, destPath);
  }
  fs.writeFileSync(path.join(dist, 'traditions.html'), buildTraditionsHtml());
  fs.mkdirSync(path.join(dist, 'en'), { recursive: true });
  fs.writeFileSync(path.join(dist, 'en/traditions.html'), buildEnTraditionsHtml());
  fs.writeFileSync(path.join(dist, 'data.js'),
    `globalThis.FaithMapV18Data = ${JSON.stringify(koData)};\n`);
  fs.writeFileSync(path.join(dist, 'en/data.js'),
    `globalThis.FaithMapV18Data = ${JSON.stringify(enData)};\n`);
  const version = {
    releaseVersion: manifest.version,
    questionnaireVersion: koData.version,
    questionCount: koData.questions.length,
    traditionCount: koData.traditions.length,
    generatedAt: new Date().toISOString()
  };
  fs.writeFileSync(path.join(dist, 'version.json'), JSON.stringify(version, null, 2) + '\n');
  for (const htmlFile of htmlFiles) {
    const htmlPath = path.join(dist, htmlFile);
    const htmlDir = path.dirname(htmlPath);
    const versionedHtml = fs.readFileSync(htmlPath, 'utf8').replace(/(href|src)="((?:\.\.\/)?[\w-]+\.(?:css|js))"/g, (match, attr, file) => {
      const assetPath = path.resolve(htmlDir, file);
      if (!fs.existsSync(assetPath)) return match;
      const assetHash = crypto.createHash('sha256').update(fs.readFileSync(assetPath)).digest('hex').slice(0, 10);
      return `${attr}="${file}?v=${assetHash}"`;
    });
    fs.writeFileSync(htmlPath, versionedHtml);
  }
  const actualFiles = walkFiles(dist);
  assert.deepEqual(actualFiles, publicFiles.slice().sort(), '배포 폴더에 허용된 파일만 있어야 합니다.');
  const hashes = Object.fromEntries(publicFiles.map(file => [
    file, crypto.createHash('sha256').update(fs.readFileSync(path.join(dist, file))).digest('hex')
  ]));
  fs.writeFileSync(path.join(dist, 'build-manifest.json'), JSON.stringify({ ...version, hashes }, null, 2) + '\n');
  console.log(JSON.stringify({ version: manifest.version, output: 'dist', publicFiles, researchFilesIncluded: false, clientSideScoring: true }));
}

build();
