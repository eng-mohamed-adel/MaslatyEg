
// DARK MODE

function toggleDark(){

document.body.classList.toggle("dark")

}

// MAP

var map = L.map('map').setView([30.0444,31.2357],11)

L.tileLayer(
'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
).addTo(map)

// METRO LINE

var metroLine = [

[30.083,31.245],
[30.056,31.239],
[30.044,31.235],
[30.035,31.230]

]

L.polyline(metroLine,{color:'red'}).addTo(map)


// BUS TRACKING

var bus = L.marker([30.05,31.23]).addTo(map)

setInterval(function(){

var lat = 30.05 + Math.random()/100

var lng = 31.23 + Math.random()/100

bus.setLatLng([lat,lng])

},3000)


// NOTIFICATIONS

function notify(text){

var box = document.getElementById("notify")

box.innerText = text

box.style.display="block"

setTimeout(()=>{

box.style.display="none"

},4000)

}

setTimeout(()=>{

notify("Accident on Nasr Road")

},5000)


// AI ROUTE

function findRoute(){

let from = document.getElementById("from").value

let to = document.getElementById("to").value

if(from && to){

notify("AI found best route using Metro + Bus")

}

}


// WALLET

let balance = 0

function addMoney(){

balance += 50

document.getElementById("balance").innerText =
"Balance: "+balance+" EGP"

}