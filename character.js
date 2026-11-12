//body
function draw() {
  fill("beige");
  stroke("");
  rect(200, 100, 60, 90, 20);

  //left ear
    fill("blue");
    stroke("black");
    ellipse(210,67,30,70);
    //right ear
    fill("blue");
    ellipse(250,67,30,70);
    
//left eye
stroke("black");
circle(215,125,25);
//left inner eye
fill("black");
stroke('black');
circle(215,130,10);
//right eye
fill("blue");
circle(245,125,25);
//right inner eye
fill("black");
stroke('black');
circle(245,130,10);
}