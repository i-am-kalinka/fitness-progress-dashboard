import { USDA_API_KEY } from "./backend/src/config/config.js";

async function searchFoods(foodName) {

    const url = new URL(
        "https://api.nal.usda.gov/fdc/v1/foods/search"
    );

    // Add filtering and pagination
    url.searchParams.set("api_key", USDA_API_KEY);
    url.searchParams.set("query", foodName);
    url.searchParams.set("pageSize", "5");
    url.searchParams.set("dataType", "Foundation");

    // Make the GET request
    const response = await fetch(url);

    // Handle unsuccessful HTTP statuses
    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }

    // Read and parse the response body
    const data = await response.json();

    // Return the JavaScript data
    return data.foods.map(food => ({
        id: food.fdcId,
        name: food.description
    }));
}
const foods = await searchFoods("banana");
// console.table(foods);


// Retrieve chosen nutriotional information of a given food id
async function getFoodDetails(fdcId) {

    const url = new URL(
        // Adding the ID to the URL path through a Template Literal
        `https://api.nal.usda.gov/fdc/v1/food/${fdcId}`
    );

    url.searchParams.set("api_key", USDA_API_KEY);

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    // Inspection
    // console.log(data);
    // console.log(Object.keys(data));
    // console.log(data.foodNutrients);
    // console.log(data.foodNutrients[8]);
    // console.log(data.foodNutrients[9]);
    // console.log(data.foodNutrients[10]);
    // console.log(Object.keys(data.foodNutrients[0]));
    // console.log(data.foodNutrients[0].nutrient);
    // console.log(data.foodNutrients[2].nutrient.unitName);
    // console.log(data.foodNutrients[2].amount);

    const energy = data.foodNutrients.find(e => (
        e.nutrient.name === "Energy"
    ));

    const protein = data.foodNutrients.find(e => (
        e.nutrient.name === "Protein"
    ));

    /* 
    Calculation by difference is more practical than by summation.
    It is easier to determine because less components must be measured.
    Therefore, the availability is usually higher. 
    */
    const carbohydrates = data.foodNutrients.find(e => (
        e.nutrient.name === "Carbohydrate, by difference"
    ));

    const fat = data.foodNutrients.find(e => (
        e.nutrient.name === "Total lipid (fat)"
    ));

    const fibre = data.foodNutrients.find(e => (
        e.nutrient.name === "Fiber, total dietary"
    ));

    const selectedInfo = {
        energy: energy.amount,
        protein: protein.amount,
        carbohydrates: carbohydrates.amount,
        fat: fat.amount,
        fibre: fibre.amount
    };

    return selectedInfo;

}
const details = await getFoodDetails("1105314");
console.table(details);

// What if nutrients are missing?





// Same port as where the backend listens
const url = "http://localhost:3000/api/foods";

try {
    // By default, fetch() uses GET
    const response = await fetch(url);
    
    if (!response.ok) {
        throw new Error("Could not save weight");
    }

    const savedEntry = await response.json();
    
    // Here temporary for trouble shooting
    console.log(`The weight ${savedEntry.weightKg}kg was saved.`);

} catch (err) {
    console.error(err);
}

// First for verification, to be moved somewhere else later
try {
    const response = await fetch("http://localhost:3000/api/weights");

    if (!response.ok) {
        throw new Error("Could not fetch weights");
    }

    const weights = await response.json();
    console.log(weights);

} catch (err) {
    console.error(err);
}







