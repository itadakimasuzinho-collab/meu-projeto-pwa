const CACHE_NAME = 'pwa-cache-v2';
const ASSETS = ['./', './index.html', './manifest.json'];

// Instalação e skipWaiting
self.addEventListener('install', event => {
  console.log('Service Worker instalando.');
  self.skipWaiting(); // Força o novo SW a ser ativado imediatamente
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('Criando cache de ativos');
      return cache.addAll(ASSETS);
    })
  );
});

// Ativação e limpeza de caches antigos
self.addEventListener('activate', event => {
  console.log('Service Worker ativado.');
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('Apagando cache antigo:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Estratégia de Fetch (Debug exigido no Passo 4)
self.addEventListener('fetch', function(event) {
  console.log('Requisição de fetch para:', event.request.url);
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});

// Listener de Push Notification (Debug exigido no Passo 4)
self.addEventListener('push', function(event) {
  console.log('Notificação push recebida:', event);
  const options = {
    body: 'Atualização importante da sua PWA!',
    icon: 'https://via.placeholder.com/192'
  };
  event.waitUntil(
    self.registration.showNotification('Nova Notificação', options)
  );
});