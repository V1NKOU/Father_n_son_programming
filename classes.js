const BOMB_START = 1
const BOMB_END = 0.2
const BOMB_ALPHA = 255 // opacity
const ROT_SPEED = 0.0008

function drawFit(img, x, y, size) {
    const s = size / max(img.width, img.height)
    image(img, x, y, img.width * s, img.height * s)
}

function drawCover(img) {
    const s = max(width / img.width, height / img.height)
    push()
    imageMode(CENTER)
    image(img, width / 2, height / 2, img.width * s, img.height * s)
    pop()
}

class Game {
    constructor(durationS = 20) {
        this.duration = durationS
        this.score = 0
        this.startTime = 0
    }
    start() {
        this.score = 0
        this.startTime = millis()
    }
    timeLeft() {
        return max(0, (this.duration - (millis() - this.startTime) / 1000))
    }
    isOver() {
        return this.timeLeft() <=0
    }
    progress() { return 1 - this.timeLeft() / this.duration }
    update() {}
    draw() {}
}

class Hiroshima extends Game{
    constructor() {
        super(20)
        this.score = 0
        this.player = this.player = new Player(width / 2, height / 2, 100, 5)
        this.bombs = []
        this.lastSpawn = 0
        this.inPoison = false
        this.difficulty = 1
    }

    start() {
        super.start()
        this.score = 0
        this.bombs = []
        this.lastSpawn = millis()
        this.player.position.set(width / 2, height / 2)
    }

    update() {
        const interval = lerp(1200, 300, this.progress())
        if (millis() - this.lastSpawn > interval) {
            this.bombs.push(new Bomb(random(width), random(height), max(50, Math.random()*400), 2, 800, 3000))
            this.lastSpawn = millis()
        }
        this.inPoison = false
        for (const b of this.bombs) {
            b.update()
            const hit = b.checkHit(this.player)
            if (hit === "explosion") this.score = max(0, this.score - 50 * this.difficulty)
            if (hit === "poison") this.inPoison = true
        }
        this.player.update(this.inPoison)
        if (!this.inPoison) this.score += deltaTime / 100
        this.bombs = this.bombs.filter(b=>!b.isGone())
    }
    draw() {
        drawCover(hiroshimaBg)
        this.bombs.forEach(b=>b.show())
        this.player.show()
    }
}


class Bomb extends Ball {
    constructor(x, y, diam, shrinkSpeed, explosionTime, poisonTime) {
        super(x, y, diam)
        this.explosionLength = explosionImg.gifProperties.frames.reduce((sum, f) => sum + (f.delay || 100), 0)
        this.innerDiam = this.diam
        this.shrinkSpeed = shrinkSpeed
        this.explosionTime = explosionTime
        this.poisonTime = poisonTime
        this.stage = "warning"
        this.timer = 0
        this.hasHit = false
    }
    update() {
        if (this.stage === "warning") {
            this.innerDiam -= this.shrinkSpeed
            if (this.innerDiam <= 0) { this.stage = "explosion"; this.timer = millis() }
        } else if (this.stage === "explosion" && millis() - this.timer > this.explosionLength) {
            this.stage = "poison"; this.timer = millis()
        } else if (this.stage === "poison" && millis() - this.timer > this.poisonTime) {
            this.stage = "gone"
        }
    }
    checkHit(player) {
        if (!this.hit(player)) return null
        if (this.stage === "explosion" && !this.hasHit) { this.hasHit = true; return "explosion" }
        if (this.stage === "poison") return "poison"
        return null
    }
    isGone() { return this.stage === "gone" }
    show() {
        const { x, y } = this.position
        push()
        imageMode(CENTER)
        if (this.stage === "warning") {
            noStroke(); fill(120, 120, 120, 110)
            circle(x, y, this.diam)
            const p = constrain(1 - this.innerDiam / this.diam, 0, 1)
            tint(255, BOMB_ALPHA)
            drawFit(bombImg, x, y, this.diam * lerp(BOMB_START, BOMB_END, p))   // big → small
        } else if (this.stage === "explosion") {
            explosionImg.setFrame(this.explosionFrame())
            drawFit(explosionImg, x, y, this.diam)
        } else if (this.stage === "poison") {
            translate(x, y)
            rotate((millis() - this.timer) * ROT_SPEED)
            drawFit(poisonImg, 0, 0, this.diam)
        }
        pop()
    }
    explosionFrame() {
        let t = millis() - this.timer
        const frames = explosionImg.gifProperties.frames
        for (let i = 0; i < frames.length; i++) {
            t -= frames[i].delay || 100
            if (t < 0) return i
        }
        return frames.length - 1
    }
    

}

class Player extends Ball {
    constructor(x, y, diam, speed) {
        super(x, y, diam, null, "white")
        this.speed = speed
        this.slowFactor = 0.4
    }
    update(slowed) {
        const s = this.speed * (slowed ? this.slowFactor : 1)
        const p = this.position
        if (keyIsDown(LEFT_ARROW)  || keyIsDown(65)) p.x -= s
        if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) p.x += s
        if (keyIsDown(UP_ARROW)    || keyIsDown(87)) p.y -= s
        if (keyIsDown(DOWN_ARROW)  || keyIsDown(83)) p.y += s
        p.x = constrain(p.x, this.diam / 2, width - this.diam / 2)
        p.y = constrain(p.y, this.diam / 2, height - this.diam / 2)
    }
    show() {
        push()
        imageMode(CENTER)
        drawFit(personImg, this.position.x, this.position.y, this.diam)
        pop()
    }
}