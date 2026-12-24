// 2026-12-24 round3-batch2：移除與 init.js 重複的 Zenith 表頭。
// 舊版 16 支 classic script 都在頂層宣告 const cacheFirst /
// fetchWithRetry，共享全域詞彙環境，第二支起全部拋
// SyntaxError（Identifier has already been declared）、整支不執行，
// 所以歷史／開發者工具按鈕從未綁定。init.js 保留一份宣告，
// 有用到的 api-client.js / utils.js 仍可取用。
(function(){
  document.addEventListener('DOMContentLoaded', () => {
    // simulate cookie management (note: do not store secrets)
    try { document.cookie = "sf_demo=1; path=/"; } catch(e) {}

    const viewport = document.getElementById('viewport');
    if (viewport) {
      viewport.addEventListener('error', () => {
        console.warn('iframe load error (possible CORS or blocked content)');
      });
    }

    console.log('Security module initialized (simulation)');
  });

  window.SFSecurity = {};
})();
