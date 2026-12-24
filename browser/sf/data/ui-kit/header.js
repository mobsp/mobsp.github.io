// 2026-12-24 round3-batch2：移除與 init.js 重複的 Zenith 表頭。
// 舊版 16 支 classic script 都在頂層宣告 const cacheFirst /
// fetchWithRetry，共享全域詞彙環境，第二支起全部拋
// SyntaxError（Identifier has already been declared）、整支不執行，
// 所以歷史／開發者工具按鈕從未綁定。init.js 保留一份宣告，
// 有用到的 api-client.js / utils.js 仍可取用。
document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('app-header');
  if (!header) return;
  header.innerHTML = `
    <div class="header-inner" style="display:flex;align-items:center;gap:12px;padding:8px 12px;">
      <img src="data/media/logo.png" alt="Safari Clone" style="height:28px;">
      <div style="font-weight:600">Safari Clone</div>
      <div style="margin-left:auto;color:var(--muted)">模擬瀏覽器</div>
    </div>
  `;
});
