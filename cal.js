
const display = document.getElementById("result");
const buttons = document.querySelector(".d");

let calculated = false;

// Listen for clicks on calculator buttons
buttons.addEventListener("click", function(event) {

    const button = event.target;

    if (button.tagName !== "BUTTON") {
        return;
    }

    const value = button.id;

    // Clear everything
    if (value === "A") {
        display.value = "";
        calculated = false;
        return;
    }

    // Remove the last character
    if (value === "C") {
        display.value = display.value.slice(0, -1);
        calculated = false;
        return;
    }

    // Calculate the expression
    if (value === "eh") {
        if (display.value === "") {
            return;
        }

        try {
            const result = calculate(display.value);

            display.value = String(result);
            calculated = true;

        } catch (error) {
            display.value = "Error";
            calculated = true;
        }

        return;
    }

    // Start a new expression after calculation
    if (calculated) {
        if ("0123456789.".includes(value)) {
            display.value = "";
        }

        calculated = false;
    }

    // Add the clicked button value
    display.value += value;

});


// Calculator expression parser
function calculate(expression) {

    let position = 0;

    function skipSpaces() {
        while (
            expression[position] === " " ||
            expression[position] === "\t"
        ) {
            position++;
        }
    }

    // Handles addition and subtraction
    function parseExpression() {

        let result = parseTerm();

        while (true) {

            skipSpaces();

            const operator = expression[position];

            if (operator !== "+" && operator !== "-") {
                break;
            }

            position++;

            const next = parseTerm();

            if (operator === "+") {
                result += next;
            } else {
                result -= next;
            }
        }

        return result;
    }

    // Handles multiplication and division
    function parseTerm() {

        let result = parseUnary();

        while (true) {

            skipSpaces();

            const operator = expression[position];

            if (operator !== "*" && operator !== "/") {
                break;
            }

            position++;

            const next = parseUnary();

            if (operator === "*") {
                result *= next;
            } else {

                if (next === 0) {
                    throw new Error("Cannot divide by zero");
                }

                result /= next;
            }
        }

        return result;
    }

    // Handles positive and negative numbers
    function parseUnary() {

        skipSpaces();

        if (expression[position] === "-") {
            position++;
            return -parseUnary();
        }

        if (expression[position] === "+") {
            position++;
            return parseUnary();
        }

        return parseNumber();
    }

    // Reads numbers from the expression
    function parseNumber() {

        skipSpaces();

        const start = position;
        let decimalCount = 0;
        let digitCount = 0;

        while (position < expression.length) {

            const character = expression[position];

            if (character >= "0" && character <= "9") {
                digitCount++;
                position++;
            }

            else if (character === ".") {

                decimalCount++;

                if (decimalCount > 1) {
                    throw new Error("Invalid decimal");
                }

                position++;
            }

            else {
                break;
            }
        }

        if (digitCount === 0) {
            throw new Error("Invalid number");
        }

        return Number(expression.slice(start, position));
    }

    const result = parseExpression();

    skipSpaces();

    // Check whether the entire expression was evaluated
    if (position !== expression.length) {
        throw new Error("Invalid expression");
    }

    if (!Number.isFinite(result)) {
        throw new Error("Invalid result");
    }

    return Number(result.toPrecision(12));
}
