"use strict";
const InputNum1 = document.querySelector("#input1");
const InputNum2 = document.querySelector("#input2");
;
const submitButton = document.querySelector("button");
function addNumbers(num1, num2) {
    return num1 + num2;
}
submitButton?.addEventListener("click", () => {
    console.log(`the sum is ${addNumbers(+InputNum1.value, +InputNum2.value)}`);
});
