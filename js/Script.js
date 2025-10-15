let display = document.getElementById("display");
function isOperator(char) {
  return ['+', '-', '*', '/', '%', '×', '÷'].includes(char);
}
function append(value) {
  const currentText = display.innerText;
  const lastChar = currentText.slice(-1);
  const isValueOperator = isOperator(value);
  const isLastCharOperator = isOperator(lastChar);
  
  if (currentText === "0" && !isValueOperator && value !== '.') {
    display.innerText = value;
    return;
  }
  
  if (isValueOperator && isLastCharOperator) {
    display.innerText = currentText.slice(0, -1) + value;
    return;
  }
  
  if (value === '.') {
      const parts = currentText.split(/[\+\-\*\/%×÷]/);
      const lastNumber = parts[parts.length - 1];
      if (lastNumber.includes('.')) {
          return; 
      }
  }
  display.innerText += value;
}

function clearDisplay() {
  display.innerText = "0";
}

function deleteLast() {
  let text = display.innerText;
  display.innerText = text.length > 1 ? text.slice(0, -1) : "0";
}

function square() {
  try {
    let value = eval(display.innerText.replace(/×/g, "*").replace(/÷/g, "/"));
    display.innerText = value * value;
  } catch {
    display.innerText = "Error";
  }
}

function toggleSign() {
  const currentText = display.innerText;
  const parts = currentText.split(/([+\-*/%×÷])/); 
  const lastPartIndex = parts.length - 1;
  let lastValue = parts[lastPartIndex];
  if (isOperator(lastValue)) return;

  if (lastValue.startsWith("-")) {
    parts[lastPartIndex] = lastValue.slice(1);
  } else {
    parts[lastPartIndex] = "-" + lastValue;
  }
  
  display.innerText = parts.join(''); 
}

function calculate() {
  try {
    let expression = display.innerText
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/Math.sqrt\(/g, "Math.sqrt(");

    let result = eval(expression);
    if (!Number.isFinite(result)) {
        display.innerText = "Error";
    } else {
        display.innerText = parseFloat(result.toFixed(6));
    }
  } catch {
    display.innerText = "Error";
  }
}