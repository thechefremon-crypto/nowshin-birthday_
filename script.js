// ---------- PAGE NAVIGATION ----------

function nextPage(pageNumber){

document.querySelectorAll('.page').forEach(page=>{
page.classList.remove('active');
});

document.getElementById('page'+pageNumber).classList.add('active');

}

// ---------- TOUCH ANYWHERE TO BEGIN ----------

document.getElementById("page1").addEventListener("click",()=>{

nextPage(2);

});

// ---------- COUNTDOWN ----------

function updateCountdown(){

const birthday = new Date("June 19, 2026 00:00:00").getTime();

const now = new Date().getTime();

const distance = birthday - now;

if(distance < 0){

document.getElementById("countdown").innerHTML =
"🎂 Happy Birthday Nowshin ❤️";

return;

}

const days =
Math.floor(distance / (1000*60*60*24));

const hours =
Math.floor((distance % (1000*60*60*24))
/ (1000*60*60));

const minutes =
Math.floor((distance % (1000*60*60))
/ (1000*60));

const seconds =
Math.floor((distance % (1000*60))
/ 1000);

document.getElementById("countdown").innerHTML =

`${days} Days ❤️
 ${hours} Hours ❤️
 ${minutes} Minutes ❤️
 ${seconds} Seconds`;

}

setInterval(updateCountdown,1000);

updateCountdown();

// ---------- TYPEWRITER LETTER ----------

const letter = `Happy Birthday, my love ❤️🎂

I hope you have the most beautiful birthday and an amazing day filled with happiness, love, and countless smiles.

May God bless you with good health, endless joy, and all the success you deserve.

Thank you for being such an incredible partner.

The way you love, care for, and support me reminds me of the purest kind of love.

You are not only my girlfriend but also my best friend, my comfort, my safe place, and my happiness.

Every day with you feels like a blessing.

Before you came into my life, I never knew someone could make me feel so loved and understood.

You are my peace, my happiness, and my favorite person.

The way you care for me sometimes reminds me of my mom’s unconditional love, and that is one of the reasons I cherish you so much.

I can't wait to create more memories with you, celebrate more birthdays together, and grow old holding your hand.

I promise to hold your hand through every smile, every challenge, and every moment in between.

Happy Birthday once again, my princess ❤️👑

Forever Yours,

Remon ❤️`;

let i = 0;
let typingStarted = false;

function startTyping(){

if(typingStarted) return;

typingStarted = true;

const target =
document.getElementById("typewriter");

function type(){

if(i < letter.length){

target.innerHTML += letter.charAt(i);

i++;

setTimeout(type,25);

}

}

type();

}

const observer =
new MutationObserver(()=>{

if(document.getElementById("page5")
.classList.contains("active")){

startTyping();

}

});

observer.observe(document.body,{
attributes:true,
subtree:true
});

// ---------- SLIDESHOW ----------

const photos = [

"photo1.jpg",
"photo2.jpg",
"photo3.jpg"

];

let currentPhoto = 0;

setInterval(()=>{

const image =
document.getElementById("memoryImage");

if(!image) return;

currentPhoto++;

if(currentPhoto >= photos.length){

currentPhoto = 0;

}

image.style.opacity = "0";

setTimeout(()=>{

image.src = photos[currentPhoto];

image.style.opacity = "1";

},500);

},4000);

// ---------- FLOATING HEARTS ----------

function createHeart(){

const heart =
document.createElement("div");

heart.classList.add("heart");

heart.innerHTML = "❤️";

heart.style.left =
Math.random()*100 + "%";

heart.style.fontSize =
(Math.random()*20 + 15) + "px";

heart.style.animationDuration =
(Math.random()*4 + 5) + "s";

document.getElementById("hearts-container")
.appendChild(heart);

setTimeout(()=>{

heart.remove();

},9000);

}

setInterval(createHeart,400);

// ---------- CAKE CANDLE ----------

const flame =
document.getElementById("flame");

if(flame){

flame.addEventListener("click",()=>{

flame.style.display = "none";

document.getElementById("cake-message")
.innerHTML =
"🎉 Happy Birthday Nowshin ❤️<br>Make A Wish ✨";

launchConfetti();

setTimeout(()=>{

nextPage(5);

},3000);

});

}

// ---------- CONFETTI ----------

function launchConfetti(){

for(let i=0;i<120;i++){

const confetti =
document.createElement("div");

confetti.style.position = "fixed";

confetti.style.width = "10px";
confetti.style.height = "10px";

confetti.style.left =
Math.random()*100 + "vw";

confetti.style.top = "-20px";

confetti.style.background =
`hsl(${Math.random()*360},
100%,50%)`;

confetti.style.zIndex = "9999";

document.body.appendChild(confetti);

const fall =
Math.random()*3000 + 2000;

confetti.animate([

{
transform:"translateY(0)"
},

{
transform:
`translateY(110vh)
rotate(${Math.random()*720}deg)`
}

],{

duration:fall,
iterations:1

});

setTimeout(()=>{

confetti.remove();

},fall);

}

}