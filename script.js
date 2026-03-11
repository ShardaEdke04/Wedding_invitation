/* Console message */

console.log("Royal Wedding Loaded");


/* COUNTDOWN */

var weddingDate = new Date("2026-04-26T18:00:00").getTime();

setInterval(function(){

var now = new Date().getTime();

var distance = weddingDate - now;

var days = Math.floor(distance/(1000*60*60*24));

var hours = Math.floor((distance%(1000*60*60*24))/(1000*60*60));

var minutes = Math.floor((distance%(1000*60*60))/(1000*60));

var seconds = Math.floor((distance%(1000*60))/1000);

document.getElementById("timer").innerHTML =
days + " Days " +
hours + " Hours " +
minutes + " Minutes " +
seconds + " Seconds";

},1000);


/* FLOATING PETALS */

setInterval(function(){

let petal = document.createElement("div");

petal.className = "petal";

petal.innerHTML = "✨";

petal.style.left = Math.random() * 100 + "vw";

petal.style.animationDuration = (Math.random()*3+5) + "s";

document.body.appendChild(petal);

setTimeout(()=>{

petal.remove();

},8000);

},300);