// service work
const CACHE_NAME = 'solarcare-lite-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/dashboard.html',
  '/monitoring.html',
  '/guide.html',
  '/help.html',
  '/assets/css/style.css',
  '/assets/js/script.js',
  '/assets/images/logo.png',
  '/assets/images/solar-panels.jpg',
  '/assets/images/install-icon.png',
  '/assets/images/how-it-works-icon.png',
  '/assets/images/support-icon.png',
  '/assets/audio/installation-guide.mp3',
  '/assets/video/installation.mp4',
  '/assets/pdf/user-manual.pdf'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});