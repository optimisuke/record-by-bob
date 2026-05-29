const { chromium } = require('playwright');
const { spawn } = require('child_process');

const BASE_URL = 'http://localhost:3000';

function startServer() {
  return new Promise((resolve, reject) => {
    const proc = spawn('node', ['src/server.js'], { stdio: ['ignore', 'pipe', 'pipe'] });
    proc.stdout.on('data', (data) => {
      if (data.toString().includes('localhost:3000')) resolve(proc);
    });
    proc.stderr.on('data', (data) => console.error(data.toString()));
    proc.on('error', reject);
    setTimeout(() => reject(new Error('Server start timeout')), 5000);
  });
}

async function showSubtitle(page, text, duration = 2000) {
  await page.evaluate((subtitleText) => {
    document.getElementById('demo-subtitle')?.remove();

    const subtitle = document.createElement('div');
    subtitle.id = 'demo-subtitle';
    subtitle.textContent = subtitleText;
    subtitle.style.cssText = `
      position: fixed;
      bottom: 50px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(0, 0, 0, 0.8);
      color: white;
      padding: 15px 30px;
      border-radius: 8px;
      font-size: 24px;
      font-family: 'Arial', sans-serif;
      z-index: 10000;
      box-shadow: 0 4px 6px rgba(0,0,0,0.3);
      animation: fadeIn 0.3s ease-in;
    `;
    const style = document.createElement('style');
    style.textContent = `
      @keyframes fadeIn {
        from { opacity: 0; transform: translateX(-50%) translateY(20px); }
        to   { opacity: 1; transform: translateX(-50%) translateY(0); }
      }
    `;
    document.head.appendChild(style);
    document.body.appendChild(subtitle);
  }, text);

  await page.waitForTimeout(duration);
}

async function runDemo() {
  console.log('サーバーを起動中...');
  const server = await startServer();
  console.log('デモを開始します...');

  const browser = await chromium.launch({
    headless: false,
    slowMo: 500,
  });

  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    recordVideo: {
      dir: './videos/',
      size: { width: 1280, height: 720 },
    },
  });

  const page = await context.newPage();

  try {
    // シーン1: トップページへアクセス
    await page.goto(BASE_URL);
    await showSubtitle(page, 'Lumina Search にアクセスします', 2000);
    await page.waitForTimeout(1500);

    // シーン2: 検索ワード入力
    await showSubtitle(page, '検索ワードを入力: Playwright', 500);
    const searchBox = page.locator('input[name="q"]');
    await searchBox.fill('Playwright', { delay: 100 });
    await page.waitForTimeout(2000);

    // シーン3: 検索実行
    await showSubtitle(page, '検索を実行します', 1000);
    await searchBox.press('Enter');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // シーン4: 検索結果表示
    await showSubtitle(page, '検索結果が表示されました', 3000);
    await page.waitForTimeout(2000);

    console.log('デモが完了しました！');
  } catch (error) {
    console.error('エラーが発生しました:', error);
  } finally {
    await context.close();
    await browser.close();
    server.kill();
    console.log('ビデオは ./videos/ ディレクトリに保存されました');
  }
}

runDemo();
