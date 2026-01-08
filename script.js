let display = document.getElementById('display');
let currentNumber = '';
let previousNumber = '';
let operator = null;
let meowSound = document.getElementById('meowSound');

function appendNumber(number) {
    currentNumber += number;
    display.value = currentNumber;
}

function chooseOperator(op) {
    if (currentNumber === '') return;
    if (previousNumber !== '') {
        compute();
    }
    operator = op;
    previousNumber = currentNumber;
    currentNumber = '';
}

function compute() {
    if (previousNumber === '' || currentNumber === '' || !operator) return;
    let result;
    const prev = parseFloat(previousNumber);
    const current = parseFloat(currentNumber);

    switch(operator) {
        case '+': result = prev + current; break;
        case '-': result = prev - current; break;
        case '*': result = prev * current; break;
        case '/': result = prev / current; break;
        default: return;
    }

    display.value = result;
    currentNumber = result;
    previousNumber = '';
    operator = null;

    // Play meow sound
    meowSound.currentTime = 0; // Reset sound
    meowSound.play();
}

function clearDisplay() {
    currentNumber = '';
    previousNumber = '';
    operator = null;
    display.value = '';
}
