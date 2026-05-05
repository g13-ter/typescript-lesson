type PinoyFreecoder = number | string;

function addOrCombine(data1 : PinoyFreecoder , data2: PinoyFreecoder ){
    let result: PinoyFreecoder ;
    if (typeof data1 === 'number' && typeof data2 === 'number'){
        result = data1 + data2;
    }else{
    result = data1.toString() + data2.toString()
}
return result;
}
const combineNumbers = addOrCombine(3, 4);
console.log(combineNumbers)

const combineString = addOrCombine("pinoy", "freecoder")
console.log(combineString)