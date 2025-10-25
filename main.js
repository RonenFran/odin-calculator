const screen = document.querySelector("#screen");
const numbers = document.querySelectorAll(".number");
const backspace = document.querySelector("#backspace");
const operations = document.querySelectorAll(".operation");
const equalsButton = document.querySelector("#equals");
const clearButton = document.querySelector("#clear");


screen.textContent = 0;
let firstNum;
let secondNum;
let selectedOperation;
let onSecondNum = false;
let writingSecondNum = false;

numbers.forEach((number) => {
    number.addEventListener("click", (e) => {
        if (onSecondNum && !writingSecondNum) {
            writingSecondNum = true;
            screen.textContent = 0;
        }

        if(screen.textContent === "0") {
            screen.textContent = e.target.textContent;
        } else if (screen.textContent.length < 17) { 
            screen.textContent += e.target.textContent;
        }
    });
});

backspace.addEventListener("click", (e) => {
    if(screen.textContent.length === 1) {
        screen.textContent = 0;
    } else {
        screen.textContent = screen.textContent.slice(0, screen.textContent.length - 1);
    }
})

operations.forEach((operation) => {
    operation.addEventListener("click", (e) => {
        if(!firstNum) {
            firstNum = Number(screen.textContent);
            selectedOperation = e.target.textContent;
            onSecondNum = true;
        } else if(onSecondNum === true & writingSecondNum === false) {
            selectedOperation = e.target.textContent;
            secondNum = null;
        } else {
            secondNum = Number(screen.textContent);
            firstNum = equals(firstNum, secondNum, selectedOperation);
            selectedOperation = e.target.textContent;
            screen.textContent = firstNum;
            secondNum = null;
            writingSecondNum = false;
        }
    });
});

equalsButton.addEventListener("click", (e) => {
    if(selectedOperation && firstNum) {
        if(writingSecondNum) {
            secondNum = Number(screen.textContent);
            firstNum = equals(firstNum, secondNum, selectedOperation);
            screen.textContent = firstNum;
            writingSecondNum = false;
        } else if (secondNum) {
            firstNum = equals(firstNum, secondNum, selectedOperation);
            screen.textContent = firstNum;
        } else {
            firstNum = equals(firstNum, firstNum, selectedOperation);
            screen.textContent = firstNum;
        }
    }
});

clearButton.addEventListener("click", (e) => {
    clearAll();
});

function clearAll() {
    screen.textContent = 0;
    firstNum = undefined;
    secondNum = undefined;
    onSecondNum = false;
    writingSecondNum = false;
}

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b; 
}

function equals(a, b, op) {
    switch (op) {
        case "+":
            return add(a,b);
        case "-":
            return subtract(a,b);
        case "x":
            return multiply(a,b);
        case "/":
            return divide(a, b);
        default:
            break;
    }
}