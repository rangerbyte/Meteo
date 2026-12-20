// Permite abrir la app sin cobertura (los datos del tiempo y del lugar sí necesitan conexión).
// Subir el número de versión al cambiar cualquier archivo.
const PRE = 'meteorologia-', C = PRE + 'v1.0';
const FILES = ['./', './index.html', './manifest.json', './icon.svg', './icon-180.png', './icon-192.png', './icon-512.png'];
const LIBS = [
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll([...FILES.map(f => new Request(f, {cache:'reload'})), ...LIBS])));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  // Solo borra versiones antiguas de ESTA app (en el mismo sitio puede haber otras)
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith(PRE) && n !== C).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if(e.request.method !== 'GET') return;
  const guardado = () => caches.open(C).then(c => c.match(e.request, {ignoreSearch:true}));
  // La página: primero la red, para recibir los cambios; sin cobertura, la guardada
  if(e.request.mode === 'navigate'){
    e.respondWith(fetch(e.request).catch(() => guardado().then(r => r || caches.match('./index.html'))));
    return;
  }
  // Iconos y librerías: primero lo guardado. El resto (tiempo, Catastro, IGN) va siempre a la red
  const url = e.request.url;
  if(url.startsWith(self.registration.scope) || LIBS.includes(url))
    e.respondWith(guardado().then(r => r || fetch(e.request)));
});
