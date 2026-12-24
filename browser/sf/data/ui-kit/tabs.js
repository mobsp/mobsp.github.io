// 2026-12-24 round3-batch2：移除與 init.js 重複的 Zenith 表頭。
// 舊版 16 支 classic script 都在頂層宣告 const cacheFirst /
// fetchWithRetry，共享全域詞彙環境，第二支起全部拋
// SyntaxError（Identifier has already been declared）、整支不執行，
// 所以歷史／開發者工具按鈕從未綁定。init.js 保留一份宣告，
// 有用到的 api-client.js / utils.js 仍可取用。
(function(){
  function createTabElement(title = '新分頁', url = 'about:blank') {
    const el = document.createElement('div');
    el.className = 'tab';
    el.textContent = title;
    el.dataset.url = url;
    el.tabIndex = 0;
    return el;
  }

  function initTabs() {
    const tabs = document.getElementById('tabs');
    const addBtn = document.getElementById('add-tab');
    const viewport = document.getElementById('viewport');
    const urlBar = document.getElementById('url-bar');

    addBtn.addEventListener('click', () => {
      const newTab = createTabElement();
      tabs.insertBefore(newTab, addBtn);
      switchTab(newTab);
    });

    tabs.addEventListener('click', e => {
      if (e.target.classList.contains('tab')) switchTab(e.target);
    });

    function switchTab(tabEl) {
      const active = tabs.querySelector('.tab.active');
      if (active) active.classList.remove('active');
      tabEl.classList.add('active');
      const url = tabEl.dataset.url || 'about:blank';
      viewport.src = url;
      if (urlBar) urlBar.value = url;
    }

    // initial active tab
    const initial = tabs.querySelector('.tab');
    if (initial) switchTab(initial);
  }

  document.addEventListener('DOMContentLoaded', initTabs);
  window.SFTabs = { createTabElement };
})();
