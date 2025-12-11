//Plane race reload
let planes = [];
let colors = ['red', 'orange', 'yellow', 'green', 'blue'];
let winner = null;
let raceOver = false;
let finishX;

function setup() {
	createCanvas(800, 400);
	finishX = width - 80;

	// randomly choose a winner
	let chosenWinner = floor(random(0, colors.length));

	// create 5 planes
	for (let i = 0; i < 5; i++) {
		let y = 80 + i * 60;
		let p = {
			x: 50,
			y: y,
			color: colors[i],
			// random speed
      speed: random(2, 5)
		};
		planes.push(p);
	}
}

function draw() {
	drawSky();
	drawFinishLine();

	if (!raceOver) {
		for (let i = 0; i < planes.length; i++) {
			let p = planes[i];
			p.x += p.speed;
			drawPlane(p.x, p.y, p.color);
			if (p.x > finishX) {
				raceOver = true;
			}
		}
	} else {
		// draw all planes in their final positions
		for (let p of planes) {
			drawPlane(p.x, p.y, p.color);
		}
		// determine the winner
		if (winner === null) {
			let farthest = planes[0];
			for (let p of planes) {
				if (p.x > farthest.x) farthest = p;
			}
			winner = farthest.color;
		}
		showWinner(winner);
	}
}

function drawSky() {
	background(173, 216, 230); // light blue
	noStroke();
	//clouds
	fill(255);
	drawCloud(120, 80);
	drawCloud(300, 50);
	drawCloud(520, 100);
}

function drawCloud(cx, cy) {
	ellipse(cx, cy, 60, 40);
	ellipse(cx + 25, cy + 5, 50, 34);
	ellipse(cx - 25, cy + 5, 50, 34);
}

function drawFinishLine() {
	stroke(0);
	strokeWeight(2);
	line(finishX, 0, finishX, height);
	// small checkered boxes
	let boxSize = 10;
	for (let y = 0; y < height; y += boxSize) {
		if (((y / boxSize) % 2) === 0) fill(0); else fill(255);
		noStroke();
		rect(finishX - boxSize, y, boxSize, boxSize);
	}
}

function drawPlane(x, y, patternColor) {
	push();
	translate(x, y);
	// body
	fill(255);
	noStroke();
	rectMode(CENTER);
	rect(0, 0, 60, 18, 6);

	triangle(30, -8, 30, 8, 42, 0);
	
	triangle(-30, -6, -30, 6, -42, 0);
	// wing
	fill(255);
	triangle(-5, 0, 10, -18, 10, 18);
	// colored pattern stripe
	fill(patternColor);
	rect(-5, 0, 30, 8, 4);
	// little cockpit
	fill(100, 180, 255, 180);
	rect(8, -4, 14, 8, 3);
	pop();
}

function showWinner(colorName) {
	fill(0);
	textSize(20);
	textAlign(LEFT, TOP);
	text('Winner: ' + colorName, 10, 10);
}

