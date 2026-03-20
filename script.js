// 🎬 INTRO

const introTextEl = document.getElementById("introText");
const introBox = document.getElementById("intro");
const loginPageEl = document.getElementById("loginPage");

const text = "A Special Surprise ❤️";
let i = 0;

function introTyping() {
    if (i < text.length) {
        introTextEl.innerHTML += text.charAt(i);
        i++;
        setTimeout(introTyping, 80);
    } else {

        // ⏳ dots animation
        let dots = 0;
        const dotInterval = setInterval(()=>{
            introTextEl.innerHTML = text + ".".repeat(dots % 4);
            dots++;
        },500);

        setTimeout(() => {
            clearInterval(dotInterval);
            introBox.style.display = "none";
            loginPageEl.style.display = "flex";
        }, 2500);
    }
}

introTyping();


// 💬 TOAST FUNCTION (IMPORTANT - alada rakha holo)
function showToast(msg){
    const toast = document.getElementById("toast");
    toast.innerHTML = msg;
    toast.style.display = "block";

    setTimeout(()=>{
        toast.style.display = "none";
    },3000);
}


// 🔐 LOGIN
function checkLogin(){
    const user = username.value;
    const pass = password.value;

    if(user==="piu_4_soumya" && pass==="LABANYA43"){

        loginPage.style.display="none";
        mainSite.style.display="block";

        music.play();

        // 💖 Welcome Toast
        setTimeout(()=>{
            showToast("Welcome My Queen 👑 💖<br>You just unlocked my heart ❤️");
        },500);

        start();

    }else{
        errorMsg.innerText="Wrong login 😜";
        loginPage.classList.add("shake");

        setTimeout(()=>{
            loginPage.classList.remove("shake");
        },500);
    }
}


// ❤️ MAIN START
function start(){

    // 👑 Title typing
    let t="Hey My Queen 👑";
    let j=0;
    function type(){
        if(j<t.length){
            title.innerHTML+=t[j++];
            setTimeout(type,80);
        }
    }
    type();

    // 📅 Counter
    
    // 📸 Slider
    let index=0;
    setInterval(()=>{
        index=(index+1)%3;
        slides.style.transform="translateX(-"+(index*100)+"%)";
    },3000);

    // 📱 Swipe
    let startX=0;
    slider.addEventListener("touchstart",e=>{
        startX=e.touches[0].clientX;
    });

    slider.addEventListener("touchend",e=>{
        let endX=e.changedTouches[0].clientX;

        if(startX-endX>50){
            index=(index+1)%3;
        }else if(endX-startX>50){
            index=(index-1+3)%3;
        }
        slides.style.transform="translateX(-"+(index*100)+"%)";
    });

    // 🖱️ Click
    slider.addEventListener("click",()=>{
        index=(index+1)%3;
        slides.style.transform="translateX(-"+(index*100)+"%)";
    });

    // 💬 Auto message
    setTimeout(()=>{
        showToast("Every moment with you feels like a dream 💭<br>And I never want to wake up ❤️");
    },4000);

    // 💌 Letter typing
    const letterText = "The day I met you... my life changed forever ❤️ You are the reason behind my smile 😊";
    let k=0;

    function typeL(){
        if(k<letterText.length){
            letter.innerHTML+=letterText[k++];
            setTimeout(typeL,40);
        }
    }
    typeL();
}


// ❤️ Love meter
function loveMeter(){
    let p=Math.floor(Math.random()*50)+50;
    loveResult.innerHTML="I love you "+p+"% ❤️<br>More than words can explain 💖";
}


// 💌 SECRET POPUP
function secretMessage(){
    const popup = document.getElementById("popup");
    const textEl = document.getElementById("popupText");

    popup.style.display = "flex";
    textEl.innerHTML = "";

    const message = "You are not just special... You are my whole world ❤️🥹 I never want to lose you 💖";
    let i = 0;

    function type(){
        if(i < message.length){
            textEl.innerHTML += message.charAt(i);
            i++;
            setTimeout(type, 40);
        }
    }
    type();

    // 💖 Hearts
    const interval = setInterval(()=>{
        const heart = document.createElement("div");
        heart.innerHTML = "💖";
        heart.classList.add("popup-heart");

        heart.style.left = Math.random()*100 + "%";
        heart.style.bottom = "0";

        document.querySelector(".popup-box").appendChild(heart);

        setTimeout(()=>heart.remove(),3000);
    },300);

    setTimeout(()=>clearInterval(interval),4000);
}

function closePopup(){
    document.getElementById("popup").style.display = "none";
}


// 🎤 Voice
function playVoice(){
    voice.play();
}