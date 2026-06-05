function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(245);
  noStroke();
  fill("#FF8C00");
  rect(0, 0, 300, 400);
  fill("#7B68EE");
  rect(300, 0, 300, 200);
  fill("#32CD32");
  rect(300, 200, 300, 200);

  // 몸통
  noStroke();
  fill("#4682B4");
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
  noStroke();
  fill("#4169E1");
  rect(520, 150, 25, 25, 25, 25, 0, 0);

  fill("#FFD700");
  rect(520, 175, 25, 25);

  fill("#DC143C");
  rect(520, 200, 25, 25, 0, 0, 25, 25);

  //   fill('#32CD32');
  //   rect(520, 225, 25, 25);

  // 머리
  fill("#4169E1");
  ellipse(220, 180, 160, 160);

  // 귀 - 왼쪽
  stroke(0);
  strokeWeight(2);
  fill("#4169E1");
  triangle(160, 110, 210, 50, 220, 110);
  strokeWeight(1);
  // 귀 - 오른쪽
  noStroke();
  fill("#FFD700");
  triangle(250, 110, 290, 40, 320, 110);

  // 눈
  fill(0);
  ellipse(200, 170, 25, 25);
  fill("#FF4500");
  ellipse(260, 160, 15, 15);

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

  // 생선
  noStroke();
  fill("#FFA07A");
  ellipse(500, 80, 80, 40);
  // 생선 꼬리
  fill("#FF7F50");
  triangle(540, 80, 570, 60, 570, 100);
  // 생선 눈
  fill(255);
  ellipse(480, 75, 10, 10);
  fill(0);
  ellipse(478, 75, 5, 5);
}
