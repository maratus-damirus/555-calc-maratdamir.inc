let n = 10;
let amp = 50;
let duty = 50;
let slider;

function setup() {
  let canvas = createCanvas(500, 500);
  canvas.parent("pwm");
  slider = createSlider(0, 100, 50);
  slider.parent("pwm");
}

function draw() {
  background(5, 20, 10);     // clear the canvas every frame
  stroke(60, 255, 122);
  strokeWeight(2);
  drawingContext.shadowColor = "rgba(60, 255, 122, 0.8)";
  drawingContext.shadowBlur = 8;
  let period = width / n;
  translate(0, height / 2);
  duty = slider.value();

  let x1 = 0;                // start from the left edge every frame
  let y1 = 0;
  for (let i = 0; i < 2 * n; i++) {
    if (i % 2 == 0) {
      let x2 = x1 + period * (duty / 100);
      line(x1, y1, x2, y1);
      x1 = x2;
      line(x1, y1, x2, y1 + amp);
    }
    else {
      let x2 = x1 + period * (1 - (duty / 100));
      line(x1, y1 + amp, x2, y1 + amp);
      x1 = x2;
      line(x1, y1, x2, y1 + amp);
    }
  }

  noStroke();
  fill(60, 255, 122);
  textFont("Courier New");
  textSize(18);
  text(`Duty cycle: ${duty} %`, 10, -60);
}

// Called from script.js after a calculation
function setDuty(D) {
  if (slider) slider.value(D);
}
