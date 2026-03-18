var map = L.map('map').setView([30.0444,31.2357],12)

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map)

var bus = L.marker([30.0444,31.2357]).addTo(map)

setInterval(function(){

var lat = 30.0444 + (Math.random()/100)
var lng = 31.2357 + (Math.random()/100)

bus.setLatLng([lat,lng])

},3000)