'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { spawnSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
require('../faith-map-v18/data.js');
const data = globalThis.FaithMapV18Data;

function run(file) {
  const result = spawnSync(process.execPath, [file], { cwd: root, encoding: 'utf8', windowsHide: true });
  if (result.status !== 0) {
    process.stderr.write(result.stdout || '');
    process.stderr.write(result.stderr || '');
    process.exit(result.status || 1);
  }
  process.stdout.write(result.stdout);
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

run('scripts/test-v18.cjs');
run('scripts/build-site-v18.cjs');
const dist = path.join(root, 'dist');
const expected = [
  '.nojekyll',
  'CNAME',
  'about.html',
  'ads.txt',
  'app.js',
  'build-manifest.json',
  'data.js',
  'en/about.html',
  'en/data.js',
  'en/index.html',
  'en/og-image.png',
  'en/people.js',
  'en/privacy.html',
  'en/traditions.html',
  'index.html',
  'og-image.png',
  'people.js',
  'privacy.html',
  'robots.txt',
  'score.js',
  'share.js',
  'sitemap.xml',
  'styles.css',
  'traditions.html',
  'version.json'
];
if (JSON.stringify(walkFiles(dist)) !== JSON.stringify(expected)) {
  throw new Error('배포 파일 허용 목록이 예상과 다릅니다.');
}
const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
for (const file of ['styles.css', 'data.js', 'score.js', 'people.js', 'share.js', 'app.js']) {
  if (!new RegExp(`"${file.replace(".", "\\.")}(\\?v=[0-9a-f]{10})?"`).test(html)) throw new Error(`사이트 진입점에서 ${file} 파일을 참조하지 않습니다.`);
}
const enHtml = fs.readFileSync(path.join(dist, 'en/index.html'), 'utf8');
for (const file of ['../styles.css', 'data.js', '../score.js', 'people.js', '../share.js', '../app.js']) {
  if (!new RegExp(`"${file.replace(".", "\\.").replace("/", "\\/")}(\\?v=[0-9a-f]{10})?"`).test(enHtml)) throw new Error(`영문 진입점에서 ${file} 파일을 참조하지 않습니다.`);
}
for (const file of ['app.js', 'data.js', 'score.js', 'people.js', 'share.js', 'en/data.js', 'en/people.js']) {
  new vm.Script(fs.readFileSync(path.join(dist, file), 'utf8'), { filename: file });
}
const publicContext = {};
vm.createContext(publicContext);
vm.runInContext(fs.readFileSync(path.join(dist, 'data.js'), 'utf8'), publicContext);
const publicData = JSON.parse(JSON.stringify(publicContext.FaithMapV18Data));
if (JSON.stringify(publicData.questions) !== JSON.stringify(data.questions)) {
  throw new Error('정적 호스팅에 필요한 채점 기준이 공개 데이터에 포함되지 않았습니다.');
}
if (fs.readFileSync(path.join(dist, 'CNAME'), 'utf8').trim() !== 'faith-testing.com') {
  throw new Error('CNAME 파일이 faith-testing.com으로 설정되지 않았습니다.');
}
if (fs.readFileSync(path.join(dist, 'ads.txt'), 'utf8').trim() !== 'google.com, pub-5930044324536486, DIRECT, f08c47fec0942fa0') {
  throw new Error('ads.txt 파일이 올바르게 설정되지 않았습니다.');
}
if (fs.statSync(path.join(dist, 'og-image.png')).size <= 5000 || fs.statSync(path.join(dist, 'en/og-image.png')).size <= 5000) {
  throw new Error('og-image.png 파일 크기가 너무 작습니다.');
}
for (const htmlFile of ['index.html', 'traditions.html', 'about.html', 'privacy.html', 'en/index.html', 'en/traditions.html', 'en/about.html', 'en/privacy.html']) {
  const content = fs.readFileSync(path.join(dist, htmlFile), 'utf8');
  const isEnFile = htmlFile.startsWith('en/');
  if (!content.includes('</html>') || !content.includes('name="viewport"')) {
    throw new Error(`배포 HTML 문서 구조가 올바르지 않습니다: ${htmlFile}`);
  }
  if (!/(?:\.\.\/)?styles\.css\?v=[0-9a-f]{10}"/.test(content)) {
    throw new Error(`스타일시트 버전 해시가 누락되었습니다: ${htmlFile}`);
  }
  if (!content.includes('https://faith-testing.com/') || !content.includes('bdsing.github.io')) {
    throw new Error(`도메인 정규화 또는 리다이렉트 설정이 누락되었습니다: ${htmlFile}`);
  }
  if (!content.includes('https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5930044324536486')) {
    throw new Error(`Google AdSense 스크립트가 누락되었습니다: ${htmlFile}`);
  }
  if (!content.includes('hreflang="ko"') || !content.includes('hreflang="en"')) {
    throw new Error(`hreflang 메타 태그가 누락되었습니다: ${htmlFile}`);
  }
  if (!content.includes(isEnFile ? 'https://faith-testing.com/en/og-image.png' : 'https://faith-testing.com/og-image.png')) {
    throw new Error(`OG 이미지 메타 태그가 누락되었습니다: ${htmlFile}`);
  }
}
const traditionsHtml = fs.readFileSync(path.join(dist, 'traditions.html'), 'utf8');
for (const tradition of data.traditions) {
  if (!traditionsHtml.includes(tradition.name)) {
    throw new Error(`교파 해설 페이지에 교파 이름이 누락되었습니다: ${tradition.name}`);
  }
}
delete globalThis.FaithMapV18Data;
require('../faith-map-v18/en/data.js');
const enData = globalThis.FaithMapV18Data;
if (enData.traditions.length !== 10) {
  throw new Error(`English edition must have 10 traditions, got ${enData.traditions.length}`);
}
const enTraditionsHtml = fs.readFileSync(path.join(dist, 'en/traditions.html'), 'utf8');
for (const tradition of enData.traditions) {
  if (!enTraditionsHtml.includes(tradition.name)) {
    throw new Error(`English traditions page is missing tradition name: ${tradition.name}`);
  }
}
for (const htmlFile of ['en/index.html', 'en/traditions.html', 'en/about.html', 'en/privacy.html']) {
  const enContent = fs.readFileSync(path.join(dist, htmlFile), 'utf8');
  for (const stale of ['11 Traditions', '11 historic', 'Presbyterian (Mainline)', 'Presbyterian (Confessional)']) {
    if (enContent.includes(stale)) {
      throw new Error(`English HTML still contains stale wording "${stale}" in ${htmlFile}`);
    }
  }
}
const privacyHtml = fs.readFileSync(path.join(dist, 'privacy.html'), 'utf8');
if (!privacyHtml.includes('Google') || !privacyHtml.includes('쿠키')) {
  throw new Error('개인정보처리방침에 Google 광고 및 쿠키 안내가 누락되었습니다.');
}
const sitemapXml = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
for (const loc of [
  'https://faith-testing.com/',
  'https://faith-testing.com/traditions.html',
  'https://faith-testing.com/about.html',
  'https://faith-testing.com/privacy.html',
  'https://faith-testing.com/en/',
  'https://faith-testing.com/en/traditions.html',
  'https://faith-testing.com/en/about.html',
  'https://faith-testing.com/en/privacy.html'
]) {
  if (!sitemapXml.includes(`<loc>${loc}</loc>`)) {
    throw new Error(`sitemap.xml에 경로가 누락되었습니다: ${loc}`);
  }
}
const version = JSON.parse(fs.readFileSync(path.join(dist, 'version.json'), 'utf8'));
if (version.questionCount !== 31 || version.traditionCount !== 11) throw new Error('빌드 메타데이터 범위가 잘못되었습니다.');
console.log(JSON.stringify({
  releaseFiles: expected.length,
  scriptSyntax: 'passed',
  sourceCorpusInBundle: false,
  comparisonCriteriaInStaticBundle: true,
  clientScoring: 'configured'
}));
