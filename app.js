"use strict";
function addFunction(num1, num2, showResult, message) {
    const result = num1 + num2;
    if (showResult) {
        console.log(message + result);
    }
    else {
        console.log("show result is false");
    }
}
const number1 = 5;
const number2 = 2.25;
const showResult = true;
const message = 'Sum is: ';
addFunction(number1, number2, showResult, message);
