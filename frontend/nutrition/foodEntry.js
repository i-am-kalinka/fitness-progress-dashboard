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

import { isPositiveNumber } from "./nutritionUtils.js";
import { isNonNegativeNumber } from "./nutritionUtils.js";
import { calculateCalories } from "./nutritionUtils.js";

// >>Maybe add an optional input field for the food name later.

const kcalInput = document.getElementById("kcalInput");
const gramsInput = document.getElementById("gramsInput");
const calorieResult = document.getElementById("calorieResult");

const calorieInput = document.getElementById("calorieInput");

// Initialize empty input
kcalInput.value = "";
gramsInput.value = "";
calorieInput.value = "";
// >>Should I also reset these when switching tabs?

function updatePreview() {
    const kcal = kcalInput.valueAsNumber;  // Returns NaN for empty input
    const grams = gramsInput.valueAsNumber;

    if (
        !isNonNegativeNumber(kcal) ||
        !isPositiveNumber(grams)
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
const entryError = document.getElementById("entryError");

addButton.addEventListener("click", async () => {

    // Differentiate between calculated and direct input
    const activeButton = document.querySelector(".tab-button-nested.active");
    let reqBody;
    if (
        activeButton.dataset.target === "calculatedInputPanel"
    ) {
        const calorieInfo = kcalInput.valueAsNumber;
        const grams = gramsInput.valueAsNumber;
        if (
            !isNonNegativeNumber(calorieInfo) ||
            !isPositiveNumber(grams)
        ) {
            entryError.textContent = "Please enter valid quantities.";
            return;
        }
        reqBody = {
            "energy_per_100g": calorieInfo,
            "amount_grams": grams
        };
    } else if (
        activeButton.dataset.target === "directInputPanel"
    ) {
        const calories = kcalInput.valueAsNumber;
        if (
            !isNonNegativeNumber(calories)
        ) {
            entryError.textContent = "Please enter a valid quantity.";
            return;
        }
        reqBody = {
            "calories": calories
        };
    }

    const url = "http://localhost:3000/api/foodEntries2";
    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(reqBody)
        });
        if (!response.ok) {
            throw new Error("Could not save calories");
        }
        const savedEntry = await response.json();

        // Here temporary for trouble shooting
        console.log(`Saved: ${savedEntry.calories}`);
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
