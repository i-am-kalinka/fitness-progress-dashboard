import { USDA_API_KEY } from "../src/config/config.js";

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
        fdcId: fdcId,
        description: description,
        energy: energyEntry.amount,
        protein: protein.amount,
        carbohydrates: carbohydrates.amount,
        fats: fat.amount,
        fibre: fibre.amount
    };

    return selectedInfo;
}


// (3) Retrieve chosen information based on a fdcId
const foodIdentifier = 1750343;

/*
node --env-file=.env ETL_Pipeline/2_Transform.js
*/

const foodDetails = await getFoodDetails(foodIdentifier);
// console.table(foodDetails);