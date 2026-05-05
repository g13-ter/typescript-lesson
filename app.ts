function sum(num1 : number, num2 : number){
    return num1 + num2
}

function getResult(num : number) : string{
    let resultString =`Result :${num} `;
    return resultString;
}

let AddorGetResult: (num1: number, num2: number) => number;
let GetResultFunction: (num: number) => string

AddorGetResult = sum;
GetResultFunction = getResult;