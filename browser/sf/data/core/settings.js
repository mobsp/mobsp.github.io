// 2026-12-24 round3-batch2：移除與 init.js 重複的 Zenith 表頭。
// 舊版 16 支 classic script 都在頂層宣告 const cacheFirst /
// fetchWithRetry，共享全域詞彙環境，第二支起全部拋
// SyntaxError（Identifier has already been declared）、整支不執行，
// 所以歷史／開發者工具按鈕從未綁定。init.js 保留一份宣告，
// 有用到的 api-client.js / utils.js 仍可取用。
(function(){
  const key = 'sf_settings_v1';
  const defaults = { privateMode: false, showSSL: true };

  function load() {
    try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(defaults)); } catch(e) { return defaults; }
  }

  function save(obj) {
    localStorage.setItem(key, JSON.stringify(obj));
  }

  document.addEventListener('DOMContentLoaded', () => {
    const settingsBtn = document.getElementById('settings-btn');
    const modal = document.getElementById('settings-modal');
    const close = document.getElementById('close-settings');
    const privateMode = document.getElementById('private-mode');
    const sslLock = document.getElementById('ssl-lock');

    const s = load();
    if (privateMode) privateMode.checked = !!s.privateMode;
    if (sslLock) sslLock.checked = !!s.showSSL;

    if (settingsBtn) settingsBtn.addEventListener('click', () => modal.classList.remove('hidden'));
    if (close) close.addEventListener('click', () => modal.classList.add('hidden'));

    if (privateMode) privateMode.addEventListener('change', e => {
      s.privateMode = e.target.checked;
      save(s);
    });
    if (sslLock) sslLock.addEventListener('change', e => {
      s.showSSL = e.target.checked;
      save(s);
    });
  });

  window.SFSettings = { load, save };
})();
