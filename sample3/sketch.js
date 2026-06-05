let pupilX = 0,
  pupilY = 0; // 눈동자 오프셋
let blink = 0; // 깜빡임 (0: 뜸, 1: 감음)
let isBlinking = false;
let blinkTimer = 0;
let shy = false;
let shyTimer = 0;
let bob = 0; // 몸 위아래 움직임

function setup() {
  createCanvas(400, 600);
  angleMode(RADIANS);
}

function draw() {
  background(255, 248, 240);
  bob = sin(frameCount * 0.05) * 2;

  // 깜빡임 타이머
  if (isBlinking) {
    blinkTimer++;
    if (blinkTimer < 6) blink = blinkTimer / 6;
    else if (blinkTimer < 12) blink = 1 - (blinkTimer - 6) / 6;
    else {
      isBlinking = false;
      blinkTimer = 0;
      blink = 0;
    }
  }

  // shy 타이머
  if (shy) {
    shyTimer++;
    if (shyTimer > 60) {
      shy = false;
      shyTimer = 0;
    }
  }

  // 눈동자 - 마우스 트래킹
  let targetX = constrain((mouseX - 200) / 40, -6, 6);
  let targetY = constrain((mouseY - 300) / 40, -5, 5);
  pupilX = lerp(pupilX, targetX, 0.15);
  pupilY = lerp(pupilY, targetY, 0.15);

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

  // 얼굴, 목, 귀
  fill(245, 197, 163);
  noStroke();
  ellipse(200, 320, 200, 240);
  rect(176, 428, 48, 68, 8);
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

  // 왼쪽 눈 (흰자)
  fill(255);
  noStroke();
  ellipse(160, 297, 52, 44 * (1 - blink));
  // 오른쪽 눈 (흰자)
  ellipse(240, 297, 52, 44 * (1 - blink));

  // 눈동자 (깜빡이지 않을 때만)
  if (blink < 0.8) {
    fill(91, 58, 26);
    ellipse(160 + pupilX, 299 + pupilY, 32, 32 * (1 - blink));
    ellipse(240 + pupilX, 299 + pupilY, 32, 32 * (1 - blink));
    fill(26, 10, 0);
    ellipse(160 + pupilX, 299 + pupilY, 18, 18 * (1 - blink));
    ellipse(240 + pupilX, 299 + pupilY, 18, 18 * (1 - blink));
    fill(255);
    ellipse(166 + pupilX, 293 + pupilY, 10, 10 * (1 - blink));
    ellipse(246 + pupilX, 293 + pupilY, 10, 10 * (1 - blink));
  }

  // 속눈썹
  stroke(44, 26, 14);
  strokeWeight(2);
  line(142, 278, 136, 271);
  line(160, 276, 160, 268);
  line(178, 278, 184, 271);
  line(222, 278, 216, 271);
  line(240, 276, 240, 268);
  line(258, 278, 264, 271);

  // 안경
  noFill();
  stroke(51, 51, 51);
  strokeWeight(3);
  ellipse(160, 297, 60, 60);
  ellipse(240, 297, 60, 60);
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

  // 볼터치 (클릭 시 진해짐)
  noStroke();
  fill(255, 170, 170);
  drawingContext.globalAlpha = shy ? 0.7 : 0.35;
  let cheekSize = shy ? 56 : 48;
  ellipse(148, 356, cheekSize, 30);
  ellipse(252, 356, cheekSize, 30);
  drawingContext.globalAlpha = 1.0;

  // 입 (기본 or 부끄러울 때 웃는 입)
  stroke(196, 96, 106);
  strokeWeight(3.5);
  noFill();
  if (shy) {
    // 웃는 입
    arc(200, 370, 56, 36, 0, PI);
    fill(232, 144, 154);
    noStroke();
    arc(200, 370, 56, 36, 0, PI, CHORD);
  } else {
    arc(200, 374, 52, 30, 0, PI);
    fill(232, 144, 154);
    noStroke();
    arc(200, 374, 52, 16, PI, TWO_PI, CHORD);
    fill(212, 112, 122);
    arc(200, 382, 48, 20, 0, PI, CHORD);
  }

  // 상체 (기울기 영향 X)
  fill(108, 142, 191);
  noStroke();
  beginShape();
  vertex(40, 600);
  vertex(40, 560 + bob);
  bezierVertex(40, 540 + bob, 50, 520 + bob, 70, 510 + bob);
  bezierVertex(110, 492 + bob, 160, 488 + bob, 200, 490 + bob);
  bezierVertex(240, 488 + bob, 290, 492 + bob, 330, 510 + bob);
  bezierVertex(350, 520 + bob, 360, 540 + bob, 360, 560 + bob);
  vertex(360, 600);
  endShape(CLOSE);
}

function mousePressed() {
  shy = true;
  shyTimer = 0;
}

function keyPressed() {
  if (key === " ") {
    isBlinking = true;
    blinkTimer = 0;
  }
  if (key === "g" || key === "G") {
    saveGif("character.gif", 3);
  }
}
