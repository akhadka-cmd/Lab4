// Closure to create a square function
function createSquare() {
  return function (num) {
    return num * num;
  };
}

// Create the closure function
const square = createSquare();
