let whackImgs = null

function loadWhackImgs() {
    if (whackImgs) return
    whackImgs = {
        hammer: loadImage("assets/hammer.png"),
        background: loadImage("assets/background-whackamole.png"),
        head: loadImage("assets/asta.png")
    }
}

class Whackamole extends Game {
    constructor() {
        super(20)
        loadWhackImgs()
        this.clickHandler = null

        // brøkdele af skærmen, så hullerne passer til baggrunden
        const xPositions = [0.142, 0.37, 0.614, 0.852]
        const yPositions = [0.357, 0.567, 0.791]
        this.holes = yPositions.flatMap(y => xPositions.map(x => new Mole(x, y)))
    }

    start() { // starter spillet, sætter event listener op
        super.start()
        this.holes.forEach(h => h.goDown())
        noCursor() // tegner hammeren

        this.clickHandler = () => this.mousePressed()
        canvas.elt.addEventListener("mousedown", this.clickHandler)
    }

    stop() { // fjerner event listener, så der ikke bliver registreret klik, når spillet er stoppet
        if (this.clickHandler) {
            canvas.elt.removeEventListener("mousedown", this.clickHandler)
            this.clickHandler = null
        }
    }

    update() { // kun et hoved oppe ad gangen
        if (!this.holes.some(h => h.isUp) && random() < 0.05) {
            random(this.holes).goUp()
        }
    }

    draw() {
        imageMode(CORNER)
        image(whackImgs.background, 0, 0, width, height)
        this.holes.forEach(h => h.draw())
        this.drawHammer()
    }

    mousePressed() { // finder det hoved, der er ramt (hvis der er et)
        const hit = this.holes.find(h => h.isHit(mouseX, mouseY))
        if (hit) {
            hit.goDown()
            this.score++
        }
    }

    drawHammer() {
        const size = width * 0.1
        push()
        translate(mouseX, mouseY)
        if (mouseIsPressed) rotate(-0.6)
        imageMode(CENTER)
        image(whackImgs.hammer, size * 0.28, size * 0.28, size, size)
        pop()
    }
}

class Mole {
    constructor(fx, fy) {
        this.fx = fx // brøkdel af bredden
        this.fy = fy // brøkdel af højden
        this.upUntil = 0
    }

    get isUp() { return millis() < this.upUntil } // oppe, så længe tiden ikke er gået
    get x() { return width * this.fx }
    get headY() { return height * (this.fy - 0.056) }
    get headW() { return width * 0.12 }
    get headH() { return this.headW * 1.35 }

    goUp() { this.upUntil = millis() + 1000 } // oppe i 1 sekund
    goDown() { this.upUntil = 0 }

    isHit(mx, my) {
        return this.isUp && dist(mx, my, this.x, this.headY) < this.headW * 0.6
    }

    draw() { // tegner kun hovedet, hvis den er oppe
        if (!this.isUp) return
        imageMode(CENTER)
        image(whackImgs.head, this.x, this.headY, this.headW, this.headH)
    }
}