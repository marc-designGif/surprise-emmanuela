const pages = document.querySelectorAll(".page");

const startBtn = document.getElementById("startBtn");

const question = document.getElementById("question");

const yesBtn = document.getElementById("yesBtn");

const noBtn = document.getElementById("noBtn");

const questions = [

"Es-tu heureuse avec moi ? ❤️",

"Tu m'aimes ? ❤️",

"Tu penses à moi quand je ne suis pas là ? 🥺",

"Tu veux rester avec moi encore longtemps ? 💍",

"Prête à découvrir ta surprise ? 🎁"

];

let current = 0;

function showPage(id){

pages.forEach(p=>p.classList.remove("active"));

document.getElementById(id).classList.add("active");

}

startBtn.onclick=()=>{

showPage("quiz");

question.innerHTML=questions[current];

};

yesBtn.onclick=()=>{

current++;

if(current<questions.length){

question.innerHTML=questions[current];

}else{

    quizFinished = true;

document.getElementById("quiz").classList.remove("active");

setTimeout(() => {

    const page = document.getElementById("letterPage");

    page.classList.remove("hidden");

    page.classList.add("active");

},1000);

}
};

function moveButton(){

const x=Math.random()*(window.innerWidth-150);

const y=Math.random()*(window.innerHeight-80);

noBtn.style.position="fixed";
noBtn.style.left=x+"px";
noBtn.style.top=y+"px";
noBtn.style.zIndex="99999";

}

noBtn.addEventListener("mouseenter",moveButton);

noBtn.addEventListener("touchstart",(e)=>{

e.preventDefault();

moveButton();

});// ===== Partie 2 =====

const envelope = document.getElementById("envelope");
const message = document.getElementById("message");
const loveBtn = document.getElementById("loveBtn");

const text = `

Mon amour ❤️,

Depuis le 22 juin, chaque jour passé avec toi est un bonheur.

Merci d'être là, de me faire sourire et de rendre ma vie plus belle.

Je veux encore partager beaucoup de moments avec toi.

Je t'aime énormément. ❤️

`;

let opened = false;
let quizFinished = false;
let index = 0;

envelope.addEventListener("click", () => {

    if(!quizFinished) return;
    if(opened) return;

    opened = true;

    envelope.classList.add("open");

    setTimeout(() => {

        envelope.style.opacity = "0";

        setTimeout(() => {

            envelope.style.display = "none";

            document.getElementById("messageBox").style.display = "block";

            typeWriter();

        },600);

    },1200);

});


function typeWriter(){

    if(index < text.length){

        message.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeWriter,35);

    }else{

        loveBtn.style.display="inline-block";

    }

}

loveBtn.addEventListener("click", () => {

    for(let i=0;i<80;i++){

        setTimeout(createHeart,i*40);

    }

});

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML=["❤️","💖","💕","💗"][Math.floor(Math.random()*4)];

    heart.style.position="fixed";
    heart.style.left=Math.random()*100+"vw";
    heart.style.top="100vh";
    heart.style.fontSize=(20+Math.random()*30)+"px";
    heart.style.pointerEvents="none";
    heart.style.zIndex="9999";
    heart.style.transition="transform 4s linear, opacity 4s linear";

    document.body.appendChild(heart);

    requestAnimationFrame(()=>{
        heart.style.transform=`translateY(-120vh) rotate(${Math.random()*360}deg)`;
        heart.style.opacity="0";
    });

    setTimeout(()=>heart.remove(),4000);

}function updateCounter() {
    const startDate = new Date("2026-06-22T00:00:00");
    const now = new Date();

    let diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    document.getElementById("counter").innerHTML =
        `❤️ Ensemble depuis <b>${days}</b> jours<br>
        ${hours}h ${minutes}min ${seconds}s`;
}

setInterval(updateCounter, 1000);
updateCounter();