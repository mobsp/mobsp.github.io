// 2026-12-24 round3-batch2：移除與 init.js 重複的 Zenith 表頭。
// 舊版 16 支 classic script 都在頂層宣告 const cacheFirst /
// fetchWithRetry，共享全域詞彙環境，第二支起全部拋
// SyntaxError（Identifier has already been declared）、整支不執行，
// 所以歷史／開發者工具按鈕從未綁定。init.js 保留一份宣告，
// 有用到的 api-client.js / utils.js 仍可取用。
document.addEventListener('DOMContentLoaded', () => {
  const urlBar = document.getElementById('url-bar');
  const viewport = document.getElementById('viewport');
  const progressBar = document.getElementById('progress-bar');

  // initialize modules (they self-init on DOMContentLoaded)
  // wire up URL bar
  if (urlBar) {
    urlBar.addEventListener('keypress', e => {
      if (e.key === 'Enter') {
        const url = loadPage(urlBar.value);
        addHistory(url);
      }
    });
  }

  // basic navigation buttons
  const back = document.getElementById('back');
  const forward = document.getElementById('forward');
  const reload = document.getElementById('reload');

  if (back) back.addEventListener('click', () => { try { viewport.contentWindow.history.back(); } catch(e) {} });
  if (forward) forward.addEventListener('click', () => { try { viewport.contentWindow.history.forward(); } catch(e) {} });
  if (reload) reload.addEventListener('click', () => { viewport.src = viewport.src; });

  // progress simulation
  viewport.addEventListener('load', () => {
    if (progressBar) { progressBar.style.width = '100%'; setTimeout(()=>progressBar.style.width='0%', 400); }
  });

  // helper functions exposed globally
  window.loadPage = function(raw, frame = viewport) {
    let url = String(raw || '').trim();
    if (!url) return '';
    if (!/^https?:\/\//.test(url) && url !== 'about:blank') url = 'https://' + url;
    if (frame) frame.src = url;
    if (progressBar) progressBar.style.width = '30%';
    return url;
  };

  // 2026-12-24 round3-batch2：舊版 typeof addHistory 永遠是 'undefined'
  //（只有 window.addHistory，沒有全域詞彙綁定），紀錄永遠寫不進去。
  window.addHistory = function(url) {
    if (!url) return;
    try { if (typeof window.addHistoryEntry === 'function') window.addHistoryEntry(url); } catch(e) {}
  };
});
