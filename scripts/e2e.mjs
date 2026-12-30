// Optional end-to-end smoke test against a locally served build:
//   pnpm build && pnpm preview --host 127.0.0.1 --port 4173
//   pnpm e2e
import { chromium } from 'playwright-core';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const base = process.env.BASE_URL ?? 'http://127.0.0.1:4173';
const edge = '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge';
const executablePath = process.env.BROWSER_PATH ?? (existsSync(edge) ? edge : undefined);
const browser = await chromium.launch({ headless: true, executablePath });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
const remoteConversions = [];
page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
page.on('console', (message) => {
  if (message.type() === 'error') errors.push(`console: ${message.text()}`);
});
page.on('request', (request) => {
  if (request.url().includes('word2md-online.onrender.com')) remoteConversions.push(request.url());
});

function assert(condition, message) {
  if (!condition) throw new Error(`FAILED: ${message}`);
  console.log(`ok  ${message}`);
}

// ------------------------------------------------------------------ home
await page.goto(`${base}/`, { waitUntil: 'networkidle' });
const homeTitle = await page.title();
assert(homeTitle.includes('Militate against the odds'), 'home title uses new brand line');
assert((await page.evaluate(() => document.documentElement.lang)) === 'en', 'default language is English');
assert(
  (await page.locator('link[rel="icon"][href="/assets/brand/favicon.svg"]').count()) === 1,
  'new brand favicon is linked'
);
const headerWordmark = await page.locator('header img[alt="Milit"]').getAttribute('src');
assert(
  /\/assets\/brand\/militai-wordmark(?:-light)?\.svg$/.test(headerWordmark ?? ''),
  'header uses a theme-appropriate Milit wordmark'
);
assert(!(await page.locator('header').innerText()).includes('Writing'), 'top writing entry is removed in English');
assert((await page.locator('h1').innerText()).includes('Militate against'), 'home hero renders new positioning');
assert((await page.locator('.project-slide').count()) === 8, 'home carousel contains all 8 projects');
assert((await page.locator('.project-slide.is-active').innerText()).includes('Any2MD'), 'carousel starts on Any2MD');

// ---------------------------------------------------------- language switch
const languageToggle = page.locator('header .lang-toggle').first();
await languageToggle.click();
await page.waitForTimeout(250);
assert(
  (await page.evaluate(() => document.documentElement.lang)) === 'zh-CN',
  'language switch sets html lang to zh-CN'
);
assert((await page.locator('header').innerText()).includes('首页'), 'language switch localizes navigation to Chinese');
assert(!(await page.locator('header').innerText()).includes('写作'), 'top writing entry is removed in Chinese');
assert((await page.locator('body').innerText()).includes('项目矩阵'), 'language switch localizes the home content');
await languageToggle.click();
await page.waitForTimeout(250);
assert((await page.evaluate(() => document.documentElement.lang)) === 'en', 'language switch returns to English');
assert(
  (await page.locator('body').innerText()).includes('Project Matrix'),
  'English content returns after toggling back'
);

await page.getByRole('button', { name: 'Next project' }).click();
await page.waitForTimeout(700);
assert(
  (await page.locator('.project-slide.is-active').innerText()).includes('docrag'),
  'carousel next button advances active slide'
);
await page.locator('.project-slide.is-active a').click();
await page.waitForURL('**/projects/docrag');
await page.waitForSelector('h1:has-text("docrag")');
assert((await page.locator('h1').innerText()) === 'docrag', 'clicking active card opens project detail');

// --------------------------------------------------------------- legacy
await page.goto(`${base}/#/tools/docrag`, { waitUntil: 'networkidle' });
await page.waitForURL('**/projects/docrag');
await page.waitForSelector('h1:has-text("docrag")');
assert((await page.locator('h1').innerText()) === 'docrag', 'legacy hash route redirects to new project path');

// ---------------------------------------------------------------- docrag
await page.waitForSelector('table tbody tr');
const initialAnswer = await page.locator('section.card').first().innerText();
assert(initialAnswer.includes('最大回撤衡量'), 'docrag default answer renders');
const firstHitTitle = await page.locator('section.space-y-3 article').first().innerText();
assert(firstHitTitle.includes('最大回撤'), 'docrag default top hit is 最大回撤');
assert((await page.locator('table tbody tr').count()) === 4, 'docrag eval table has 4 configurations');
const hardRow = await page.locator('table tbody tr').nth(3).innerText();
assert(hardRow.includes('0.9167'), 'docrag live eval hybrid+rerank R@3 = 0.9167');
await page.getByRole('button', { name: 'Cooling-off period' }).click();
await page.waitForTimeout(100);
const calmTop = await page.locator('section.space-y-3 article').first().innerText();
assert(calmTop.includes('募集流程与冷静期'), 'docrag hard query without rerank top hit = 募集流程与冷静期');
await page.getByRole('button', { name: 'Hybrid + rerank' }).click();
await page.waitForTimeout(100);
const calmTopRerank = await page.locator('section.space-y-3 article').first().innerText();
assert(calmTopRerank.includes('关联交易与投资限制'), 'docrag rerank demotes the hard query top hit (matches Python)');
await page.locator('#docrag-query').fill('TAM、SAM、SOM 分别是什么意思？');
await page.waitForTimeout(100);
const tamAnswer = await page.locator('section.card').first().innerText();
assert(tamAnswer.includes('TAM'), 'docrag query input updates results');

// -------------------------------------------------------------- portfolio
await page.goto(`${base}/projects/invest-opt-engine`, { waitUntil: 'networkidle' });
await page.waitForSelector('text=Optimal portfolio');
const bestCard = page.locator('section.card').filter({ hasText: 'Optimal portfolio' }).first();
let weightsText = await bestCard.innerText();
assert(weightsText.includes('35.0%') && weightsText.includes('30.0%'), 'portfolio demo weights render (35% / 30%)');
assert(weightsText.includes('0.0e+0'), 'portfolio KKT residual renders');
await page.getByRole('button', { name: /5 assets · low-volatility sample/ }).click();
await page.waitForTimeout(200);
weightsText = await bestCard.innerText();
assert(weightsText.includes('Asset E') && !weightsText.includes('Asset F'), 'portfolio preset switch updates assets');
assert(weightsText.includes('100.0%') || weightsText.includes('45.0%'), 'portfolio weights recompute');
await page.locator('#risk-aversion').fill('5');
await page.waitForTimeout(150);
const afterSlider = await page.locator('section.card').filter({ hasText: 'Data & parameters' }).innerText();
assert(afterSlider.includes('5.00'), 'portfolio risk-aversion slider updates');
assert((await page.locator('svg[role="img"]').count()) === 1, 'portfolio frontier chart renders');

// ------------------------------------------------------------ agent-guard
await page.goto(`${base}/projects/agent-guard`, { waitUntil: 'networkidle' });
await page.waitForTimeout(2200); // replay animation (30 events * 46 ms)
const traceCard = page.locator('section.card').filter({ hasText: 'Audit trace' });
assert((await traceCard.locator('ol li').count()) === 30, 'agent-guard denied run shows 30 events');
assert(
  (await page.locator('body').innerText()).includes('not sent (approval_denied)'),
  'denied run reports approval_denied'
);
await page.getByRole('button', { name: 'Approval: approve send' }).click();
await page.waitForTimeout(2300);
assert((await traceCard.locator('ol li').count()) === 32, 'agent-guard approved run shows 32 events');
const approvedBody = await page.locator('body').innerText();
assert(
  approvedBody.includes('MSG-001') && approvedBody.includes('sent after approval'),
  'approved run sends memo (MSG-001)'
);
assert(approvedBody.includes('tool_calls (incl. retries)'), 'usage metrics present');

// ---------------------------------------------------------------- any2md
await page.goto(`${base}/projects/any2md`, { waitUntil: 'networkidle' });
assert(
  (await page.locator('body').innerText()).includes('Files are processed only in this browser'),
  'any2md explains browser-local conversion'
);
await page
  .locator('input[type=file]')
  .setInputFiles(fileURLToPath(new URL('../public/samples/sample.docx', import.meta.url)));
await page.waitForTimeout(100);
assert((await page.locator('body').innerText()).includes('sample.docx'), 'any2md accepts selected file');
await page.getByRole('button', { name: 'Convert to Markdown' }).click();
await page.waitForSelector('text=Conversion result', { timeout: 30000 });
const resultText = await page.locator('pre').innerText();
assert(
  resultText.includes('# MilitAI 示例文档') && resultText.includes('docrag'),
  'any2md DOCX conversion result renders'
);
assert(resultText.includes('| 模块 |'), 'any2md DOCX tables convert to Markdown tables');
assert(remoteConversions.length === 0, 'any2md no longer calls the Render conversion service');

// ---------------------------------------------------------- benchmark lab
await page.goto(`${base}/projects/ai-prod-bench`, { waitUntil: 'networkidle' });
await page.getByRole('tab', { name: 'RAG' }).click();
assert(
  (await page.locator('body').innerText()).includes('95% CI [0.035, 0.110]'),
  'benchmark tabs switch to RAG results'
);

// -------------------------------------------------------------- project index
await page.goto(`${base}/projects`, { waitUntil: 'networkidle' });
assert((await page.locator('main a[href^="/projects/"]').count()) >= 8, 'project index links all projects');
await page.getByRole('button', { name: /BUILDING/ }).click();
await page.waitForTimeout(400);
assert(
  (await page.locator('main a[href^="/projects/"]').count()) === 1,
  'project index filter narrows to one building project'
);

// ------------------------------------------------------------------ about
await page.goto(`${base}/about`, { waitUntil: 'networkidle' });
await page.waitForSelector('h1:has-text("Build in the open")');
assert((await page.locator('h1').innerText()).includes('Build in the open'), 'about page renders');
assert(
  (await page.locator('body').innerText()).includes('Open-source maintainer'),
  'about page shows maintainer status'
);
assert(
  !(await page.locator('body').innerText()).includes('Open to: Full-Stack AI Engineer'),
  'about page no longer carries job-seeking copy'
);
const aboutLayout = await page.evaluate(() => {
  const section = Array.from(document.querySelectorAll('main section')).find((el) =>
    el.textContent?.includes('FOUNDER / MAINTAINER')
  );
  if (!section) return null;
  const left = section.children[0];
  const right = section.children[1];
  const rightCards = Array.from(right.children);
  const rect = (el) => el.getBoundingClientRect();
  const scrollables = Array.from(section.querySelectorAll('.scroll-thin'));
  return {
    leftBottom: rect(left).bottom,
    rightBottom: rect(right).bottom,
    rightCardBottoms: rightCards.map((el) => rect(el).bottom),
    scrollableCount: scrollables.filter((el) => el.scrollHeight > el.clientHeight + 1).length,
  };
});
assert(
  aboutLayout && Math.abs(aboutLayout.leftBottom - aboutLayout.rightBottom) <= 1,
  'about right column aligns with founder card'
);
assert(
  aboutLayout &&
    aboutLayout.rightCardBottoms.length >= 2 &&
    Math.abs(aboutLayout.rightCardBottoms.at(-1) - aboutLayout.rightBottom) <= 1,
  'about right cards fill the column and align at the bottom'
);
assert(aboutLayout && aboutLayout.scrollableCount >= 1, 'about detail cards are internally scrollable');

// ------------------------------------------------------------------ theme
const autoCtx = await browser.newContext({ viewport: { width: 1280, height: 900 }, colorScheme: 'light' });
const autoPage = await autoCtx.newPage();
await autoPage.goto(`${base}/`, { waitUntil: 'networkidle' });
assert(
  (await autoPage.evaluate(() => document.documentElement.dataset.theme)) === 'light',
  'theme defaults to the system light preference'
);
assert(
  (await autoPage.evaluate(() => localStorage.getItem('militai.theme'))) === null,
  'system-derived theme is not persisted as a manual choice'
);
await autoPage.emulateMedia({ colorScheme: 'dark' });
await autoPage.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
assert(
  (await autoPage.evaluate(() => localStorage.getItem('militai.theme'))) === null,
  'system theme changes follow while no manual choice exists'
);
await autoPage.locator('header nav .theme-toggle').click();
await autoPage.waitForFunction(() => document.documentElement.dataset.theme === 'light');
assert(
  (await autoPage.evaluate(() => localStorage.getItem('militai.theme'))) === 'light',
  'manual theme switch is stored'
);
await autoPage.reload({ waitUntil: 'networkidle' });
assert(
  (await autoPage.evaluate(() => document.documentElement.dataset.theme)) === 'light',
  'manual theme choice survives reload'
);
await autoPage.emulateMedia({ colorScheme: 'light' });
await autoPage.waitForTimeout(150);
await autoPage.emulateMedia({ colorScheme: 'dark' });
await autoPage.waitForTimeout(150);
assert(
  (await autoPage.evaluate(() => document.documentElement.dataset.theme)) === 'light',
  'manual theme choice ignores later system changes'
);
await autoPage.evaluate(() => localStorage.setItem('militai.theme', 'sepia'));
await autoPage.reload({ waitUntil: 'networkidle' });
assert(
  (await autoPage.evaluate(() => document.documentElement.dataset.theme)) === 'dark',
  'invalid stored theme falls back to the system preference'
);
await autoCtx.close();

const mobileThemeCtx = await browser.newContext({ viewport: { width: 320, height: 800 }, colorScheme: 'light' });
const mobileThemePage = await mobileThemeCtx.newPage();
await mobileThemePage.goto(`${base}/`, { waitUntil: 'networkidle' });
await mobileThemePage.getByRole('button', { name: /MENU|菜单/ }).click();
assert(await mobileThemePage.locator('#mobile-nav .theme-toggle').isVisible(), 'mobile menu exposes theme toggle');
await mobileThemePage.locator('#mobile-nav .theme-toggle').click();
assert(
  (await mobileThemePage.evaluate(() => document.documentElement.dataset.theme)) === 'dark',
  'mobile theme toggle switches the theme'
);
assert(
  await mobileThemePage.evaluate(() => document.documentElement.scrollWidth === document.documentElement.clientWidth),
  'mobile theme control does not overflow the 320px viewport'
);
await mobileThemeCtx.close();

const bootCtx = await browser.newContext({ colorScheme: 'light' });
const bootPage = await bootCtx.newPage();
await bootPage.route('**/assets/app/index-*.js', async (route) => {
  await new Promise((resolve) => setTimeout(resolve, 1200));
  await route.continue();
});
const bootNavigation = bootPage.goto(`${base}/`, { waitUntil: 'commit' });
await bootPage.waitForFunction(
  () => document.documentElement?.dataset.theme === 'light' && document.querySelector('#app')?.childElementCount === 0
);
const bootState = await bootPage.evaluate(() => ({
  theme: document.documentElement.dataset.theme,
  background: getComputedStyle(document.documentElement).backgroundColor,
}));
assert(
  bootState.theme === 'light' && bootState.background === 'rgb(231, 228, 222)',
  'first paint receives the resolved theme before Vue mounts'
);
await bootNavigation;
await bootCtx.close();

if (errors.length) {
  console.error('\nBrowser errors:\n' + errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('\nNo browser console/page errors.');
}
await browser.close();
