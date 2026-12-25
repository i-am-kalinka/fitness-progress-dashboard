import { USDA_API_KEY } from "../src/config/config.js"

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


// (1) Search for all entries of a given food
// (2) Then, choose one entry manually
const foodName = "banana";

/*
node --env-file=.env ETL_Pipeline/1_Extract.js
*/

const foodsList = await searchFoods(foodName);
console.table(foodsList);