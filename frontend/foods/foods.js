const foodId = 1105314;

const url = `http://localhost:3000/api/foods/${foodId}`;

try {
    // By default, fetch() uses GET
    const response = await fetch(url);
    
    if (!response.ok) {
        throw new Error("Could not fetch food details");
    }

    const foodFacts = await response.json();

    console.log(foodFacts);
    
} catch (err) {
    console.error(err);
}

// To see if the backend worked:
// http://localhost:3000/api/foods/1105314




// Calorie Calculator
/*
- Input1 field for kcalPer100g.
- Input2 field for grammsUsed.
- Button1 for showing the result.
- Button2 for adding the result to the daily calories.
- Layout: BOX( INPUT1 | INPUT2 | BUTTON1 | RESULT | BUTTON2 )

- Instead of the calculation button, add a live-preview.
*/

const kcalInput = document.getElementById("kcalInput");
const gramsInput = document.getElementById("gramsInput");
const calorieResult = document.getElementById("calorieResult");

function updatePreview() {
    const kcal = Number(kcalInput.value);
    const grams = Number(gramsInput.value);  // returns NaN for e.g. words

    if (
        kcalInput.value === "" ||
        gramsInput.value === "" ||
        !Number.isFinite(kcal) ||  // is false for NaN, -Inf, and +Inf
        !Number.isFinite(grams) ||
        kcal < 0 ||
        grams <= 0
    ) {
        calorieResult.textContent = "--";
        return;   // early return
    }

    const result = (kcal * grams) / 100;
    calorieResult.textContent = result.toFixed(2);  // toFixed() returns a string
}

kcalInput.addEventListener("input", updatePreview);
gramsInput.addEventListener("input", updatePreview);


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
- Keep everything from V2, make is "prettier".
- Add a functionality to create Meals, i.e. compositions of multiple foods.
    - The calories (nutrients) of a whole recipe can be added this way.
*/

/*
FOURTH VERSION
- Expand the meal storage functionality.
    - Add a functionality to create collections of meals.
        - This makes a users life easier if they have many recipes/meals.
*/