// 2026-12-24 round3-batch2：移除與 init.js 重複的 Zenith 表頭。
// 舊版 16 支 classic script 都在頂層宣告 const cacheFirst /
// fetchWithRetry，共享全域詞彙環境，第二支起全部拋
// SyntaxError（Identifier has already been declared）、整支不執行，
// 所以歷史／開發者工具按鈕從未綁定。init.js 保留一份宣告，
// 有用到的 api-client.js / utils.js 仍可取用。
(function(){
  const root = document.documentElement;
  const body = document.body;
  const darkToggle = () => {
    const saved = localStorage.getItem('sf_theme_dark') === '1';
    body.classList.toggle('dark', saved);
    const checkbox = document.getElementById('dark-mode');
    if (checkbox) checkbox.checked = saved;
  };

  function setDark(enabled) {
    localStorage.setItem('sf_theme_dark', enabled ? '1' : '0');
    document.body.classList.toggle('dark', enabled);
  }

  document.addEventListener('DOMContentLoaded', () => {
    darkToggle();
    const checkbox = document.getElementById('dark-mode');
    if (checkbox) {
      checkbox.addEventListener('change', e => setDark(e.target.checked));
    }
  });

  window.SFTheme = { setDark };
})();
