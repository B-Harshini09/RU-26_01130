const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultBox = document.getElementById("resultBox");

// Helper function to validate and read input numbers
function getNumbers() {
    const a = parseFloat(num1Input.value);
    const b = parseFloat(num2Input.value);
    if (isNaN(a) || isNaN(b)) {
        resultBox.textContent = "Result: Please enter both numbers!";
        return null;
    }
    return { a, b };
}

// Separate functions for each calculation
function add() {
    const nums = getNumbers();
    if (nums) resultBox.textContent = "Result: " + (nums.a + nums.b);
}

function subtract() {
    const nums = getNumbers();
    if (nums) resultBox.textContent = "Result: " + (nums.a - nums.b);
}

function multiply() {
    const nums = getNumbers();
    if (nums) resultBox.textContent = "Result: " + (nums.a * nums.b);
}

function divide() {
    const nums = getNumbers();
    if (!nums) return;

    // Conditional statement to prevent division by zero
    if (nums.b === 0) {
        resultBox.textContent = "Result: Cannot divide by zero!";
    } else {
        resultBox.textContent = "Result: " + (nums.a / nums.b).toFixed(2);
    }
}

// Event Listeners using addEventListener()
document.getElementById("addBtn").addEventListener("click", add);
document.getElementById("subBtn").addEventListener("click", subtract);
document.getElementById("mulBtn").addEventListener("click", multiply);
document.getElementById("divBtn").addEventListener("click", divide);
