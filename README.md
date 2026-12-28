# Ex.No:06 JavaScript Calculator

## Date: 28/12/2026

## AIM
To design and develop a simple calculator using HTML, CSS, and JavaScript to perform basic arithmetic operations such as addition, subtraction, multiplication, and division.

## ALGORITHM
1. Create an HTML page to design the calculator interface.
2. Create a display field to show the numbers and calculation results.
3. Create buttons for digits from 0 to 9 and arithmetic operators.
4. Use CSS to arrange and style the calculator buttons and display.
5. Write JavaScript functions to handle button clicks.
6. Store the entered numbers and operators in the calculator display.
7. Use JavaScript to evaluate the arithmetic expression.
8. Display the calculated result on the calculator screen.
9. Provide a clear button to reset the calculator.
10. Test the calculator with different arithmetic operations.

## PROGRAM

### `index.html`
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>JavaScript Calculator</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="calculator">
    <input type="text" id="display" readonly placeholder="0">
    <div class="buttons">
      <button class="btn-clear" onclick="clearDisplay()">C</button>
      <button class="btn-del" onclick="deleteLast()">DEL</button>
      <button class="btn-op" onclick="appendValue('/')">÷</button>
      <button class="btn-op" onclick="appendValue('*')">×</button>

      <button onclick="appendValue('7')">7</button>
      <button onclick="appendValue('8')">8</button>
      <button onclick="appendValue('9')">9</button>
      <button class="btn-op" onclick="appendValue('-')">-</button>

      <button onclick="appendValue('4')">4</button>
      <button onclick="appendValue('5')">5</button>
      <button onclick="appendValue('6')">6</button>
      <button class="btn-op" onclick="appendValue('+')">+</button>

      <button onclick="appendValue('1')">1</button>
      <button onclick="appendValue('2')">2</button>
      <button onclick="appendValue('3')">3</button>
      <button class="btn-eq" onclick="calculate()">=</button>

      <button class="btn-zero" onclick="appendValue('0')">0</button>
      <button onclick="appendValue('.')">.</button>
    </div>
  </div>
  <script src="script.js"></script>
</body>
</html>

```

### `style.css`
```css
* {
  box-sizing: border-box;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

body {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0;
  background-color: #1e1e2f;
}

.calculator {
  background-color: #2c2c3e;
  padding: 20px;
  border-radius: 15px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
  width: 320px;
}

#display {
  width: 100%;
  height: 60px;
  font-size: 28px;
  text-align: right;
  padding: 10px;
  margin-bottom: 15px;
  border: none;
  border-radius: 8px;
  background-color: #1a1a28;
  color: #ffffff;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

button {
  height: 55px;
  font-size: 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  background-color: #3e3e55;
  color: #ffffff;
  transition: background 0.2s;
}

button:hover {
  background-color: #50506b;
}

.btn-op { background-color: #ff9f1c; color: #1e1e2f; font-weight: bold; }
.btn-op:hover { background-color: #ffb042; }

.btn-clear { background-color: #e63946; }
.btn-clear:hover { background-color: #f05460; }

.btn-del { background-color: #6c757d; }
.btn-del:hover { background-color: #828b93; }

.btn-eq { background-color: #2ec4b6; grid-row: span 2; height: auto; font-weight: bold; }
.btn-eq:hover { background-color: #45d6c8; }

.btn-zero { grid-column: span 2; }


```

### `script.js`
```javascript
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

```

## OUTPUT
<img width="1872" height="1006" alt="Screenshot 2026-12-28 172251" src="https://github.com/user-attachments/assets/1dbf1950-cfb2-450c-83c8-0a2603933509" />

## RESULT
Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.
