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

const totalCalories = document.getElementById("totalCalories");


// Backend communication

const addButton = document.getElementById("addButton");

addButton.addEventListener("click", async () => {
    const calories = calculateCalories(
        Number(kcalInput.value),
        Number(gramsInput.value)
    )

    const url = "http://localhost:3000/api/food_entries";

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(calories)
        });
        
        if (!response.ok) {
            throw new Error("Could not save calories");
        }

        const savedEntry = await response.json();
        
        // Here temporary for trouble shooting
        console.log(`The ${savedEntry.calorieAmount} calories were saved.`);


        // Move this out of the POST request
        // I will also need it when the page is initially loaded
        try {
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("Could not fetch food details");
            }

            const total = await response.json();
            totalCalories.textContent = total.amount;

        } catch (err) {
            console.error(err);
        }

    } catch (err) {
        console.error(err);
    }
});

// Maybe store the entries of a day together in an array
    // Instead of storing the total separetely
// This way I could calculate it from the saved entries
// Benefit: better data consistency 
// .reduce() to sum the calorieAmount property of every object in calorieEntries







/*
FIRST VERSION
- A field showing the consumed calories during that day.
- A search bar to look up nutrients of whole foods.
- An area where the user can enter kcalPer100g and amount, to add the calories.
*/

/*
SECOND VERSION
- A user can set the target calories, and see how many remain for the day.
    - For example, display a visual like a bar or pie chart.
- A search bar where the user types in a food and receives matching results.
    - The user can select it, input the amount, and save it.
        - The total (remaining) calories for the day are updated.
- Same input area as in V1.
    - Idea: You can log everything without needing a barcode.
*/

/*
THIRD VERSION
- Keep everything from V2, make it "prettier".
- Add a functionality to create Meals, i.e. compositions of multiple foods.
    - The calories (nutrients) of a whole recipe can be added this way.
*/

/*
FOURTH VERSION
- Expand the meal storage functionality.
    - Add a functionality to create collections of meals.
        - This makes a users life easier if they have many recipes/meals.
*/