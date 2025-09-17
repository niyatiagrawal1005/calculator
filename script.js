let display = document.getElementById("display");
let result = document.getElementById("result");

function appendNumber(num) {
  display.value += num;
  liveResult();
}

function appendOperator(op) {
  if (display.value === "") return;
  let lastChar = display.value.slice(-1);
  if ("+-*/".includes(lastChar)) {
    display.value = display.value.slice(0, -1);
  }
  display.value += op;
}

function clearDisplay() {
  display.value = "";
  result.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
  liveResult();
}

/* Live Calculation */
function liveResult() {
  try {
    if (display.value !== "") {
      result.value = eval(display.value);
    } else {
      result.value = "";
    }
  } catch {
    result.value = "Error";
  }
}

function finalizeResult() {
  try {
    if (display.value !== "") {
      display.value = eval(display.value);
      result.value = "";
    }
  } catch {
    display.value = "Error";
    result.value = "";
  }
}

/* Advanced Functions */
function squareRoot() {
  if (display.value) {
    display.value = Math.sqrt(eval(display.value));
    result.value = "";
  }
}

function square() {
  if (display.value) {
    display.value = Math.pow(eval(display.value), 2);
    result.value = "";
  }
}

function reciprocal() {
  if (display.value) {
    display.value = 1 / eval(display.value);
    result.value = "";
  }
}

function percent() {
  if (display.value) {
    display.value = eval(display.value) / 100;
    result.value = "";
  }
}

/* Keyboard Support */
document.addEventListener("keydown", function(event) {
  if (!isNaN(event.key) || event.key === ".") {
    appendNumber(event.key);
  } else if ("+-*/".includes(event.key)) {
    appendOperator(event.key);
  } else if (event.key === "Enter") {
    event.preventDefault();
    finalizeResult();
  } else if (event.key === "Backspace") {
    deleteLast();
  } else if (event.key === "Escape") {
    clearDisplay();
  }
});
