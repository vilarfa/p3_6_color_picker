let myfont;
let colorpicker;

function preload() {
  myfont = loadFont("../fonts/MinionPro-Regular.otf");
}

function setup() {
  let c = createCanvas(400, 400);
  c.parent("canvasWrapper");

  colorpicker = document.getElementById('colorpicker');
}

function draw() {
  background(colorpicker.value);
  textAlign(CENTER, CENTER);
  textSize(50);
  textFont(myfont);
  text("Buenos días", width / 2, height / 2);
}
