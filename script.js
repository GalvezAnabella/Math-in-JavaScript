// script.js
function solve() {
  const n1 = document.getElementById('num1').value;
  const n2 = document.getElementById('num2').value;
  const op = document.getElementById('operator').value;
  const display = document.getElementById('result');

  if (n1 === "" || n2 === "") {
    display.innerText = "";
    return;
  }

  const val1 = parseFloat(n1);
  const val2 = parseFloat(n2);
  let total = 0;

  if (op === '+') total = val1 + val2;
  else if (op === '-') total = val1 - val2;
  else if (op === '*') total = val1 * val2;
  else if (op === '/') {
    total = val2 !== 0 ? (val1 / val2).toFixed(2) : "Error";
  }

  display.innerText = total;
}