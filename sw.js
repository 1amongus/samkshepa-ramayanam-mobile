// Service Worker for offline caching
var CACHE_NAME = 'ramayanam-mobile-v1';
var urlsToCache = [
    './',
    './index.html',
    './manifest.json',
    './sloka_infrm.htm',
    './sloka2_infrm.html',
    './sloka3_infrm.html',
    './sloka4_infrm.html',
    './sloka5_infrm.html',
    './sloka6_infrm.html',
    './sloka7_infrm.html',
    './sloka8_infrm.html',
    './sloka9_infrm.html',
    './anusaaraka/1.html',
    './anusaaraka/2.html',
    './anusaaraka/3.html',
    './anusaaraka/4.html',
    './anusaaraka/5.html',
    './anusaaraka/6.html',
    './anusaaraka/7.html',
    './anusaaraka/8.html',
    './anusaaraka/9.html',
    './anusaaraka/style.css',
    './anusaaraka/script.js',
    './anusaaraka/sanskrit_hindi.js',
    './anusaaraka/sanskrit_hindi.css',
    './anusaaraka/wz_tooltip.js',
    './anusaaraka/popup-helper.js',
    './pix/sansthanlogo.jpg'
];

self.addEventListener('install', function(event) {
    event.waitUntil(
        caches.open(CACHE_NAME).then(function(cache) {
            return cache.addAll(urlsToCache);
        })
    );
});

self.addEventListener('fetch', function(event) {
    event.respondWith(
        caches.match(event.request).then(function(response) {
            if (response) return response;
            return fetch(event.request).then(function(fetchResponse) {
                // Cache images and other assets on first load
                if (event.request.url.match(/\.(jpg|jpeg|png|gif|css|js|html|htm)$/)) {
                    var responseClone = fetchResponse.clone();
                    caches.open(CACHE_NAME).then(function(cache) {
                        cache.put(event.request, responseClone);
                    });
                }
                return fetchResponse;
            });
        }).catch(function() {
            // Offline fallback
            if (event.request.destination === 'document') {
                return caches.match('./index.html');
            }
        })
    );
});

self.addEventListener('activate', function(event) {
    event.waitUntil(
        caches.keys().then(function(cacheNames) {
            return Promise.all(
                cacheNames.filter(function(name) {
                    return name !== CACHE_NAME;
                }).map(function(name) {
                    return caches.delete(name);
                })
            );
        })
    );
});
