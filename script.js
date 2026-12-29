const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentValue = "0";
let previousValue = null;
let selectedOperator = null;
let shouldResetDisplay = false;

function updateDisplay() {
  display.textContent = currentValue;
}

function appendNumber(value) {
  if (currentValue === "خطأ") {
    currentValue = "0";
    shouldResetDisplay = false;
  }

  if (shouldResetDisplay) {
    currentValue = value === "." ? "0." : value;
    shouldResetDisplay = false;
    updateDisplay();
    return;
  }

  if (value === "." && currentValue.includes(".")) {
    return;
  }

  if (currentValue === "0" && value !== ".") {
    currentValue = value;
  } else {
    currentValue += value;
  }

  updateDisplay();
}

function formatResult(num) {
  if (!Number.isFinite(num)) {
    return "خطأ";
  }
  return String(Number(num.toPrecision(12)));
}

function compute(first, operator, second) {
  switch (operator) {
    case "+":
      return first + second;
    case "-":
      return first - second;
    case "*":
      return first * second;
    case "/":
      return second === 0 ? NaN : first / second;
    default:
      return second;
  }
}

function chooseOperator(operator) {
  if (currentValue === "خطأ") {
    clearAll();
    return;
  }

  if (operator === "%") {
    const number = parseFloat(currentValue);
    currentValue = formatResult(number / 100);
    updateDisplay();
    return;
  }

  if (selectedOperator !== null && !shouldResetDisplay) {
    const result = compute(previousValue, selectedOperator, parseFloat(currentValue));
    const formatted = formatResult(result);
    currentValue = formatted;
    previousValue = formatted === "خطأ" ? null : parseFloat(formatted);
    updateDisplay();
  } else {
    previousValue = parseFloat(currentValue);
  }

  selectedOperator = operator;
  shouldResetDisplay = true;
}

function calculateResult() {
  if (selectedOperator === null || previousValue === null || shouldResetDisplay) {
    return;
  }

  const result = compute(previousValue, selectedOperator, parseFloat(currentValue));
  currentValue = formatResult(result);
  previousValue = null;
  selectedOperator = null;
  shouldResetDisplay = true;
  updateDisplay();
}

function clearAll() {
  currentValue = "0";
  previousValue = null;
  selectedOperator = null;
  shouldResetDisplay = false;
  updateDisplay();
}

function deleteLastDigit() {
  if (currentValue === "خطأ" || 
      currentValue ===  "لا يمكن القسمة على صفر"||
        shouldResetDisplay) {
      currentValue = "0";
    shouldResetDisplay = false;
    updateDisplay();
    return;
  }

  currentValue = currentValue.length > 1 ? currentValue.slice(0, -1) : "0";
  updateDisplay();
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const { number, operator, action } = button.dataset;

    if (number !== undefined) {
      appendNumber(number);
    } else if (operator !== undefined) {
      chooseOperator(operator);
    } else if (action === "equals") {
      calculateResult();
    } else if (action === "clear") {
      clearAll();
    } else if (action === "backspace") {
      deleteLastDigit();
    }
  });
});

document.addEventListener("keydown", (event) => {
  const key = event.key;

  if ((key >= "0" && key <= "9") || key === ".") {
    appendNumber(key);
  } else if (["+", "-", "*", "/", "%"].includes(key)) {
    event.preventDefault();
    chooseOperator(key);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculateResult();
  } else if (key === "Escape") {
    clearAll();
  } else if (key === "Backspace") {
    event.preventDefault();
    deleteLastDigit();
  }
});