const expressionEl = document.getElementById('expression');
const resultEl = document.getElementById('result');
const buttons = document.querySelectorAll('.btn');

let expression = '';

function updateDisplay() {
  expressionEl.textContent = expression;
  resultEl.textContent = evaluateExpression() || '0';
}

function evaluateExpression() {
  if (expression === '') return '';
  try {
    // replace % with /100 for percentage handling
    let safeExpr = expression.replace(/%/g, '/100');
    let value = Function('"use strict"; return (' + safeExpr + ')')();
    if (value === undefined || isNaN(value) || !isFinite(value)) return '';
    return Number(value.toFixed(8)).toString();
  } catch (err) {
    return '';
  }
}

function handleNumber(value) {
  expression += value;
  updateDisplay();
}

function handleOperator(value) {
  if (expression === '' && value !== '-') return;
  const lastChar = expression.slice(-1);
  if (['+', '-', '*', '/', '%'].includes(lastChar)) {
    expression = expression.slice(0, -1) + value;
  } else {
    expression += value;
  }
  updateDisplay();
}

function handleClear() {
  expression = '';
  updateDisplay();
}

function handleDelete() {
  expression = expression.slice(0, -1);
  updateDisplay();
}

function handleEquals() {
  const value = evaluateExpression();
  expression = value !== '' ? value : expression;
  updateDisplay();
}

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const action = btn.getAttribute('data-action');
    const value = btn.getAttribute('data-value');

    if (action === 'clear') handleClear();
    else if (action === 'delete') handleDelete();
    else if (action === 'equals') handleEquals();
    else if (btn.classList.contains('operator')) handleOperator(value);
    else handleNumber(value);
  });
});

// Keyboard support
document.addEventListener('keydown', (e) => {
  const key = e.key;

  if (/[0-9.]/.test(key)) handleNumber(key);
  else if (['+', '-', '*', '/', '%'].includes(key)) handleOperator(key);
  else if (key === 'Enter' || key === '=') { e.preventDefault(); handleEquals(); }
  else if (key === 'Backspace') handleDelete();
  else if (key === 'Escape') handleClear();
});

updateDisplay();