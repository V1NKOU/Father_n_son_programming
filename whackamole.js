let hul = [];
let point = 0;
let head = null;

function preload() {
  head = loadImage("simonHead.png", () => {}, () => { head = null; });
}

function setup() {
  createCanvas(600, 600);

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      hul.push(new Mole(150 + col * 150, 150 + row * 150));
    }
  }
}
