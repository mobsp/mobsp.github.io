document.addEventListener('DOMContentLoaded', async () => {
  installPwaPrompt();

  // 2026-12-24 round3-batch3：原本 await loadDataset() 失敗就整段中斷，
  // 首頁四個統計永遠停在 0、三個區塊全空，且沒有任何提示。現在失敗時
  // 顯示錯誤與重試按鈕；loadDataset 本身也會先用本機快取頂著。
  let data;
  try {
    data = await loadDataset();
  } catch (e) {
    const stats = document.querySelector('.stats-row');
    if (stats) {
      const note = document.createElement('p');
      note.style.cssText = 'color:#ff453a; text-align:center; padding:12px;';
      note.innerHTML = '資料載入失敗，請檢查連線後 <button type="button" id="retry-load" style="padding:6px 14px; border:none; border-radius:6px; cursor:pointer;">重新載入</button>';
      stats.after(note);
      const btn = document.getElementById('retry-load');
      if (btn) btn.onclick = () => location.reload();
    }
    return;
  }
  const items = data.items;
  if (state.datasetFromCache) {
    const stats = document.querySelector('.stats-row');
    if (stats) {
      const note = document.createElement('p');
      note.style.cssText = 'color:#8e8e93; text-align:center; padding:8px; font-size:13px;';
      note.textContent = '目前顯示上次快取的資料，連線恢復後會自動更新。';
      stats.after(note);
    }
  }

  qs('#total-count').textContent = String(items.length);
  qs('#public-count').textContent = String(items.filter(item => item.publicPage).length);
  qs('#folder-count').textContent = String(new Set(items.map(item => item.folder)).size);
  qs('#high-risk-count').textContent = String(items.filter(item => item.riskLevel === '高').length);

  const folders = [...new Set(items.map(item => item.folder))].sort((a, b) => a.localeCompare(b, 'zh-Hant'));
  qs('#folder-chips').innerHTML = folders
    .map(folder => `<a class="btn" href="./all-links.html?folder=${encodeURIComponent(folder)}">${escapeHtml(folder)}</a>`)
    .join('');

  const publicShortcuts = items.filter(item => item.publicPage).slice(0, 6);
  qs('#public-shortcuts').innerHTML = publicShortcuts.map(makeQuickLink).join('');

  const featured = items.slice().sort((a, b) => a.path.localeCompare(b.path, 'en')).slice(0, 6);
  qs('#featured-grid').innerHTML = featured.map(cardTemplate).join('');
  wireSaveButtons(qs('#featured-grid'));
});