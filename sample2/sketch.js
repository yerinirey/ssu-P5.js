function setup() {
  createCanvas(400, 600);
  noLoop();
}

function draw() {
  background(255, 248, 240);

  // 머리 베이스
  fill(44, 26, 14);
  noStroke();
  beginShape();
  vertex(200, 145);
  bezierVertex(255, 145, 318, 175, 318, 230);
  bezierVertex(318, 310, 310, 400, 295, 470);
  bezierVertex(280, 520, 260, 545, 240, 555);
  bezierVertex(225, 562, 210, 565, 200, 565);
  bezierVertex(190, 565, 175, 562, 160, 555);
  bezierVertex(140, 545, 120, 520, 105, 470);
  bezierVertex(90, 400, 82, 310, 82, 230);
  bezierVertex(82, 175, 145, 145, 200, 145);
  endShape(CLOSE);
  // 얼굴
  fill(245, 197, 163);
  noStroke();
  ellipse(200, 320, 200, 240);
  // 목
  fill(245, 197, 163);
  rect(176, 428, 48, 68, 8);
  // 귀
  fill(240, 176, 144);
  ellipse(103, 315, 28, 36);
  ellipse(297, 315, 28, 36);
  // 앞머리
  fill(44, 26, 14);
  noStroke();
  beginShape();
  vertex(96, 235);
  bezierVertex(96, 190, 140, 168, 200, 168);
  bezierVertex(260, 168, 304, 190, 304, 220);
  vertex(304, 260);
  vertex(96, 260);
  endShape(CLOSE);
  // 왼쪽 눈
  fill(255);
  noStroke();
  ellipse(160, 297, 52, 44);
  fill(91, 58, 26);
  ellipse(160, 299, 32, 32);
  fill(26, 10, 0);
  ellipse(160, 299, 18, 18);
  fill(255);
  ellipse(166, 293, 10, 10);

  // 오른쪽 눈
  fill(255);
  noStroke();
  ellipse(240, 297, 52, 44);
  fill(91, 58, 26);
  ellipse(240, 299, 32, 32);
  fill(26, 10, 0);
  ellipse(240, 299, 18, 18);
  fill(255);
  ellipse(246, 293, 10, 10);

  // 속눈썹
  stroke(44, 26, 14);
  strokeWeight(2);

  // 왼쪽 속눈썹
  line(142, 278, 136, 271);
  line(160, 276, 160, 268);
  line(178, 278, 184, 271);

  // 오른쪽 속눈썹
  line(222, 278, 216, 271);
  line(240, 276, 240, 268);
  line(258, 278, 264, 271);

  // 동그란 안경
  noFill();
  stroke(51, 51, 51);
  strokeWeight(3);
  ellipse(160, 297, 60, 60);
  ellipse(240, 297, 60, 60);
  strokeWeight(3);
  line(190, 297, 210, 297);
  strokeWeight(2.5);
  line(130, 297, 106, 302);
  line(270, 297, 294, 302);

  // 코
  fill(232, 168, 130);
  noStroke();
  ellipse(200, 340, 20, 12);
  stroke(212, 149, 122);
  strokeWeight(2);
  noFill();
  arc(200, 343, 20, 14, 0, PI);
  noStroke();
  fill(255, 255, 255, 120);
  ellipse(204, 336, 6, 4);

  // 볼터치
  noStroke();
  fill(255, 170, 170);
  drawingContext.globalAlpha = 0.35;
  ellipse(148, 356, 48, 26);
  ellipse(252, 356, 48, 26);
  drawingContext.globalAlpha = 1.0;

  // 입
  stroke(196, 96, 106);
  strokeWeight(3.5);
  noFill();
  arc(200, 374, 52, 30, 0, PI);
  fill(232, 144, 154);
  noStroke();
  arc(200, 374, 52, 16, PI, TWO_PI, CHORD);
  fill(212, 112, 122);
  arc(200, 382, 48, 20, 0, PI, CHORD);

  // 상체
  fill(108, 142, 191);
  noStroke();
  beginShape();
  vertex(40, 600);
  vertex(40, 560);
  bezierVertex(40, 540, 50, 520, 70, 510);
  bezierVertex(110, 492, 160, 488, 200, 490);
  bezierVertex(240, 488, 290, 492, 330, 510);
  bezierVertex(350, 520, 360, 540, 360, 560);
  vertex(360, 600);
  endShape(CLOSE);
}
