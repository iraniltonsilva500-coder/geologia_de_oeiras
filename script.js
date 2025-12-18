// Inicializa o mapa centralizado em Oeiras (PI)
var map = L.map('map').setView([-7.013, -42.125], 13);

// Adiciona camada base do OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Marcadores dos LIGeom
var morroLeme = L.marker([-7.01314, -42.11848]).addTo(map);
morroLeme.bindPopup(`
  <b>Morro do Leme</b><br>
  Altitude: 210 m<br>
  Rochas da Formação Cabeças (Devoniano)<br>
  <i>Valor cultural e turístico elevado.</i>
`);

var morroCruz = L.marker([-7.01746, -42.14566]).addTo(map);
morroCruz.bindPopup(`
  <b>Morro da Cruz</b><br>
  Altitude: 225 m<br>
  Arenitos da Formação Cabeças<br>
  <i>Mirante com vista panorâmica de Oeiras.</i>
`);
