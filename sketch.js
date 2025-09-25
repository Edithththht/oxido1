let a, b, c;

      let color1, color2, color3, color4;
      let currentFill;

      let startFrame;
      let transitionStage = 0;
      let changeDuration = 300;

      let currentQuadrant = -1;
      let lastQuadrant = -1;

      function setup() {
        createCanvas(windowWidth, windowHeight);

        color1 = color(200);
        color2 = color(168, 106, 43);
        color3 = color(142, 64, 35);
        color4 = color(103, 72, 56);

        a = width / 2;
        b = height / 2;
        c = random(60, 90);

        currentFill = color1;
        startFrame = frameCount;
        background(200);
      }

      function draw() {
        let elapsed = frameCount - startFrame;

        if (transitionStage === 0) {
          let amt = constrain(map(elapsed, 0, changeDuration, 0, 1), 0, 1);
          currentFill = lerpColor(color1, color2, amt);
          if (elapsed > changeDuration) {
            transitionStage = 1;
            startFrame = frameCount;
          }
        } else if (transitionStage === 1) {
          let amt = constrain(map(elapsed, 0, changeDuration, 0, 1), 0, 1);
          currentFill = lerpColor(color2, color3, amt);
          if (elapsed > changeDuration) {
            transitionStage = 2;
            startFrame = frameCount;
          }
        } else if (transitionStage === 2) {
          let amt = constrain(map(elapsed, 0, changeDuration, 0, 1), 0, 1);
          currentFill = lerpColor(color3, color4, amt);
          if (elapsed > changeDuration) {
            currentFill = color4;
            transitionStage = 3;
          }
        }

        fill(currentFill);
        noStroke();
        ellipse(pmouseX + random(-70, 70), pmouseY + random(-70, 70), c, c);

       
        if (mouseX < a && mouseY < b) {
          currentQuadrant = 0;
        } else if (mouseX >= a && mouseY < b) {
          currentQuadrant = 1; 
        } else if (mouseX < a && mouseY >= b) {
          currentQuadrant = 2; 
        } else {
          currentQuadrant = 3; 
        }

        
        if (currentQuadrant !== lastQuadrant) {
          currentFill = color1;
          transitionStage = 0;
          startFrame = frameCount;
        }

        lastQuadrant = currentQuadrant;
      }

      function keyPressed() {
        if (key === ' ') {
          background(200);
          currentFill = color1;
          transitionStage = 0;
          startFrame = frameCount;
          
        }
      }