//Holy peak index js
const gameInfo = {
    spotlight:{
        name:"Spotlight",
        description:"John har været uartig og taget noget der ikke er hans, og er nødt til at blive straffet. Hold lyset på ham så længe som muligt, og så bedømmer jeg din indsats. Bonus point hvis ikke du fejler btw."
    },
    hiroshima:{
        name:"Hiroshima",
        description:"Victors tid er fucking ovre. Jeg sender en bomberegn ned over ham, og så er dit mål at undgå dem. Din score stiger konstant, men pas på du ikke bliver ramt, for så tager jeg lidt af dine point."
    },
    whackamole:{
        name:"Whackamole",
        description:"Asta, den lille slyngel, har for længe pisset mig af. Bank hende med hammeren så hurtigt som muligt når hun dukker op fra hullerne."
    }
}
let images = {}
let typingInterval
function setup(){

    loadImgs()

    const games = document.querySelectorAll('.spil')
    for (let i=0; i < games.length; i++) {
        games[i].addEventListener('mouseenter', () => {
            if (games[i].classList.contains('selected')) return
            document.querySelector('.selected').classList.remove('selected')
            games[i].classList.add('selected')
            typeTextAndAnimate(gameInfo[games[i].id].description, "#spil-beskrivelse", 30)
        })
        //games[i].addEventListener()
        //document.getElementById("spil-beskrivelse").textContent = gameInfo.spotlight.description
    }


    //SPLASHSCREEN STUFF
    setTimeout(()=> {document.getElementById("splash-simon").src = images.simonFullBody1},4687)
    setTimeout(()=> {document.getElementById("splash-simon").src = images.simonFullBody2},4875)


    setTimeout(()=> {
        typeTextAndAnimate(gameInfo[document.querySelector(".selected").id].description, "#spil-beskrivelse", 30)
        document.getElementById("splash").style.display = "none"
    }, 6000)

    
}

function loadImgs() {
    images = {
        hand:"./assets/hand.webp",
        hiroshimaImg:"./assets/hiroshima.jpg",
        spotlightImg:"./assets/spotlightBg3.jpg",
        whackamoleImg:"./assets/whackamoleBg.jpg",
        lightSimon:"./assets/lightSimon.png",
        simonHalfHead:"./assets/simonBabyHead.png",
        simonHead:"./assets/simonHead.png",
        mainBg:"./assets/simonBg.png",
        simonHalfBody:"./assets/simonBody.png",
        simonFullBody0:"./assets/suitedSimon0.png",
        simonFullBody1:"./assets/suitedSimon1.png",
        simonFullBody2:"./assets/suitedSimon2.png",
        bibiKiss:"./assets/bibiKiss.png",
        trumpKiss:"./assets/trumpKiss.png"
    }
    Object.values(images).forEach(src => {
        new Image().src = src
    })
}

function typeTextAndAnimate(text,to,delayMs) {
    clearInterval(typingInterval)
    const el = document.querySelector(to)
    el.textContent =""
    let i = 1
    let c = -1
    let photo1 = images.simonHead
    let photo2 = images.simonHalfHead
    typingInterval = setInterval(() => {
        el.textContent = text.slice(0,i)
        i++
        if (i > text.length) {
            clearInterval(typingInterval)
            document.getElementById("forsideSimonHead").src = photo1
            return
        }
        if (i % 6 == 0) {
            c *= -1
            if (c==1) document.getElementById("forsideSimonHead").src = photo1
            if (c==-1) document.getElementById("forsideSimonHead").src = photo2
        }
    },delayMs)
}