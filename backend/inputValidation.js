export function isPositiveInteger(value) {
    return (
        Number.isInteger(value) &&
        value > 0 &&
        value <= 2147483647
    );
}

/*
console.log( isPositiveInteger(5) );  //true
console.log( isPositiveInteger("5") );  //false
console.log( isPositiveInteger(0) );  //false
console.log( isPositiveInteger(-3) );  //false
console.log( isPositiveInteger("abc") );  //false
console.log( isPositiveInteger(2.5) );  //false
console.log( isPositiveInteger("") );  //false
console.log( isPositiveInteger(Infinity) );  //false
console.log( isPositiveInteger(2147483648) );  //false
*/