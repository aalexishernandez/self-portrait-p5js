function setup() {
  createCanvas(400, 400);
  background(220);

  // Head
  fill(180, 130, 80);
  ellipse(200, 200, 180, 180);

  // Eyes (white part)
  fill(255);
  ellipse(165, 180, 40, 40);
  ellipse(235, 180, 40, 40);

  // Pupils
  fill(0);
  ellipse(165, 180, 15, 15);
  ellipse(235, 180, 15, 15);

  // Mouth
  stroke(0);
  strokeWeight(4);
  line(160, 240, 240, 240);
}

function draw() {
  // empty on purpose
}
