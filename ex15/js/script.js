"use strict";

const expressionElement = document.querySelector("#expression");
const resultElement = document.querySelector("#result");
const keypad = document.querySelector(".keypad");

let expression = "";

function updateDisplay() {
  expressionElement.textContent = expression;
  if (expression === "") {
    resultElement.textContent = "0";
  }
}

function isOperator(character) {
  return ["+", "-", "×", "÷", "%"].includes(character);
}

function appendValue(value) {
  if (value === "." && hasDuplicateDecimalPoint()) {
    return;
  }

  if (expression === "" && isOperator(value) && value !== "-") {
    return;
  }

  if (isOperator(value)) {
    const lastCharacter = expression.at(-1);
    if (isOperator(lastCharacter)) {
      expression = expression.slice(0, -1) + value;
    } else if (lastCharacter !== "(") {
      expression += value;
    }
  } else {
    expression += value;
  }

  updateDisplay();
}

function hasDuplicateDecimalPoint() {
  const currentNumber = expression.split(/[+\-×÷%()]/).at(-1);
  return currentNumber.includes(".");
}

function clearCalculator() {
  expression = "";
  updateDisplay();
  resultElement.textContent = "0";
}

function backspace() {
  expression = expression.slice(0, -1);
  updateDisplay();
}

function normalizeExpression(input) {
  return input.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");
}

function calculateExpression(input) {
  const normalized = normalizeExpression(input);

  if (!normalized || !/^[0-9+\-*/%().\s]+$/.test(normalized)) {
    throw new Error("Invalid expression");
  }

  let position = 0;

  function parseNumber() {
    while (/\s/.test(normalized[position] || "") && position < normalized.length) {
      position += 1;
    }

    if (normalized[position] === "(") {
      position += 1;
      const parenthesizedValue = parseSum();
      if (normalized[position] !== ")") {
        throw new Error("Missing closing parenthesis");
      }
      position += 1;
      return parenthesizedValue;
    }

    let sign = 1;
    if (normalized[position] === "+" || normalized[position] === "-") {
      if (normalized[position] === "-") {
        sign = -1;
      }
      position += 1;
    }

    const start = position;
    while (/[0-9.]/.test(normalized[position] || "") && position < normalized.length) {
      position += 1;
    }

    if (start === position) {
      throw new Error("Invalid number");
    }

    const numberText = normalized.slice(start, position);
    if ((numberText.match(/\./g) || []).length > 1) {
      throw new Error("Invalid decimal");
    }

    const number = Number(numberText);
    if (!Number.isFinite(number)) {
      throw new Error("Invalid number");
    }
    return number * sign;
  }

  function parseProduct() {
    let value = parseNumber();

    while (position < normalized.length) {
      while (/\s/.test(normalized[position] || "")) {
        position += 1;
      }

      const operator = normalized[position];
      if (operator !== "*" && operator !== "/" && operator !== "%") {
        break;
      }

      position += 1;
      const nextValue = parseNumber();

      if (operator === "*") {
        value *= nextValue;
      } else if (nextValue === 0) {
        throw new Error("Division by zero");
      } else if (operator === "/") {
        value /= nextValue;
      } else {
        value %= nextValue;
      }

      if (!Number.isFinite(value)) {
        throw new Error("Invalid result");
      }
    }

    return value;
  }

  function parseSum() {
    let value = parseProduct();

    while (position < normalized.length) {
      while (/\s/.test(normalized[position] || "")) {
        position += 1;
      }

      const operator = normalized[position];
      if (operator !== "+" && operator !== "-") {
        break;
      }

      position += 1;
      const nextValue = parseProduct();
      value = operator === "+" ? value + nextValue : value - nextValue;

      if (!Number.isFinite(value)) {
        throw new Error("Invalid result");
      }
    }

    return value;
  }

  const result = parseSum();
  while (/\s/.test(normalized[position] || "")) {
    position += 1;
  }

  if (position !== normalized.length) {
    throw new Error("Unexpected expression");
  }

  return result;
}

function formatResult(value) {
  if (Object.is(value, -0)) {
    return "0";
  }

  const rounded = Math.round((value + Number.EPSILON) * 1e10) / 1e10;
  return String(Object.is(rounded, -0) ? 0 : rounded);
}

function calculate() {
  if (!expression) {
    resultElement.textContent = "0";
    return;
  }

  try {
    const result = calculateExpression(expression);
    resultElement.textContent = formatResult(result);
  } catch (error) {
    resultElement.textContent = "Lỗi";
  }
}

keypad.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }

  if (button.dataset.action === "clear") {
    clearCalculator();
  } else if (button.dataset.action === "calculate") {
    calculate();
  } else {
    appendValue(button.dataset.value);
  }
});

document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (/^[0-9.]$/.test(key) || ["+", "-", "*", "/", "%", "(", ")"].includes(key)) {
    event.preventDefault();
    const displayValue = key === "*" ? "×" : key === "/" ? "÷" : key;
    appendValue(displayValue);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculate();
  } else if (key === "Backspace") {
    event.preventDefault();
    backspace();
  } else if (key === "Escape" || key.toLowerCase() === "c") {
    event.preventDefault();
    clearCalculator();
  }
});

updateDisplay();
