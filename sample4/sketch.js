let TOTAL = 120;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  let step = (frameCount % TOTAL) / TOTAL; // 0~1 반복
  let ang = TWO_PI * step;

  // 1. 색상 변화: 배경 3색에 대해 순환
  colorMode(HSB, 360, 100, 100);
  let h = 360 * step;
  background(h, 18, 96);
  noStroke();
  fill(h, 75, 90);
  rect(0, 0, 300, 400);
  fill((h + 120) % 360, 65, 90);
  rect(300, 0, 300, 200);
  fill((h + 220) % 360, 65, 85);
  rect(300, 200, 300, 200);
  colorMode(RGB, 255);

  // 생선
  let fishY = sin(ang) * 18;
  let fs = 1 + sin(ang * 2) * 0.08;
  push();
  translate(500, 80 + fishY);
  scale(fs);
  noStroke();
  fill("#FFA07A");
  ellipse(0, 0, 80, 40);
  fill("#FF7F50");
  triangle(40, 0, 70, -20, 70, 20);
  fill(255);
  ellipse(-20, -5, 10, 10);
  fill(0);
  ellipse(-22, -5, 5, 5);
  pop();

  // 2. 크기 변화: 고양이
  let breath = 1 + sin(ang * 2) * 0.045;
  let body = lerpColor(color("#4682B4"), color("#00CED1"), (sin(ang) + 1) / 2);
  push();
  translate(300, 250);
  scale(breath);
  translate(-300, -250);

  // 몸통
  noStroke();
  fill(body);
  rect(220, 120, 250, 160, 20);
  // 몸통 뒷부분
  fill("#FFD700");
  ellipse(470, 200, 100, 160);

  // 발
  fill("#4169E1");
  rect(240, 320, 30, 50, 5);

  fill("#FFD700");
  rect(300, 320, 30, 50, 5);

  fill("#DC143C");
  rect(420, 310, 35, 60, 8);

  fill("#4682B4");
  rect(470, 300, 35, 60, 8);

  // 꼬리
  let wag = sin(ang * 3) * 6;
  fill("#4169E1");
  rect(520 + wag, 150, 25, 25, 25, 25, 0, 0);

  fill("#FFD700");
  rect(520 + wag, 175, 25, 25);

  fill("#DC143C");
  rect(520 + wag, 200, 25, 25, 0, 0, 25, 25);

  // 머리
  fill(body);
  ellipse(220, 180, 160, 160);

  // 귀
  stroke(0);
  strokeWeight(2);
  fill(body);
  triangle(160, 110, 210, 50, 220, 110);
  noStroke();
  fill("#FFD700");
  triangle(250, 110, 290, 40, 320, 110);

  // 눈
  let look = sin(ang) * 4;
  fill(0);
  ellipse(200 + look, 170, 25, 25);
  fill("#FF4500");
  ellipse(260 + look, 160, 15, 15);

  // 코
  fill("#DC143C");
  triangle(230, 200, 250, 200, 240, 215);

  // 수염
  stroke(0);
  strokeWeight(1.5);
  line(200, 210, 130, 230);
  line(200, 220, 140, 250);
  line(260, 210, 330, 230);
  line(260, 220, 320, 250);
  pop();
}

function keyPressed() {
  if (key === "s") saveGif("cat_animation", 4); // GIF저장
}
