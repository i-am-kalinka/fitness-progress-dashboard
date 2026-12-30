export function validateInput(amount) {
    return (
        Number.isFinite(amount) &&  // Is true for NaN, -Inf, and +Inf
        amount > 0
    );
}

export function calculateCalories(kcalPer100g, grams) {
    const result = (kcalPer100g * grams) / 100;
    const roundedResult = result.toFixed(2);  // Returns a string
    
    return roundedResult;
}