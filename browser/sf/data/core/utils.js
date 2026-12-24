// 2026-12-24 round3-batch2：移除與 init.js 重複的 Zenith 表頭。
// 舊版 16 支 classic script 都在頂層宣告 const cacheFirst /
// fetchWithRetry，共享全域詞彙環境，第二支起全部拋
// SyntaxError（Identifier has already been declared）、整支不執行，
// 所以歷史／開發者工具按鈕從未綁定。init.js 保留一份宣告，
// 有用到的 api-client.js / utils.js 仍可取用。
(function(){
  function safeJSONParse(s, fallback = null) {
    try { return JSON.parse(s); } catch(e) { return fallback; }
  }

  function fetchJSON(url, opts = {}) {
    return fetchWithRetry(url, opts).then(r => r.ok ? r.json() : Promise.reject(new Error('Fetch error')));
  }

  window.SFUtils = { safeJSONParse, fetchJSON };
})();
