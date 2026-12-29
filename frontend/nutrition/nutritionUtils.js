export function calculateCalories(kcalPer100g, grams) {
    const result = (kcalPer100g * grams) / 100;
    const roundedResult = result.toFixed(2);  // Returns a string
    
    return roundedResult;
}