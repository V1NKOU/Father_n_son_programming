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

function setup(){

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

    typeTextAndAnimate(gameInfo[document.querySelector(".selected").id].description, "#spil-beskrivelse", 30)
}

function typeTextAndAnimate(text,to,delayMs) {
    clearInterval(typingInterval)
    const el = document.querySelector(to)
    el.textContent =""
    let i = 1
    let c = -1
    let photo1 = "./assets/simonHead.png"
    let photo2 = "./assets/simonBabyHead.png"
    typingInterval = setInterval(() => {
        el.textContent = text.slice(0,i)
        i++
        if (i > text.length) {
            document.getElementById("forsideSimonHead").src = photo1
            clearInterval(typingInterval)
        }
        if (i % 5 == 0) {
            c *= -1
            if (c==1) document.getElementById("forsideSimonHead").src = photo1
            if (c==-1) document.getElementById("forsideSimonHead").src = photo2
        }
    },delayMs)
}