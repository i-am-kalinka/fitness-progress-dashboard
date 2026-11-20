import { USDA_API_KEY } from "./config.js";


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
export async function getFoodDetails(fdcId) {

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
