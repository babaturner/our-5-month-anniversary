// PASSWORD CHECK

function checkPassword() {

let pass = document.getElementById("password").value;

if (pass.toLowerCase() === "misti") {

document.getElementById("loginPage").style.display = "none";

document.getElementById("mainWebsite").style.display = "block";

document.getElementById("bgMusic").play();

typeEffect();

showPopup();

createHeartRain();

createRoseRain();

}
else {

alert("Wrong Password 💔😭");

}

}



// TYPING EFFECT

let text =
"You are my happiness, my peace, my smile and my everything ❤️🥹";

let i = 0;

function typeEffect() {

let speed = setInterval(function () {

if (i < text.length) {

document.querySelector(".typing-text").innerHTML += text.charAt(i);

i++;

}
else {

clearInterval(speed);

}

}, 80);

}



// POPUP

function showPopup() {

setTimeout(function () {

document.getElementById("popup").style.display = "flex";

}, 5000);

}

function closePopup() {

document.getElementById("popup").style.display = "none";

}



// HEART RAIN

function createHeartRain() {

setInterval(() => {

let heart = document.createElement("div");

heart.classList.add("heart");

heart.innerHTML =
["❤️","💖","💕","💞","💗"]
[Math.floor(Math.random()*5)];

heart.style.left =
Math.random()*100 + "%";

heart.style.animationDuration =
(Math.random()*5+5)+"s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},10000);

},300);

}



// ROSE PETALS

function createRoseRain(){

setInterval(()=>{

let rose=document.createElement("div");

rose.classList.add("rose");

rose.innerHTML="🌹";

rose.style.left=
Math.random()*100+"%";

rose.style.animationDuration=
(Math.random()*4+6)+"s";

document.body.appendChild(rose);

setTimeout(()=>{

rose.remove();

},10000);

},1200);

}



// HEART EXPLOSION ON CLICK

document.addEventListener("click",(e)=>{

for(let i=0;i<7;i++){

let heart=document.createElement("div");

heart.innerHTML="💖";

heart.style.position="fixed";

heart.style.left=e.pageX+"px";

heart.style.top=e.pageY+"px";

heart.style.fontSize="25px";

heart.style.pointerEvents="none";

heart.style.transition="all 1s linear";

document.body.appendChild(heart);

setTimeout(()=>{

heart.style.transform=
`translate(
${Math.random()*200-100}px,
${Math.random()*200-100}px)`;

heart.style.opacity="0";

},100);

setTimeout(()=>{

heart.remove();

},1200);

}

});



// CURSOR SPARKLES

document.addEventListener("mousemove",(e)=>{

let sparkle=document.createElement("div");

sparkle.innerHTML="✨";

sparkle.style.position="fixed";

sparkle.style.left=e.pageX+"px";

sparkle.style.top=e.pageY+"px";

sparkle.style.pointerEvents="none";

sparkle.style.fontSize="16px";

sparkle.style.transition="1s";

document.body.appendChild(sparkle);

setTimeout(()=>{

sparkle.style.opacity="0";

sparkle.style.transform="scale(2)";

},100);

setTimeout(()=>{

sparkle.remove();

},1000);

});
