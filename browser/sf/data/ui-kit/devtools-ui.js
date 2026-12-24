// 2026-12-24 round3-batch2：移除與 init.js 重複的 Zenith 表頭。
// 舊版 16 支 classic script 都在頂層宣告 const cacheFirst /
// fetchWithRetry，共享全域詞彙環境，第二支起全部拋
// SyntaxError（Identifier has already been declared）、整支不執行，
// 所以歷史／開發者工具按鈕從未綁定。init.js 保留一份宣告，
// 有用到的 api-client.js / utils.js 仍可取用。
(function(){
  function initDevTools() {
    const devBtn = document.getElementById('devtools-btn');
    const devModal = document.getElementById('devtools-modal');
    const consoleOutput = document.getElementById('console-output');
    const close = document.getElementById('close-devtools');

    if (consoleOutput && !consoleOutput.textContent) consoleOutput.textContent = '模擬主控台已就緒：下方顯示模擬器內部的 console 訊息。\n';
    if (devBtn) devBtn.addEventListener('click', () => devModal.classList.remove('hidden'));
    if (close) close.addEventListener('click', () => devModal.classList.add('hidden'));

    // capture console.log
    const oldLog = console.log;
    console.log = function(...args) {
      oldLog.apply(console, args);
      if (consoleOutput) consoleOutput.textContent += args.map(a => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' ') + '\n';
    };
  }

  document.addEventListener('DOMContentLoaded', initDevTools);
  window.SFDevTools = { initDevTools };
})();
