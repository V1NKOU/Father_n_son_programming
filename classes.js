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
        this.player = new Player(width/2, height/2, 20, playerImgs, 5)
        this.bombs = []
        this.lastSpawn = 0
        this.inPoison = false
        this.difficulty = 1
    }

    start() {
        super.start()
        this.bombs = []
        this.lastSpawn = millis()
        this.player.x = width/2
        this.player.y = height/2
    }

    update() {
        const interval = lerp(1200, 300, this.progress())
        if (millis() - this.lastSpawn > interval) {
            this.bombs.push(new Bomb(random(width), random(height), 80, 2, 800, 3000, bombImgs))
            this.lastSpawn = millis()
        }
        this.inPoison = false
        for (const b of this.bombs) {
            b.update
            const hit = b.checkHit(this.player)
            if (hit == explosion) this.score = max(0, this.score - 50*this.difficulty)
            if (hit == explosion) this.inPoison = true
        }
        this.player.update(this.inPoison)
        if (!this.inPoison) this.score += deltaTime / 100
        this.bombs = this.bombs.filter(b=>!b.isGone())
    }
    draw() {
        //...
    }
}