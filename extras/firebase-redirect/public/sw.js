// Desinstala o app antigo deste endereço e manda para o endereço oficial
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  await self.registration.unregister();
  for (const c of await self.clients.matchAll()) c.navigate('https://financeiro.amandapinheiromarketing.com.br');
})()));
