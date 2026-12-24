const CACHE_NAME = 'titi-secret-reader-v1';
const CACHE_ASSETS = [
    './index.html',
    './offline.html',
    './manifest.json',
    './info/list.json',
    './info/莫比文學001.md'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            /* 2026-12-24 round2-batch4：cache.addAll 是原子操作，
               任一檔案 404（例如非 ASCII 檔名在某些環境解析失敗）
               整個 install 就失敗、SW 永遠裝不起來、離線頁也永遠派不上用場。
               改逐檔加入，單檔失敗不拖累其他檔案。 */
            return Promise.all(
                CACHE_ASSETS.map((url) =>
                    cache.add(url).catch((err) => {
                        console.warn('[HackMD SW] precache failed:', url, err);
                    })
                )
            );
        })
    );
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys.map((key) => {
                    if (key !== CACHE_NAME) return caches.delete(key);
                })
            );
        })
    );
    self.clients.claim();
});

self.addEventListener('fetch', (event) => {
    /* 2026-12-24 round2-batch4：非 GET 請求不進快取邏輯；
       只快取成功回應（或跨網域 opaque 回應），404/500 不再被寫進快取、
       下次離線時拿出來誤導；cache.put 失敗也不影響本次回應。 */
    if (event.request.method !== 'GET') return;
    event.respondWith(
        fetch(event.request)
            .then((response) => {
                if (response && (response.ok || response.type === 'opaque')) {
                    const responseClone = response.clone();
                    caches.open(CACHE_NAME).then((cache) => {
                        cache.put(event.request, responseClone).catch(() => {});
                    });
                }
                return response;
            })
            .catch(() => {
                return caches.match(event.request).then((cachedResponse) => {
                    if (cachedResponse) return cachedResponse;
                    if (event.request.mode === 'navigate') {
                        return caches.match('./offline.html');
                    }
                });
            })
    );
});
