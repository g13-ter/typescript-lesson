const input1 = document.querySelector("#input1");
const input2 = document.querySelector("#input2");
const button = document.querySelector("button");

function add(num1, num2){
    return num1 + num2;
}
button.addEventListener("click", ()=> {
    console.log(add(Number(input1.value),Number(input2.value)))
})