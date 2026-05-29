const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));

const RESULTS = {
  playwright: [
    {
      title: 'Playwright: Fast and reliable end-to-end testing for modern web apps',
      url: 'playwright.dev',
      desc: 'Playwright enables reliable end-to-end testing for modern web apps. Any browser • Any platform • One API. Cross-browser, cross-language, and blazing fast.'
    },
    {
      title: 'Getting Started | Playwright',
      url: 'playwright.dev › docs › intro',
      desc: 'Install Playwright and write your first test. Learn about locators, assertions, and the auto-wait mechanism. Run tests with the Playwright CLI or VS Code extension.'
    },
    {
      title: 'microsoft/playwright — GitHub',
      url: 'github.com › microsoft › playwright',
      desc: 'Playwright is a framework for Web Testing and Automation. Supports Chromium, Firefox, and WebKit. ★ 68.4k · MIT License · TypeScript/JavaScript/Python/Java/C#'
    },
    {
      title: 'Playwright Test for VS Code — Marketplace',
      url: 'marketplace.visualstudio.com › items?itemName=ms-playwright.playwright',
      desc: 'Run and debug Playwright tests directly from VS Code. Supports breakpoints, test explorer, trace viewer, and Codegen for recording interactions.'
    },
    {
      title: 'Playwright vs Selenium vs Cypress — 2026 Comparison',
      url: 'testautomation.guide › playwright-vs-others',
      desc: 'An in-depth comparison of leading browser automation frameworks. Playwright excels in speed, cross-browser coverage, and modern async/await support.'
    },
  ]
};

function findResults(query) {
  const q = query.toLowerCase();
  for (const [key, results] of Object.entries(RESULTS)) {
    if (q.includes(key) || key.includes(q)) return results;
  }
  return [{
    title: `「${query}」の検索結果`,
    url: `lumina.example/search?q=${encodeURIComponent(query)}`,
    desc: `${query} に関する情報は見つかりませんでした。別のキーワードをお試しください。`
  }];
}

app.get('/search', (req, res) => {
  const query = req.query.q || '';
  const results = findResults(query);
  const total = (results.length * 137_000_000 + 421_000).toLocaleString();

  const items = results.map(r => `
    <div class="result">
      <div class="result-url">${r.url}</div>
      <a class="result-title" href="#">${r.title}</a>
      <div class="result-desc">${r.desc}</div>
    </div>
  `).join('');

  res.send(`<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <title>${query} - Lumina Search</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Arial, sans-serif; color: #202124; }

    header {
      display: flex;
      align-items: center;
      padding: 14px 24px;
      border-bottom: 1px solid #ebebeb;
      gap: 20px;
    }
    .logo {
      font-size: 26px;
      font-weight: 700;
      letter-spacing: -1px;
      text-decoration: none;
      white-space: nowrap;
    }
    .logo span:nth-child(1) { color: #4285F4; }
    .logo span:nth-child(2) { color: #EA4335; }
    .logo span:nth-child(3) { color: #FBBC05; }
    .logo span:nth-child(4) { color: #4285F4; }
    .logo span:nth-child(5) { color: #34A853; }
    .logo span:nth-child(6) { color: #EA4335; }

    .header-search {
      position: relative;
      flex: 1;
      max-width: 640px;
    }
    .header-search input {
      width: 100%;
      height: 44px;
      padding: 0 20px;
      border: 1px solid #dfe1e5;
      border-radius: 22px;
      font-size: 16px;
      outline: none;
      box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    }
    .header-search input:focus {
      box-shadow: 0 3px 10px rgba(0,0,0,0.15);
      border-color: transparent;
    }

    main { padding: 20px 24px 20px 180px; max-width: 800px; }

    .result-count { font-size: 13px; color: #70757a; margin-bottom: 24px; }

    .result { margin-bottom: 32px; }
    .result-url { font-size: 13px; color: #202124; margin-bottom: 3px; }
    .result-title {
      display: block;
      font-size: 20px;
      color: #1a0dab;
      text-decoration: none;
      margin-bottom: 5px;
      line-height: 1.3;
    }
    .result-title:hover { text-decoration: underline; }
    .result-desc { font-size: 14px; color: #4d5156; line-height: 1.6; }
  </style>
</head>
<body>
  <header>
    <a class="logo" href="/"><span>L</span><span>u</span><span>m</span><span>i</span><span>n</span><span>a</span></a>
    <form class="header-search" action="/search" method="get">
      <input type="text" name="q" value="${query.replace(/"/g, '&quot;')}" autocomplete="off">
    </form>
  </header>
  <main>
    <div class="result-count">約 ${total} 件（0.38 秒）</div>
    ${items}
  </main>
</body>
</html>`);
});

app.listen(PORT, () => {
  console.log(`Lumina Search running at http://localhost:${PORT}`);
});

module.exports = app;
