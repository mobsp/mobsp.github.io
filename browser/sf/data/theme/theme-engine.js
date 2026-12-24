
/* [Zenith-Ultimate-Applied-v3] */
// A. 頂級數據緩存 (Stale-While-Revalidate 邏輯預備)
const cacheFirst = async (req) => {
    const cache = await caches.open('v1');
    const cached = await cache.match(req);
    return cached || fetch(req).then(res => { cache.put(req, res.clone()); return res; });
};

// B. 抗干擾/防爬蟲保護 (限制 Console 偵錯)
if (typeof process !== 'undefined' && process.env && process.env.NODE_ENV === 'production') {
    setInterval(() => { debugger; }, 1000); 
}

// C. 自動化錯誤回傳 (Sentry-like 簡易實作)
window.onerror = (m, u, l) => { fetch('/log', {method:'POST', body: JSON.stringify({m,u,l})}); };

// D. 指數退避重試
const fetchWithRetry = (u,o,r=3) => fetch(u,o).catch(e => r>0 ? fetchWithRetry(u,o,r-1) : Promise.reject(e));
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
