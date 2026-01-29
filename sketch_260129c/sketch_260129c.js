// Opgave 1: Concept of coding
// Spørgsmål 6: Når farver overlapper, vil den sidst tegnede farve være den synlige

function setup() {
  createCanvas(400, 200);
  background(220); // lys baggrund
  textSize(20);

  // Trin 1
  console.log("Wake up");
  fill(255, 0, 0); // rød
  text("Wake up", 50, 50);

  // Trin 2
  console.log("Brush teeth");
  fill(0, 255, 0); // grøn
  text("Brush teeth", 50, 80);

  // Trin 3
  console.log("Eat breakfast");
  fill(0, 0, 255); // blå
  text("Eat breakfast", 50, 110);

  // Trin 4
  console.log("Leave house");
  fill(255, 165, 0); // orange
  text("Leave house", 50, 140);
}
