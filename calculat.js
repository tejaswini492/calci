// Wait for the DOM to load before attaching functions
document.addEventListener("DOMContentLoaded", () => {
  const display = document.getElementById("display");

  window.appendNumber = function (num) {
    display.value += num;
  };

  window.appendOperator = function (op) {
    if (display.value === "") return;
    const lastChar = display.value.slice(-1);
    if (["+", "-", "*", "/"].includes(lastChar)) return;
    display.value += op;
  };

  window.appendDot = function () {
    const current = display.value.split(/[\+\-\*\/]/).pop();
    if (!current.includes(".")) {
      display.value += ".";
    }
  };

  window.clearDisplay = function () {
    display.value = "";
  };

  window.deleteLast = function () {
    display.value = display.value.slice(0, -1);
  };

  window.calculateResult = function () {
    try {
      display.value = eval(display.value) || "";
    } catch {
      display.value = "Error";
    }
  };
});
