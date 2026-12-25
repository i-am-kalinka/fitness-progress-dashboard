import { USDA_API_KEY } from "../config/config.js";

import { readFile } from "node:fs/promises";
import { writeFile } from "node:fs/promises";


export async function searchFoods(foodName) {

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

    const description = data.description;

    /*
    There are different entries for energy information
    - 2048: "Atwater Specific Factors"
    - 2047: "Atwater General Factors"
    - 1008: "kcal"
    - 1062: "kJ"
    */
    const energyIds = [2048, 2047, 1008];

    let energyEntry;

    for (const id of energyIds) {
        const entry = data.foodNutrients.find(
            e => (e.nutrient?.id === id)
        );
        if (entry !== undefined) {
            energyEntry = entry;
            break;
        }
    }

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
        name: "banana",
        description: description,
        fdcId: fdcId,
        energy: energyEntry.amount,
        protein: protein.amount,
        carbohydrates: carbohydrates.amount,
        fats: fat.amount,
        fibre: fibre.amount
    };

    return selectedInfo;
}


export async function addToCollection(foodIdentifier) {

    // Read the existing food catalog
    const json = await readFile("./src/data/foods.json", "utf8");
    const foodCatalog = JSON.parse(json);

    // Check whether the fdcId already exists
    if (!foodCatalog.some(
        e => e.fdcId === foodIdentifier
    )) {
        // Retrieve the food details
        const foodDetails = await getFoodDetails(foodIdentifier);

        // Add the new food to the catalog
        foodCatalog.push(foodDetails);

        // Save the updated catalog
        await writeFile(
            "./src/data/foods.json",
            JSON.stringify(foodCatalog, null, 2),
            "utf8"
        );
    }

    return foodCatalog;
}


// What if nutrients are missing? -> null?
