// Optional end-to-end smoke test against a locally served build:
//   python -m http.server 4173 --bind 127.0.0.1   (from repository root)
//   node scripts/e2e.mjs
import { chromium } from 'playwright-core';
import { existsSync } from 'node:fs';

const base = process.env.BASE_URL ?? 'http://127.0.0.1:4173';
const edge = '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge';
const executablePath = process.env.BROWSER_PATH ?? (existsSync(edge) ? edge : undefined);
const browser = await chromium.launch({ headless: true, executablePath });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
page.on('console', (message) => {
  if (message.type() === 'error') errors.push(`console: ${message.text()}`);
});

function assert(condition, message) {
  if (!condition) throw new Error(`FAILED: ${message}`);
  console.log(`ok  ${message}`);
}

// ------------------------------------------------------------------ home
await page.goto(`${base}/`, { waitUntil: 'networkidle' });
assert((await page.locator('h1').innerText()).includes('把 AI 工程做成'), 'home hero renders');
assert((await page.locator('#tools article').count()) === 4, 'home lists 4 tool cards');
assert((await page.locator('header').innerText()).includes('MilitAI'), 'header brand renders');
assert(!(await page.locator('header').innerText()).includes('Milit MilitAI'), 'header has no duplicated logo');

// ---------------------------------------------------------------- docrag
await page.goto(`${base}/#/tools/docrag`, { waitUntil: 'networkidle' });
await page.waitForSelector('table tbody tr');
const initialAnswer = await page.locator('section.card').first().innerText();
assert(initialAnswer.includes('最大回撤衡量'), 'docrag default answer renders');
const firstHitTitle = await page.locator('section.space-y-3 article').first().innerText();
assert(firstHitTitle.includes('最大回撤'), 'docrag default top hit is 最大回撤');
assert((await page.locator('table tbody tr').count()) === 4, 'docrag eval table has 4 configurations');
const hardRow = await page.locator('table tbody tr').nth(3).innerText();
assert(hardRow.includes('0.9167'), 'docrag live eval hybrid+rerank R@3 = 0.9167');
await page.getByRole('button', { name: '冷静期' }).click();
await page.waitForTimeout(100);
const calmTop = await page.locator('section.space-y-3 article').first().innerText();
assert(calmTop.includes('募集流程与冷静期'), 'docrag hard query without rerank top hit = 募集流程与冷静期');
await page.getByRole('button', { name: '混合 + 重排' }).click();
await page.waitForTimeout(100);
const calmTopRerank = await page.locator('section.space-y-3 article').first().innerText();
assert(calmTopRerank.includes('关联交易与投资限制'), 'docrag rerank demotes the hard query top hit (matches Python)');
await page.locator('#docrag-query').fill('TAM、SAM、SOM 分别是什么意思？');
await page.waitForTimeout(100);
const tamAnswer = await page.locator('section.card').first().innerText();
assert(tamAnswer.includes('TAM'), 'docrag query input updates results');

// -------------------------------------------------------------- portfolio
await page.goto(`${base}/#/tools/portfolio`, { waitUntil: 'networkidle' });
await page.waitForSelector('text=最优组合');
const bestCard = page.locator('section.card').filter({ hasText: '最优组合' }).first();
let weightsText = await bestCard.innerText();
assert(weightsText.includes('35.0%') && weightsText.includes('30.0%'), 'portfolio demo weights render (35% / 30%)');
const kktBefore = await bestCard.innerText();
assert(kktBefore.includes('0.0e+0'), 'portfolio KKT residual renders');
await page.getByRole('button', { name: /5 资产 · 低波动示例/ }).click();
await page.waitForTimeout(200);
weightsText = await bestCard.innerText();
assert(weightsText.includes('资产 E') && !weightsText.includes('资产 F'), 'portfolio preset switch updates assets');
assert(weightsText.includes('100.0%') || weightsText.includes('45.0%'), 'portfolio weights recompute');
await page.locator('#risk-aversion').fill('5');
await page.waitForTimeout(150);
const afterSlider = await page.locator('section.card').filter({ hasText: '数据与参数' }).innerText();
assert(afterSlider.includes('5.00'), 'portfolio risk-aversion slider updates');
assert((await page.locator('svg[role="img"]').count()) === 1, 'portfolio frontier chart renders');

// ------------------------------------------------------------ agent-guard
await page.goto(`${base}/#/tools/agent-guard`, { waitUntil: 'networkidle' });
await page.waitForTimeout(2200); // replay animation (30 events * 46 ms)
const traceCard = page.locator('section.card').filter({ hasText: '审计轨迹 trace' });
assert((await traceCard.locator('ol li').count()) === 30, 'agent-guard denied run shows 30 events');
assert((await page.locator('body').innerText()).includes('未发送（approval_denied）'), 'denied run reports approval_denied');
await page.getByRole('button', { name: '审批：通过发送' }).click();
await page.waitForTimeout(2300);
assert((await traceCard.locator('ol li').count()) === 32, 'agent-guard approved run shows 32 events');
const approvedBody = await page.locator('body').innerText();
assert(approvedBody.includes('MSG-001') && approvedBody.includes('已通过审批并发送'), 'approved run sends memo (MSG-001)');
assert(approvedBody.includes('tool_calls（含重试）'), 'usage metrics present');

// ---------------------------------------------------------------- word2md
await page.goto(`${base}/#/tools/word2md`, { waitUntil: 'networkidle' });
await page.locator('input[type=file]').setInputFiles(new URL('../public/samples/sample.docx', import.meta.url).pathname);
await page.waitForTimeout(100);
assert((await page.locator('body').innerText()).includes('sample.docx'), 'word2md accepts selected file');
await page.getByRole('button', { name: '转换为 Markdown' }).click();
await page.waitForSelector('text=转换结果', { timeout: 120000 });
const resultText = await page.locator('pre').innerText();
assert(resultText.includes('# MilitAI 示例文档') && resultText.includes('docrag'), 'word2md conversion result renders');

// ------------------------------------------------------------------ about
await page.goto(`${base}/#/about`, { waitUntil: 'networkidle' });
await page.waitForSelector('h1:has-text("关于 MilitAI")');
assert((await page.locator('h1').innerText()).includes('关于 MilitAI'), 'about page renders');

if (errors.length) {
  console.error('\nBrowser errors:\n' + errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('\nNo browser console/page errors.');
}
await browser.close();
