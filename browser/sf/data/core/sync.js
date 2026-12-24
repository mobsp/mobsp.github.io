// 2026-12-24 round3-batch2：移除與 init.js 重複的 Zenith 表頭。
// 舊版 16 支 classic script 都在頂層宣告 const cacheFirst /
// fetchWithRetry，共享全域詞彙環境，第二支起全部拋
// SyntaxError（Identifier has already been declared）、整支不執行，
// 所以歷史／開發者工具按鈕從未綁定。init.js 保留一份宣告，
// 有用到的 api-client.js / utils.js 仍可取用。
(function(){
  // lightweight simulation of sync (no external network)
  const key = 'sf_sync_v1';
  function save(payload) { localStorage.setItem(key, JSON.stringify(payload)); }
  function load() { try { return JSON.parse(localStorage.getItem(key) || '{}'); } catch(e) { return {}; } }

  document.addEventListener('DOMContentLoaded', () => {
    console.log('Sync module ready (local simulation)');
  });

  window.SFSync = { save, load };
})();
