// 2026-12-24 round3-batch2：移除與 init.js 重複的 Zenith 表頭。
// 舊版 16 支 classic script 都在頂層宣告 const cacheFirst /
// fetchWithRetry，共享全域詞彙環境，第二支起全部拋
// SyntaxError（Identifier has already been declared）、整支不執行，
// 所以歷史／開發者工具按鈕從未綁定。init.js 保留一份宣告，
// 有用到的 api-client.js / utils.js 仍可取用。
(function(){
  const storageKey = 'sf_bookmarks_v1';

  function loadBookmarks() {
    try {
      return JSON.parse(localStorage.getItem(storageKey) || '[]');
    } catch (e) { return []; }
  }

  function saveBookmarks(list) {
    localStorage.setItem(storageKey, JSON.stringify(list));
  }

  function renderBookmarks() {
    const list = loadBookmarks();
    const ul = document.getElementById('bookmark-list');
    if (!ul) return;
    ul.innerHTML = '';
    list.forEach(b => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = '#';
      a.textContent = b.title || b.url;
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const viewport = document.getElementById('viewport');
        if (viewport) viewport.src = b.url;
        document.getElementById('bookmarks-modal').classList.add('hidden');
      });
      li.appendChild(a);
      ul.appendChild(li);
    });
  }

  function addBookmark(url, title) {
    const list = loadBookmarks();
    list.unshift({ url, title, created: Date.now() });
    saveBookmarks(list);
    renderBookmarks();
  }

  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('bookmark');
    const modal = document.getElementById('bookmarks-modal');
    const close = document.getElementById('close-bookmarks');
    const urlBar = document.getElementById('url-bar');

    if (btn) btn.addEventListener('click', () => {
      const url = urlBar.value || document.getElementById('viewport').src;
      addBookmark(url, url);
      modal.classList.remove('hidden');
    });
    if (close) close.addEventListener('click', () => modal.classList.add('hidden'));
    renderBookmarks();
  });

  window.SFBookmarks = { addBookmark, loadBookmarks };
})();
