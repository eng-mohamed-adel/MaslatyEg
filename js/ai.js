function findRoute(){

let from=document.querySelectorAll("input")[0].value
let to=document.querySelectorAll("input")[1].value

let routes=[

"Metro Line 1",
"Metro Line 2",
"Bus + Metro",
"Monorail + Metro"

]

let best=routes[Math.floor(Math.random()*routes.length)]

alert("Best route: "+best)

}