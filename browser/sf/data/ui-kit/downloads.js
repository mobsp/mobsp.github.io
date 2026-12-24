// 2026-12-24 round3-batch2：移除與 init.js 重複的 Zenith 表頭。
// 舊版 16 支 classic script 都在頂層宣告 const cacheFirst /
// fetchWithRetry，共享全域詞彙環境，第二支起全部拋
// SyntaxError（Identifier has already been declared）、整支不執行，
// 所以歷史／開發者工具按鈕從未綁定。init.js 保留一份宣告，
// 有用到的 api-client.js / utils.js 仍可取用。
(function(){
  function initDownloads() {
    const btn = document.getElementById('downloads-btn');
    const modal = document.getElementById('downloads-modal');
    const list = document.getElementById('download-list');
    const close = document.getElementById('close-downloads');

    if (!btn) return;
    btn.addEventListener('click', () => {
      // simulate a download entry
      const li = document.createElement('li');
      li.textContent = '檔案下載中...';
      list.appendChild(li);
      modal.classList.remove('hidden');
      setTimeout(() => { li.textContent = '檔案下載完成'; }, 2500);
    });

    if (close) close.addEventListener('click', () => modal.classList.add('hidden'));
  }

  document.addEventListener('DOMContentLoaded', initDownloads);
  window.SFDownloads = { initDownloads };
})();
