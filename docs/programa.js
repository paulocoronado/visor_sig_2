// Coordenadas de la Plaza de Bolívar, Bogotá
const plazaBolivar = [4.6097, -74.0817];

// Inicializar el mapa
const map = L.map('map').setView(plazaBolivar, 17);

// Añadir capa de OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

// Cargar el archivo GPX
const gpx = new L.GPX('ruta.gpx', {
  async: true, // Carga asíncrona
  color: 'purple',        // Color de la ruta
  weight: 5,              // Grosor
  opacity: 0.8,
  markerOptions: {
    startIconUrl: 'https://cdn.jsdelivr.net/npm/leaflet-gpx@1.7.0/pin-icon-start.png',
    endIconUrl:   'https://cdn.jsdelivr.net/npm/leaflet-gpx@1.7.0/pin-icon-end.png',
    shadowUrl:    'https://cdn.jsdelivr.net/npm/leaflet-gpx@1.7.0/pin-shadow.png'
  }
}).on('loaded', function(e) {
  // Centrar el mapa en la ruta cargada
  map.fitBounds(e.target.getBounds());
}).addTo(map);