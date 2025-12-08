/// Configuration
///////////////////
let bodies = [];
let numBodies = 200;
let useOrbital = false;
let minRadius = 5;
let maxRadius = 15;
let backgroundColor = "black";
let velLimit = 8;
let gravity = 0.35;
//////////////
/// Global
/////////////
class Body {
  constructor() {
    this.pos = createVector(random(width), random(height));
    this.vel = createVector(random(-2, 2), random(-2, 2));
    this.radius = random(minRadius, maxRadius);
    this.r = random(255);
    this.g = random(255);
    this.b = random(255);
    this.noiseOffsetR = random(1,1000);
    this.noiseOffsetG = random(1000, 100000);
    this.noiseOffsetB = random(100000, 10000000);
  }
  
  update(otherBodies, myIndex) {
    for (let i = 0; i < otherBodies.length; i++) {
      if (i != myIndex) {
        let other = otherBodies[i];
        let diff = p5.Vector.sub(this.pos, other.pos);
        let distance = diff.mag();
        let minDistance = this.radius + other.radius;
        
        if (distance > 0 && distance < minDistance) {
          diff.normalize();
          let repulsionStrength = (minDistance - distance) / minDistance;
          let repulsionForce = p5.Vector.mult(diff, repulsionStrength * 0.5);
          this.vel.add(repulsionForce);
        }
      }
    }
    
    let mouse = createVector(mouseX, mouseY);
    let dir = p5.Vector.sub(mouse, this.pos);
    let distance = dir.mag();
    if (distance > 0) {
    
      dir.normalize();
      //console.log(dir);

      
      let gravityForce = p5.Vector.mult(dir, gravity);

      this.vel.add(gravityForce);
      
      
      if(useOrbital || mouseIsPressed){
        let tangent = createVector(-dir.y, dir.x);
        let orbitalSpeed = 0.3;
        let orbitalForce = p5.Vector.mult(tangent, orbitalSpeed);
        this.vel.add(orbitalForce);
      }
    }
    this.vel.limit(velLimit);

    this.pos.add(this.vel);
    
    if (this.pos.x < 0 || this.pos.x > width) this.vel.x *= -1;
    if (this.pos.y < 0 || this.pos.y > height) this.vel.y *= -1;
  }
  
  display() {
    let t = frameCount * 0.01;
    this.r = map(noise(this.noiseOffsetR + t), 0, 1, 1, 255);
    this.g = map(noise(this.noiseOffsetG + t), 0, 1, 1, 255);
    this.b = map(noise(this.noiseOffsetB + t), 0, 1, 1, 255);
    
    fill(this.r, this.g, this.b);
    circle(this.pos.x, this.pos.y, this.radius * 2);
  }
}

///////////
/// Sketch
///////////
function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke()
  for (let i = 0; i < numBodies; i++) {
    bodies.push(new Body());
  }
}

function draw() {
  background(backgroundColor);
  for (let i = 0; i < bodies.length; i++) {
    bodies[i].update(bodies, i);
    bodies[i].display();
  }
}

