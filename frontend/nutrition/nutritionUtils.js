export function isNonNegativeNumber(amount) {
    return (
        Number.isFinite(amount) &&
        amount >= 0
    );
}
/*
console.log(`Input: 5 || Expected: true | Actual: ${isNonNegativeNumber( 5 )}`);
console.log(`Input: 0 || Expected: true | Actual: ${isNonNegativeNumber(0)}`);
console.log(`Input: 7.45 || Expected: true | Actual: ${isNonNegativeNumber( 7.45 )}`);
console.log(`Input: -10 || Expected: false | Actual: ${isNonNegativeNumber( -10 )}`);
console.log(`Input: "5" || Expected: false | Actual: ${isNonNegativeNumber( "5" )}`);
console.log(`Input: "abc" || Expected: false | Actual: ${isNonNegativeNumber( "abc" )}`);
console.log(`Input: "" || Expected: false | Actual: ${isNonNegativeNumber( "" )}`);
console.log(`Input: NaN || Expected: false | Actual: ${isNonNegativeNumber( NaN )}`);
console.log(`Input: Infinity || Expected: false | Actual: ${isNonNegativeNumber( Infinity )}`);
console.log(`Input: -Infinity || Expected: false | Actual: ${isNonNegativeNumber( -Infinity )}`);
*/

export function isPositiveNumber(amount) {
    return (
        Number.isFinite(amount) &&  // Is false for NaN, -Inf, and +Inf
        amount > 0
    );
}
/*
console.log(`Input: 0 || Expected: false | Actual: ${isPositiveNumber( 0 )}`);
*/


export function calculateCalories(kcalPer100g, grams) {
    const product = (kcalPer100g * grams) / 100;
    const roundedProduct = product.toFixed(2);  // Returns a string
    const result = Number(roundedProduct);
    
    return result;
}