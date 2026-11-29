// 캐시 이름 설정 (앱 업데이트 시 버전을 변경하세요)
const CACHE_NAME = 'bbangmodoro-v4';
const ASSETS_TO_CACHE = [
    '/',
    '/index.html',
    '/privacy.html',
    '/manifest.json',
    '/icon-192.png',
    '/icon-512.png',
    '/style.css',
    '/onboarding.css',
    '/stats.css',
    '/leaderboard.css',
    '/features.css',
    '/body-double.css',
    '/streak-level.css',
    '/share-card.css',
    '/i18n.js',
    '/modal-manager.js',
    '/firebase-config.js',
    '/sounds.js',
    '/body-double.js',
    '/body-double-firebase.js',
    '/main.js',
    '/stats.js',
    '/tasks-settings.js',
    '/leaderboard.js',
    '/rocket-countdown.js',
    '/ai-bridge.js',
    '/rabbit-hole.js',
    '/dopamine-menu.js',
    '/flow-guard.js',
    '/penguin.js',
    '/flowmodoro.js',
    '/gacha.js',
    '/cozy-mode.js',
    '/cozy-particles.js',
    '/schedule-start.js',
    '/share-card.js'
];

// 서비스 워커 설치: 필수 리소스 캐싱 및 즉시 대기 해제
self.addEventListener('install', (event) => {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS_TO_CACHE);
        })
    );
});

// 서비스 워커 활성화: 이전 버전 캐시 정리
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => self.clients.claim())
    );
});

// fetch 이벤트: 네트워크 우선(최신 파일 반영), 오프라인 시 캐시 폴백
self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;
    event.respondWith(
        fetch(event.request)
            .then((response) => {
                if (response && response.status === 200 && response.type === 'basic') {
                    const responseClone = response.clone();
                    caches.open(CACHE_NAME).then((cache) => {
                        cache.put(event.request, responseClone);
                    });
                }
                return response;
            })
            .catch(() => caches.match(event.request))
    );
});
