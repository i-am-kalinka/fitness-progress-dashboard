// const foodId = 1105314;

// const url = `http://localhost:3000/api/foods/${foodId}`;

// try {
//     // By default, fetch() uses GET
//     const response = await fetch(url);
    
//     if (!response.ok) {
//         throw new Error("Could not fetch food details");
//     }

//     const foodFacts = await response.json();

//     console.log(foodFacts);
    
// } catch (err) {
//     console.error(err);
// }

// To see if the backend worked:
// http://localhost:3000/api/foods/1105314



// Frontend display

import { validateInput } from "./nutritionUtils.js";
import { calculateCalories } from "./nutritionUtils.js";

// >>Maybe add an optional input field for the food name later.

const kcalInput = document.getElementById("kcalInput");
const gramsInput = document.getElementById("gramsInput");
const calorieResult = document.getElementById("calorieResult");

// Initialize empty input
kcalInput.value = "";
gramsInput.value = "";
// >>Should I also reset these when switching tabs?

function updatePreview() {
    const kcal = Number(kcalInput.value);
    const grams = Number(gramsInput.value);  // Returns NaN for e.g. words

    if (
        !validateInput(kcal) ||
        !validateInput(grams)
    ) {
        calorieResult.textContent = "--";
        return;   // Early return
    }

    const result = calculateCalories(kcal, grams);
    calorieResult.textContent = result;
}

kcalInput.addEventListener("input", updatePreview);
gramsInput.addEventListener("input", updatePreview);


// Backend communication

const addButton = document.getElementById("addButton");

addButton.addEventListener("click", async () => {

    const calorieInfo = Number(kcalInput.value);
    const grams = Number(gramsInput.value);

    const url = "http://localhost:3000/api/foodEntries2";

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "energy_per_100g": calorieInfo,
                "amount_grams": grams
            })
        });
        
        if (!response.ok) {
            throw new Error("Could not save calories");
        }

        const savedEntry = await response.json();
        
        // Here temporary for trouble shooting
        console.log(`Saved the entry at: ${savedEntry.created_at}`);

    } catch (err) {
        console.error(err);
    }
});

// Maybe store the entries of a day together in an array
    // Instead of storing the total separetely
// This way I could calculate it from the saved entries
// Benefit: better data consistency
// .reduce() to sum the calorieAmount property of every object in calorieEntries
