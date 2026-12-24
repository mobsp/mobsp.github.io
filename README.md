# 🌌 莫比空間 · Mobsp Space

> 資源整合與數位服務入口網 — 無前端框架的多頁靜態網站，部署於 GitHub Pages。
>
> - **網站**：https://mobsp.qzz.io/
> - **儲存庫**：https://github.com/mobsp/mobsp.github.io
> - **技術**：純 HTML / CSS / JS，無 React / Vue / Angular，無建置工具；資料來自靜態 JSON、localStorage 與外部 API（GitHub API、Supabase）

## 規模（2026-12-24 重新驗證）

| 指標 | 數值 |
| --- | --- |
| 檔案總數 | 477 個（64 個目錄，工作樹 8.4 MiB） |
| HTML / JS / CSS | 123 / 50 / 8 個檔案，合計 58,816 行 |
| 部落格文章 | 38 篇（`blog/p/list/`，索引見 `articles.json`） |
| 工具庫 | 16 個工具（`tol/`，清單見 `tol/tolist.json`） |
| GitHub Actions | 13 個工作流程（`.github/workflows/`） |
| SVG 圖示 | 196 個（`assets/icon/svg/`） |

> 數字來源：2026-12-24 全面技術盤點（`workspace/goals/website-development/files/莫比空間完整檢視報告-2026-12-24.md`）。
> 舊版 README 宣稱的「250+ 檔、35 篇文章、13 個工具、5 個工作流程」皆已過時，以上表為準。

## 目錄結構摘要

| 目錄 / 檔案 | 內容 |
| --- | --- |
| `index.html` | 首頁主應用（PWA 入口、卡片輪播、跑馬燈） |
| `blog/` | 部落格：`index.html`＋`p/list/` 38 篇文章 |
| `tol/` | 工具庫，16 個工具子目錄 |
| `music/` | 音樂頻道（25 首，`music/data/music.json`） |
| `shorts/` | 短影音播放器 |
| `wiki/` | 官方支援百科（FAQ，`data/wiki-info.json`） |
| `setting/` | 設定中心 |
| `app/` | Nexus Sync 同步服務 |
| `svg-editor/` | 線上 SVG 編輯器 |
| `file-list/` | 檔案清單瀏覽器 |
| `HackMD/` | HackMD 文學閱讀器（含獨立 `sw.js`、`manifest.json`） |
| `beta/` | 測試版本區（測試頁，不對搜尋引擎開放，見 `robots.txt`） |
| `assets/brand/` | 品牌圖（Logo、標題圖、背景圖） |
| `assets/icon/svg/` | SVG 圖示庫 |
| `data/` | 核心數據配置（`config.json`、`home-cardslider-config.json` 等） |
| `scripts/` | 維護腳本（含 `master-optimizer-final.js`，見已知問題） |
| `manifest.json`、`sw.js` | PWA 設定與 Service Worker |
| `articles.json` | 文章索引（38 筆，與磁碟 38 檔一一對應） |
| `sitemap.xml`、`robots.txt`、`CNAME` | SEO 與自訂網域（`mobsp.qzz.io`） |

## 子系統連結

- 部落格：https://mobsp.qzz.io/blog/
- 工具庫：https://mobsp.qzz.io/tol/
- 音樂頻道：https://mobsp.qzz.io/music/
- Shorts：https://mobsp.qzz.io/shorts/
- Wiki 百科：https://mobsp.qzz.io/wiki/
- 設定：https://mobsp.qzz.io/setting/
- Nexus Sync：https://mobsp.qzz.io/app/
- SVG 編輯器：https://mobsp.qzz.io/svg-editor/
- HackMD 閱讀器：https://mobsp.qzz.io/HackMD/

## 部署方式

GitHub Pages：推送至 `main` 分支即部署（自訂網域 `mobsp.qzz.io`，見 `CNAME`）。
13 個 GitHub Actions 工作流程負責自動同步、索引生成等維護；多數工作流程有 `contents: write` 權限，會自動 commit 回推 main。

本地預覽：

```bash
git clone https://github.com/mobsp/mobsp.github.io.git
cd mobsp.github.io
python -m http.server 8000
# 訪問 http://localhost:8000
```

## 已知問題摘要與修復狀態（截至 2026-12-24）

| 問題 | 狀態 |
| --- | --- |
| 佔位網域 `your-supreme-site.com` 污染 67 個檔案（源頭 `scripts/master-optimizer-final.js`，另注入損壞的 unpkg Web Vitals import 124 次） | ✅ 已修復（2026-12-24，P0 批次） |
| PWA 圖示缺失：`/icons/icon-192.png` 被 71 個檔案引用但 `icons/` 目錄不存在 | ✅ 已修復（2026-12-24，P0 批次） |
| `sw.js` 快取不存在的 `./shots/`（實際目錄為 `shorts/`） | ✅ 已修復（2026-12-24，P0 批次） |
| `generate-index.js` 已損毀（Python 本體被前置 JS，兩種執行器都跑不動） | ✅ 已修復（2026-12-24，P0 批次） |
| 首頁開場遮罩 `#fake-splash` 可能卡在 LOADING...（2026-12-21/22 實測重現；解除條件為純計時，卡住機制未確診） | ⏳ P0 候選，待決定是否列入修復 |
| GitHub Actions 自 2026-10-01 後零執行；每小時排程的同步流程已被 GitHub 以閒置為由停用；2026-11-29 上傳未上線 | ⚠️ 未確診，需授權查執行日誌 |
| 首頁 `index.html` 明文內嵌一組 Supabase 金鑰（2026-12-24 重新驗證：無法證實為有效的 service_role 金鑰） | ⏸️ 依決定暫不處理 |
| `beta/` 測試頁混入正式站 | ✅ 已隔離：`robots.txt` 加 `Disallow: /beta/`（2026-12-24，P2 批次；目錄保留） |
| `HackMD/sw.js` 語法錯誤（陣列缺逗號）、快取不存在的 `marked.js` | ✅ 已修復（2026-12-24，P2 批次） |
| 首頁卡片設定檔 `data/home-cardslider-config.json` 90 張圖片引用全數 404 | ✅ 已修復：改指現有品牌圖（2026-12-24，P2 批次） |
| `articles.json` 文章網址使用舊網域 `mobsp.github.io` | ✅ 已修復：統一為 `mobsp.qzz.io`（2026-12-24，P2 批次） |

> 修復前備份：tag / 分支 `backup-2026-12-24-before-fix`。詳細盤點見 2026-12-24 完整檢視報告。

## 其他 README 檔案的關係

本儲存庫根目錄另有三份舊版 README，本文件為合併後的唯一正本：

- **`README2.md`** — HTML 檔案對照清單（96 筆）。內容與本文件重疊，但其中連結使用已失效的佔位網域 `mobsp-`，不可直接採用。由協調者決定是否刪除。
- **`README3.md`** — 與舊版 README.md 結構重複的檔案清單。**注意：其中文章清單（Vue.js、iOS UI 等 35 篇）與品牌資源清單（icon-fav.ico、banner-main.jpg 等 28 項）經核對皆為虛構，磁碟上不存在這些檔案；宣稱「由 auto-index.py 及 GitHub Actions 自動維護」亦與 Actions 自 10 月 1 日停擺的事實不符。** 由協調者決定是否刪除。
- **`README4.md`** — 以導覽面板形式整理的資源索引，含主題設定、場景導航與工作流程說明（新增文章、工具開發、設計資源更新、內容管理四條流程）；但統計數據停留在 2026-07-03（42 檔、26 篇文章），且多處 GitHub 連結缺儲存庫名稱。由協調者決定是否刪除或保留為導覽補充。

---

*最後更新：2026-12-24（P2 清理批次）*
