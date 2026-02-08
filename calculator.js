// ============================================
// PART 1: ARITHMETIC FUNCTIONS
// ============================================

// Addition function - takes two numbers and returns their sum
function add(number1, number2) {
    return number1 + number2;
}

// Subtraction function - takes two numbers and returns the difference
function subtract(number1, number2) {
    return number1 - number2;
}

// Multiplication function - takes two numbers and returns the product
function multiply(number1, number2) {
    return number1 * number2;
}

// Division function - takes two numbers and returns the quotient
function divide(number1, number2) {
    return number1 / number2;
}

// ============================================
// PART 2: EVENT LISTENERS FOR EACH BUTTON
// ============================================

// Addition button event listener
document.getElementById('add').addEventListener('click', function() {
    const number1 = parseFloat(document.getElementById('number1').value) || 0;
    const number2 = parseFloat(document.getElementById('number2').value) || 0;
    const result = add(number1, number2);
    document.getElementById('calculation-result').textContent = result;
});

// Subtraction button event listener
document.getElementById('subtract').addEventListener('click', function() {
    const number1 = parseFloat(document.getElementById('number1').value) || 0;
    const number2 = parseFloat(document.getElementById('number2').value) || 0;
    const result = subtract(number1, number2);
    document.getElementById('calculation-result').textContent = result;
});

// Multiplication button event listener
document.getElementById('multiply').addEventListener('click', function() {
    const number1 = parseFloat(document.getElementById('number1').value) || 0;
    const number2 = parseFloat(document.getElementById('number2').value) || 0;
    const result = multiply(number1, number2);
    document.getElementById('calculation-result').textContent = result;
});

// Division button event listener
document.getElementById('divide').addEventListener('click', function() {
    const number1 = parseFloat(document.getElementById('number1').value) || 0;
    const number2 = parseFloat(document.getElementById('number2').value) || 0;
    const result = divide(number1, number2);
    document.getElementById('calculation-result').textContent = result;
});
