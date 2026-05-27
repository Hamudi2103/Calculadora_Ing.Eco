let currentInput = '0';
let previousInput = '';
let operator = null;
let resetDisplay = false;

const currentDisplay = document.getElementById('current-display');
const operationPreview = document.getElementById('operation-preview');
function updateDisplay() {
    currentDisplay.innerText = currentInput;
}
function appendNumber(number) {
    if (currentInput === '0' && number !== '.' || resetDisplay) {
        currentInput = number;
        resetDisplay = false;
    } else {
        if (number === '.' && currentInput.includes('.')) return; // Evita duplicar puntos
        currentInput += number;
    }
    updateDisplay();
}
function appendOperator(op) {
    if (operator && !resetDisplay) {
        calculate();
    }
    previousInput = currentInput;
    operator = op;
    resetDisplay = true;
    operationPreview.innerText = `${previousInput} ${operator}`;
}
function calculate() {
    if (!operator || resetDisplay) return;

    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    if (isNaN(prev) || isNaN(current)) return;

    switch (operator) {
        case '+': result = prev + current; break;
        case '-': result = prev - current; break;
        case '*': result = prev * current; break;
        case '/': 
            result = current === 0 ? 'Error' : prev / current; 
            break;
        default: return;
    }
    operationPreview.innerText = `${previousInput} ${operator} ${currentInput} =`;
    currentInput = String(result);
    operator = null;
    previousInput = '';
    resetDisplay = true;
    currentDisplay.innerText = currentInput; 
}
function clearScreen() {
    currentInput = '0';
    previousInput = '';
    operator = null;
    resetDisplay = false;
    currentDisplay.innerText = '0';
    operationPreview.innerText = 'Ingeniería Económica Mode';
}
function deleteLast() {
    if (resetDisplay) return;
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

document.querySelectorAll('.btn-finance, .btn-variable').forEach(button => {
    button.addEventListener('click', () => {
        const factorName = button.innerText;
        const factorDescription = button.getAttribute('title');
        operationPreview.innerText = `Factor activo: ${factorName} ➔ (${factorDescription})`;
        currentDisplay.style.opacity = '0.5';
        setTimeout(() => currentDisplay.style.opacity = '1', 150);
    });
});