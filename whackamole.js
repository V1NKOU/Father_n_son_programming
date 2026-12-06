let holes = []; // array med alle huller
let score = 0; 
let hammerImg; 
let backgroundImg;
let headImg; 
let startTime = 0; 
let gameOver = false; 

const GAME_TIME = 20; 

function preload() {
  hammerImg = loadImage("assets/hammer.png");
  backgroundImg = loadImage("assets/background-whackamole.png");
  headImg = loadImage("assets/simonHead.png");
}

function setup() {
  createCanvas(windowWidth, windowHeight); 
  noCursor(); // skjuler musen så vi kan lave den til hammeren

  // laver 4 x 3 huller. Tallene er brøkdele af skærmen (0.14 = 14 % henne),
  // så hullerne passer til baggrunden, uanset hvor stor skærmen er
  let xPositions = [0.142, 0.37, 0.614, 0.852];
  let yPositions = [0.357, 0.567, 0.791];
  for (let y of yPositions) {
    for (let x of xPositions) {
      holes.push(new Mole(width * x, height * y));
    }
  }

  startTime = millis();
}

function draw() {
  image(backgroundImg, 0, 0, width, height);

  let timeLeft = GAME_TIME - floor((millis() - startTime) / 1000);
  if (timeLeft <= 0) {
    gameOver = true;
  }

  if (!gameOver) {
    // gør så der kun kan være ét hoved oppe ad gangen
    let someoneIsUp = holes.some((hole) => hole.isUp);
    if (!someoneIsUp && random() < 0.05) {
      random(holes).goUp();
    }
  }

  for (let hole of holes) {
    if (!gameOver) {
      hole.update();
    }
    hole.draw();
  }

 
  fill(255);
  stroke(0);
  strokeWeight(5);
  textAlign(LEFT);
  textSize(28);
  text("Point: " + score, 15, 35);
  textAlign(RIGHT);
  text("Tid: " + max(timeLeft, 0), width - 15, 35);
  noStroke();

  if (gameOver) {
    showEndScreen();
  }

  drawHammer();
}

function showEndScreen() {
  fill(0, 180);
  rect(0, 0, width, height);
  fill(255);
  textAlign(CENTER);
  textSize(48);
  text("Tiden er gået!", width / 2, height / 2 - 20);
  textSize(30);
  text("Du fik " + score + " point", width / 2, height / 2 + 30);
  textSize(20);
  text("Klik for at spille igen", width / 2, height / 2 + 75);
}

function drawHammer() {
  let hammerSize = width * 0.1; // hammeren er 10 % af skærmens bredde

  push();
  translate(mouseX, mouseY);
  if (mouseIsPressed) {
    rotate(-0.6); // hammeren svinger, når man klikker
  }
  imageMode(CENTER);
  image(hammerImg, hammerSize * 0.28, hammerSize * 0.28, hammerSize, hammerSize);
  pop();
}

function mousePressed() {
  if (gameOver) {
    newGame();
    return;
  }
  for (let hole of holes) {
    if (hole.isHit(mouseX, mouseY)) {
      hole.goDown();
      score++;
    }
  }
}

function newGame() {
  score = 0;
  gameOver = false;
  startTime = millis();
  for (let hole of holes) {
    hole.goDown();
  }
}

// et hul med et hoved, der kan være oppe eller nede
class Mole {
  constructor(x, y) {
    this.x = x; // hullets x-position
    this.y = y; // hullets y-position
    this.isUp = false; // om hovedet er oppe
    this.timer = 0; // tæller frames
  }

  goUp() {
    this.isUp = true;
    this.timer = 60; // oppe i ca. 1 sekund
  }

  goDown() {
    this.isUp = false;
  }

  update() {
    if (this.isUp) {
      this.timer--;
      if (this.timer <= 0) {
        this.goDown();
      }
    }
  }

  headWidth() {
    return width * 0.20; 
  }

  headHeight() {
    return this.headWidth() * 1.35;
  }

  isHit(mx, my) {
    if (!this.isUp) {
      return false; // man kan kun score, når hovedet er oppe
    }

    // cirkel rundt om hovedet: ramt, hvis musen er inde i cirklen
    let headY = this.y - height * 0.056; // hovedets midte
    let radius = this.headWidth() * 0.6; // cirklens radius
    return dist(mx, my, this.x, headY) < radius;
  }

  draw() {
    // hullet er en del af baggrunden, så vi tegner kun hovedet
    if (this.isUp) {
      imageMode(CENTER);
      image(headImg, this.x, this.y - height * 0.056, this.headWidth(), this.headHeight());
      imageMode(CORNER);
    }
  }
}