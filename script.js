const display = document.getElementById('display');

function appendValue(value) {
  if (display.value === 'Error' || display.value === 'Cannot divide by 0') {
    display.value = '';
  }
  display.value += value;
}

function clearDisplay() {
  display.value = '';
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    // Check for division by zero
    if (/\/0(?![.\d])/.test(display.value)) {
      display.value = 'Cannot divide by 0';
      return;
    }
    const result = eval(display.value);
    if (!isFinite(result) || isNaN(result)) {
      display.value = 'Error';
    } else {
      display.value = result;
    }
  } catch (error) {
    display.value = 'Error';
  }
}
