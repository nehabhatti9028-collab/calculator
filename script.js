
let currentValue = "";
let previousValue = "";
let operator = null;

const display = document.getElementById("display");
const expression = document.getElementById("expression");


function updateDisplay() {

    if (currentValue === "") {
        display.textContent = "0";
    } else {
        display.textContent = currentValue;
    }
}


function appendValue(value) {

    if (value === ".") {

        const lastNumber = currentValue.split(/[+\-*/%]/).pop();

        if (lastNumber.includes(".")) {
            return;
        }

        if (lastNumber === "") {
            currentValue += "0.";
        } else {
            currentValue += ".";
        }

        updateDisplay();
        return;
    }


    if (["+", "-", "*", "/", "%"].includes(value)) {

        if (currentValue === "") {
            return;
        }

        const lastCharacter =
            currentValue[currentValue.length - 1];

        if (["+", "-", "*", "/", "%"].includes(lastCharacter)) {

            currentValue =
                currentValue.slice(0, -1) + value;

        } else {

            currentValue += value;
        }

        updateDisplay();
        return;
    }


    if (currentValue === "0") {
        currentValue = value;
    } else {
        currentValue += value;
    }

    updateDisplay();
}



function clearDisplay() {

    currentValue = "";
    previousValue = "";
    operator = null;

    expression.textContent = "Ready";

    updateDisplay();
}



function deleteLast() {

    if (currentValue.length === 0) {
        return;
    }

    currentValue =
        currentValue.slice(0, -1);

    updateDisplay();
}



function calculate() {

    if (currentValue === "") {
        return;
    }


    let calculation =
        currentValue.replace(/%/g, "/100");


    /* Prevent invalid expressions */

    if (
        /[+\-*/.]$/.test(calculation)
    ) {
        return;
    }


    try {

       
        if (!/^[0-9+\-*/().\s]+$/.test(calculation)) {
            throw new Error("Invalid input");
        }


        const result =
            Function(
                `"use strict"; return (${calculation})`
            )();


        if (
            typeof result !== "number" ||
            !Number.isFinite(result)
        ) {
            throw new Error("Invalid result");
        }


        expression.textContent =
            currentValue + " =";


        currentValue =
            String(
                Number(
                    result.toFixed(10)
                )
            );


        updateDisplay();


    } catch (error) {

        expression.textContent =
            "Something went wrong";

        display.textContent =
            "Error";


        setTimeout(() => {

            clearDisplay();

        }, 1200);
    }
}



document.addEventListener(
    "keydown",
    function (event) {

        const key = event.key;


        if (
            (key >= "0" && key <= "9") ||
            key === "." ||
            key === "+" ||
            key === "-" ||
            key === "*" ||
            key === "/" ||
            key === "%"
        ) {

            appendValue(key);

            return;
        }


        if (key === "Enter" || key === "=") {

            event.preventDefault();

            calculate();

            return;
        }


        if (key === "Backspace") {

            deleteLast();

            return;
        }


        if (key === "Escape") {

            clearDisplay();

            return;
        }
    }
);




updateDisplay();

