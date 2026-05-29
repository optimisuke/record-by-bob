# AGENTS.md

このリポジトリで Claude Code が作業する際のガイド。

## スクリプト

### 動画 → GIF 変換

```bash
./scripts/to-gif.sh <input> [width] [fps]
```

| 引数 | デフォルト | 説明 |
|------|-----------|------|
| input | 必須 | 動画ファイルパス（.mov / .webm / .mp4 など） |
| width | 640 | 出力幅 px |
| fps | 10 | フレームレート |

出力ファイルは入力と同じディレクトリ・同じ名前で `.gif` 拡張子。

```bash
# 例
./scripts/to-gif.sh videos/demo.webm
./scripts/to-gif.sh "画面収録 2026-05-28 10.25.11.mov" 800 15
```

依存: `ffmpeg`（`brew install ffmpeg`）

---

## デモサイト（Lumina Search）

Google 風のローカル検索サイト。Playwright デモ撮影用。

### ファイル構成

| ファイル | 役割 |
|---------|------|
| `src/server.js` | Express サーバー。`/` でトップ、`/search?q=` で結果ページを返す |
| `src/public/index.html` | 検索トップページ |
| `src/google-demo.js` | Playwright デモスクリプト（サーバー自動起動・終了込み） |

### 起動方法

```bash
# デモ動画を録画しながら実行（推奨）
npm run demo

# サーバー単体で確認したい場合
npm run server
# → http://localhost:3000 をブラウザで開く
```

`npm run demo` は `server.js` を子プロセスとして起動し、デモ終了後に自動で落とす。  
録画は `./videos/` に webm で保存される。GIF 化は `./scripts/to-gif.sh` を使う。

### 検索結果データの追加

`src/server.js` の `RESULTS` オブジェクトにキーワード（小文字）と結果配列を追加するだけ。  
部分一致で検索されるので `playwright` で `play` にも引っかかる。

```js
const RESULTS = {
  playwright: [ ... ],
  newkeyword: [     // ← ここに追加
    { title: '...', url: '...', desc: '...' }
  ]
};
```
