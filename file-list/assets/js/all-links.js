document.addEventListener('DOMContentLoaded', async () => {
  // 2026-12-24 round3-batch3：與首頁相同的問題，載入失敗就整段中斷、頁面
  // 停在「載入中…」。現在顯示錯誤與重試按鈕。
  let data;
  try {
    data = await loadDataset();
  } catch (e) {
    qs('#result-meta').textContent = '資料載入失敗，請檢查連線後重試。';
    qs('#results').innerHTML = `<div class="empty-state panel"><h3>資料載入失敗</h3><p>無法讀取 files.json，請檢查連線後再試。</p><p><button class="btn primary" type="button" onclick="location.reload()">重新載入</button></p></div>`;
    return;
  }
  const items = data.items;

  const folders = ['all', ...new Set(items.map(item => item.folder))];
  const types = ['all', ...new Set(items.map(item => item.type))];

  qs('#folder').innerHTML = folders
    .map(value => `<option value="${escapeHtml(value)}">${value === 'all' ? '全部資料夾' : escapeHtml(value)}</option>`)
    .join('');

  qs('#type').innerHTML = types
    .map(value => `<option value="${escapeHtml(value)}">${value === 'all' ? '全部類型' : escapeHtml(fmtType(value))}</option>`)
    .join('');

  const params = new URLSearchParams(location.search);
  if (params.get('folder')) {
    qs('#folder').value = params.get('folder');
  }

  const model = { page: 1 };

  const render = () => {
    const filters = {
      q: qs('#search').value,
      folder: qs('#folder').value,
      type: qs('#type').value,
      risk: qs('#risk').value,
      showImages: qs('#show-images').checked,
      showAudio: qs('#show-audio').checked,
      showVideo: qs('#show-video').checked
    };

    const sort = qs('#sort').value;
    const view = qs('#view').value;
    const perPage = Number(qs('#per-page').value);

    const filtered = sortItems(filterItems(items, filters), sort);
    const pager = paginate(filtered, model.page, perPage);
    model.page = pager.page;

    qs('#result-meta').textContent = `共 ${filtered.length} 筆，顯示第 ${pager.page} / ${pager.totalPages} 頁`;
    const mount = qs('#results');

    if (!filtered.length) {
      mount.innerHTML = `
        <div class="empty-state panel">
          <h3>找不到符合條件的項目</h3>
          <p>請調整搜尋字詞、類型、資料夾、風險，或開啟圖檔 / 音訊 / 影片顯示。</p>
        </div>
      `;
      qs('#pagination').innerHTML = '';
      return;
    }

    if (view === 'cards') {
      mount.innerHTML = `<div class="grid cards">${pager.items.map(cardTemplate).join('')}</div>`;
      wireSaveButtons(mount);
    } else if (view === 'compact') {
      mount.innerHTML = `<div class="compact-list">${pager.items.map(compactTemplate).join('')}</div>`;
    } else {
      mount.innerHTML = tableTemplate(pager.items);
    }

    renderPagination(qs('#pagination'), pager.page, pager.totalPages, nextPage => {
      model.page = nextPage;
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  [
    '#search',
    '#folder',
    '#type',
    '#risk',
    '#sort',
    '#view',
    '#per-page',
    '#show-images',
    '#show-audio',
    '#show-video'
  ].forEach(sel => {
    const el = qs(sel);
    const eventName = sel === '#search' ? 'input' : 'change';
    el.addEventListener(eventName, () => {
      model.page = 1;
      render();
    });
  });

  qs('#reset-filters').onclick = () => {
    qs('#search').value = '';
    qs('#folder').value = 'all';
    qs('#type').value = 'all';
    qs('#risk').value = 'all';
    qs('#sort').value = 'name-asc';
    qs('#view').value = 'cards';
    qs('#per-page').value = '24';
    qs('#show-images').checked = false;
    qs('#show-audio').checked = false;
    qs('#show-video').checked = false;
    model.page = 1;
    render();
  };

  render();
});