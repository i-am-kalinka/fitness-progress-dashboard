import { 
    searchFoods, 
    getFoodDetails, 
    addToCollection 
} from "../services/foodData.service.js";

// To execute this file: 
// "node --env-file=.env src/scripts/importFoods.js"
// Or, just:
// npm run import:foods

// For debugging:
console.log("Import script started!");

// (1) Search for all entries of a given food
// (2) Then, choose one entry manually
const foodName = "banana";
const foodsList = await searchFoods(foodName);
console.table(foodsList);

// (3) Retrieve chosen information based on a fdcId
const fdcId = 1105314;
const foodDetails = await getFoodDetails(fdcId);
console.table(foodDetails);

// (4) Add the food data to a collection
// (5) Persist the changes
const currentCollection = await addToCollection(fdcId);
console.table(currentCollection);