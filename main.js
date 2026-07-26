/*======================================================
MUDIT PORTFOLIO
MAIN.JS
PART 1
======================================================*/

/* ---------------- Cursor Glow ---------------- */

const cursorGlow = document.querySelector(".cursorGlow");

document.addEventListener("mousemove", (event) => {

    cursorGlow.style.left = event.clientX + "px";
    cursorGlow.style.top = event.clientY + "px";

});


/* ---------------- Scroll Reveal ---------------- */

const revealElements = document.querySelectorAll(

".aboutCard, .experienceCard, .projectCard, .whyCard, .contactCard"

);

function revealOnScroll(){

    revealElements.forEach((element)=>{

        const top = element.getBoundingClientRect().top;

        const windowHeight = window.innerHeight;

        if(top < windowHeight - 100){

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


/* ---------------- Navbar Scroll ---------------- */

const navbar = document.querySelector("nav");

window.addEventListener("scroll", ()=>{

    if(window.scrollY > 80){

        navbar.style.background = "rgba(2,6,23,.92)";

        navbar.style.boxShadow =
        "0 15px 40px rgba(0,0,0,.35)";

    }

    else{

        navbar.style.background =
        "rgba(2,6,23,.70)";

        navbar.style.boxShadow = "none";

    }

});


/* ---------------- Smooth Hero Animation ---------------- */

const hero = document.querySelector(".hero");

window.addEventListener("scroll",()=>{

    let value = window.scrollY;

    hero.style.transform =
    `translateY(${value * .15}px)`;

});

/*======================================================
MAIN.JS
PART 2
======================================================*/


/* ---------------- Animated Counters ---------------- */

const counterNumbers = document.querySelectorAll(".stats h3");

let counterPlayed = false;

function animateCounters(){

    if(counterPlayed) return;

    const statsSection = document.querySelector(".stats");

    if(!statsSection) return;

    const sectionTop = statsSection.getBoundingClientRect().top;

    if(sectionTop < window.innerHeight - 120){

        counterPlayed = true;

        counterNumbers.forEach(counter=>{

            const target =
            parseInt(counter.innerText.replace("+",""));

            let current = 0;

            const speed = target / 60;

            const updateCounter = ()=>{

                current += speed;

                if(current >= target){

                    counter.innerText = target + "+";

                }

                else{

                    counter.innerText =
                    Math.floor(current) + "+";

                    requestAnimationFrame(updateCounter);

                }

            }

            updateCounter();

        });

    }

}

window.addEventListener("scroll",animateCounters);

animateCounters();



/* ---------------- Floating Hero Card ---------------- */

const heroCard = document.querySelector(".heroCard");

if(heroCard){

let floating = 0;

setInterval(()=>{

floating += 0.03;

heroCard.style.transform =

`translateY(${Math.sin(floating)*8}px)`;

},16);

}



/* ---------------- Card Tilt Effect ---------------- */

const cards = document.querySelectorAll(

".experienceCard,.projectCard,.aboutCard,.whyCard"

);

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect = card.getBoundingClientRect();

const x = e.clientX - rect.left;

const y = e.clientY - rect.top;

const centerX = rect.width/2;

const centerY = rect.height/2;

const rotateX =

-(y-centerY)/18;

const rotateY =

(x-centerX)/18;

card.style.transform =

`perspective(900px)

rotateX(${rotateX}deg)

rotateY(${rotateY}deg)

translateY(-10px)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="";

});

});



/* ---------------- Button Ripple ---------------- */

const buttons = document.querySelectorAll(

".primaryButton,.secondaryButton"

);

buttons.forEach(button=>{

button.addEventListener("click",(e)=>{

const ripple = document.createElement("span");

const size = Math.max(

button.clientWidth,

button.clientHeight

);

ripple.style.width=size+"px";

ripple.style.height=size+"px";

ripple.style.left=

e.offsetX-size/2+"px";

ripple.style.top=

e.offsetY-size/2+"px";

ripple.className="ripple";

button.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},700);

});

});

/*======================================================
MAIN.JS
PART 3
======================================================*/

/* ---------------- Scroll Progress Bar ---------------- */

const progressBar = document.createElement("div");

progressBar.style.position = "fixed";
progressBar.style.top = "0";
progressBar.style.left = "0";
progressBar.style.height = "4px";
progressBar.style.width = "0%";
progressBar.style.zIndex = "99999";
progressBar.style.background =
"linear-gradient(90deg,#2563eb,#0ea5e9,#7c3aed)";

document.body.appendChild(progressBar);

window.addEventListener("scroll",()=>{

const scrollTop =
document.documentElement.scrollTop;

const scrollHeight =
document.documentElement.scrollHeight -
window.innerHeight;

const progress =
(scrollTop / scrollHeight) * 100;

progressBar.style.width =
progress + "%";

});


/* ---------------- Mouse Background Movement ---------------- */

const blobs = document.querySelectorAll(".blur");

document.addEventListener("mousemove",(e)=>{

const x =
(e.clientX / window.innerWidth - .5) * 30;

const y =
(e.clientY / window.innerHeight - .5) * 30;

blobs.forEach((blob,index)=>{

const speed = (index+1) * 0.4;

blob.style.transform =
`translate(${x*speed}px,${y*speed}px)`;

});

});


/* ---------------- Fade Page In ---------------- */

document.body.style.opacity = "0";

window.addEventListener("load",()=>{

document.body.style.transition =
"opacity .8s ease";

document.body.style.opacity = "1";

});


/* ---------------- Keyboard Navigation ---------------- */

document.addEventListener("keydown",(e)=>{

if(e.key==="Home"){

window.scrollTo({

top:0,

behavior:"smooth"

});

}

});


/* ---------------- Console Message ---------------- */

console.log(

"%cMudit Portfolio Loaded",

"color:#60a5fa;font-size:18px;font-weight:bold;"

);

console.log(

"%cThanks for checking out the code!",

"color:#94a3b8;font-size:14px;"

);