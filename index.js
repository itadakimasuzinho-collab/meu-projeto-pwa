// Registra o Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('service-worker.js')
      .then(reg => {
        console.log('Service Worker registrado com sucesso:', reg.scope);
        
        // Solicita permissão para notificações (Necessário para a Tarefa 4)
        Notification.requestPermission().then(permission => {
          if (permission === 'granted') {
            console.log('Permissão para notificações concedida!');
          }
        });
      })
      .catch(err => console.error('Falha ao registrar o Service Worker:', err));
  });
}