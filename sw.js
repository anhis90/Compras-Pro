const CACHE_NAME = 'compro-v1';
const ASSETS = [
    '/',
    '/index.html',
    '/dashboard.html',
    '/reminder-form.html',
    '/styles.css',
    '/config.js',
    '/supabase.js',
    '/auth.js',
    '/reminders.js',
    '/notifications.js',
    '/manifest.json'
];

self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS);
        })
    );
});

self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((response) => {
            return response || fetch(e.request);
        })
    );
});
