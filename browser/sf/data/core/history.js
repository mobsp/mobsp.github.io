// 2026-12-24 round3-batch2：移除與 init.js 重複的 Zenith 表頭。
// 舊版 16 支 classic script 都在頂層宣告 const cacheFirst /
// fetchWithRetry，共享全域詞彙環境，第二支起全部拋
// SyntaxError（Identifier has already been declared）、整支不執行，
// 所以歷史／開發者工具按鈕從未綁定。init.js 保留一份宣告，
// 有用到的 api-client.js / utils.js 仍可取用。
(function(){
  const key = 'sf_history_v1';

  function load() {
    try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch(e) { return []; }
  }

  function save(list) {
    localStorage.setItem(key, JSON.stringify(list));
  }

  function addHistoryEntry(url) {
    if (!url) return;
    const list = load();
    list.unshift({ url, ts: Date.now() });
    if (list.length > 200) list.length = 200;
    save(list);
    render();
  }

  function render() {
    const list = load();
    const ul = document.getElementById('history-list');
    if (!ul) return;
    ul.innerHTML = '';
    if (!list.length) {
      const li = document.createElement('li');
      li.textContent = '尚無瀏覽紀錄：在上方網址列輸入網址並按 Enter 後會記錄在這裡。';
      ul.appendChild(li);
      return;
    }
    list.forEach(h => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = '#';
      a.textContent = h.url;
      a.addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('viewport').src = h.url;
        document.getElementById('history-modal').classList.add('hidden');
      });
      li.appendChild(a);
      ul.appendChild(li);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.addHistoryEntry = addHistoryEntry;
    const historyBtn = document.getElementById('history-btn');
    const close = document.getElementById('close-history');
    if (historyBtn) historyBtn.addEventListener('click', () => { render(); document.getElementById('history-modal').classList.remove('hidden'); });
    if (close) close.addEventListener('click', () => document.getElementById('history-modal').classList.add('hidden'));
    render();
  });

  window.SFHistory = { addHistoryEntry, load };
})();
