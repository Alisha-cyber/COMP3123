//Question 1

function capitalize(str) {
  return str.split(" ").map(w => w[0].toUpperCase() + w.slice(1)).join(" ");
}

console.log(capitalize("the quick brown fox"));


//Question 2
function max(a, b, c) {
  if (a >= b && a >= c) {
    return a;
  } else if (b >= a && b >= c) {
    return b;
  } else {
    return c;
  }
}

console.log(max(1, 0, 1));     // 1
console.log(max(0, -10, -20)); // 0
console.log(max(1000, 510, 440)); // 1000


//Question 3
function right(str) {
  if (str.length < 3) {
    return str; 
  }
  return str.slice(-3) + str.slice(0, str.length - 3);
}

console.log(right("Python"));      // honPyt
console.log(right("JavaScript"));  // iptJavaScr
console.log(right("Hi"));          // Hi

//Question 4
function angle_Type(angle) {
  if (angle > 0 && angle < 90) {
    return "Acute angle";
  } else if (angle === 90) {
    return "Right angle";
  } else if (angle > 90 && angle < 180) {
    return "Obtuse angle";
  } else if (angle === 180) {
    return "Straight angle";
  } else {
    return "Invalid angle";
  }
}

console.log(angle_Type(47));   // Acute angle
console.log(angle_Type(90));   // Right angle
console.log(angle_Type(145));  // Obtuse angle
console.log(angle_Type(180));  // Straight angle
