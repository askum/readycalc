import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');
const scheduledDir = path.join(root, 'content/scheduled');
const doneDir = path.join(scheduledDir, 'done');

if (!fs.existsSync(scheduledDir)) {
  console.log('No scheduled directory found.');
  process.exit(0);
}
if (!fs.existsSync(doneDir)) fs.mkdirSync(doneDir, { recursive: true });

// 한국 시간 기준 오늘 날짜 (YYYY-MM-DD)
const now = new Date();
const kstDateStr = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul' }).format(now);
console.log(`[Scheduled Publisher] Current KST Date: ${kstDateStr}`);

const files = fs.readdirSync(scheduledDir).filter((file) => file.endsWith('.json'));
const readyToPublish = [];

for (const file of files) {
  const filePath = path.join(scheduledDir, file);
  try {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    if (data.publishDate && data.publishDate <= kstDateStr) {
      readyToPublish.push({ file, filePath, data });
    }
  } catch (err) {
    console.error(`Error reading ${file}:`, err);
  }
}

if (readyToPublish.length === 0) {
  console.log('No articles scheduled for publication today.');
  process.exit(0);
}

// 날짜 순 정렬
readyToPublish.sort((a, b) => a.data.publishDate.localeCompare(b.data.publishDate));

let publishedAny = false;

for (const item of readyToPublish) {
  const { file, filePath, data } = item;
  const article = data.article;
  console.log(`Publishing: ${article.title} (Date: ${data.publishDate})`);

  // 1. content/magazine-curated-${article.slug}.json 생성
  const curatedContentFile = `magazine-curated-${article.slug}.json`;
  const curatedContentPath = path.join(root, 'content', curatedContentFile);
  fs.writeFileSync(curatedContentPath, JSON.stringify({ articles: [article] }, null, 2), 'utf8');

  // 2. scripts/magazine-data.mjs 에 파일 등록
  const magDataPath = path.join(root, 'scripts/magazine-data.mjs');
  let magDataCode = fs.readFileSync(magDataPath, 'utf8');
  if (!magDataCode.includes(curatedContentFile)) {
    magDataCode = magDataCode.replace(
      /const files = \[(.*?)\];/s,
      (match, p1) => {
        const list = p1.trim();
        return `const files = [${list}, '${curatedContentFile}'];`;
      }
    );
    fs.writeFileSync(magDataPath, magDataCode, 'utf8');
  }

  // 3. scripts/audit-curated-release.mjs 내 articles.length 카운트 증가
  const auditPath = path.join(root, 'scripts/audit-curated-release.mjs');
  let auditCode = fs.readFileSync(auditPath, 'utf8');
  const countMatch = auditCode.match(/assert\.equal\(articles\.length,\s*(\d+)\);/);
  if (countMatch) {
    const nextCount = parseInt(countMatch[1], 10) + 1;
    auditCode = auditCode.replace(
      /assert\.equal\(articles\.length,\s*\d+\);/,
      `assert.equal(articles.length, ${nextCount});`
    );
    auditCode = auditCode.replace(
      /Curated release verified: 20 tools, \d+ magazine articles/,
      `Curated release verified: 20 tools, ${nextCount} magazine articles`
    );
    fs.writeFileSync(auditPath, auditCode, 'utf8');
  }

  // 4. 빌드 스크립트 순차 실행
  execSync('node scripts/generate-magazine.mjs', { cwd: root, stdio: 'inherit' });
  execSync('node scripts/sync-curated-sitemap.mjs', { cwd: root, stdio: 'inherit' });
  execSync('node scripts/sync-public-worker.mjs', { cwd: root, stdio: 'inherit' });
  execSync('node scripts/audit-curated-release.mjs', { cwd: root, stdio: 'inherit' });

  // 5. 완료된 예약 파일을 done 폴더로 이동
  fs.renameSync(filePath, path.join(doneDir, file));
  publishedAny = true;
  console.log(`Successfully published and verified: ${article.slug}`);
}

if (publishedAny && process.argv.includes('--commit')) {
  console.log('Committing and pushing published articles...');
  try {
    execSync('git add -A', { cwd: root, stdio: 'inherit' });
    execSync('git commit -m "Auto-publish scheduled magazine article"', { cwd: root, stdio: 'inherit' });
    execSync('git push origin main', { cwd: root, stdio: 'inherit' });
    console.log('Git push completed.');
  } catch (err) {
    console.error('Git commit/push error:', err);
  }
}
