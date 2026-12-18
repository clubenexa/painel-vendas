// Painel de vendas: recebe o aviso de venda e mostra no celular, mesmo com o painel fechado.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { corpo: e.data ? e.data.text() : '' }; }
  e.waitUntil(Promise.all([
    self.registration.showNotification(d.titulo || 'Painel de vendas', { body: d.corpo || '', icon: 'icone-192.png', badge: 'icone-192.png' }),
    // Painel aberto na tela: avisa a página para tocar a moedinha.
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((abertas) => abertas.forEach((c) => c.postMessage({ tipo: 'aviso' }))),
  ]));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((abertas) => {
    for (const c of abertas) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./');
  }));
});
