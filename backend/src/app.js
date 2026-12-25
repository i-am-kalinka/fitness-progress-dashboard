// Configure application

import express from "express";
import cors from "cors";

// Create an Express application object
export const app = express();

// Allow cross-origin requests
app.use( cors() );

// Read and parse incoming JSON request bodies
app.use( express.json() );



// NUTRITION
/*
- Retrive all available foods (internal api)
- Retrieve a specific food and its nutrients (external api)
- 
- Search for foods
- Select a food
- Enter the amount
- Click save
*/
const foods = [
    {
        name: "apple",  // "honeycrisp, with skin, raw"
        id: 1750343
    },
    { 
        name: "banana", // "ripe and slightly ripe, raw"
        id: 1105314 
    }
];

const foodCataloge = [
    {
        id: 1,
        fdcId: 1750343,
        name: "Honeycrisp Apple",
        caloriesPer100g: 55,
        proteinPer100g: 0.3,
        carbsPer100g: 13,
        fatPer100g: 0.2,
        fiberPer100g: 2.4
    }
];

const foodLogs = [
    {
    // id: 101,
    foodId: 1,
    amountGrams: 150,
    consumedAt: "2026-11-27"
    }
];

// const dailyTotals = [
//     {
//         day: timestamp,
//         total: function that calculates it
//     }
// ];

import { searchFoods } from "./services/foodData.service.js";
const testResult = await searchFoods("apple");
console.table(testResult);
// http://localhost:3000/api/foods/search?query=apple

// import { getFoodDetails } from "./services/foodData.service.js";
// const f1 = await getFoodDetails("1750340");
// console.log(f1);



app.get("/api/foods/:id", (req, res) => {
    console.log("Route reached!");

    const id = Number(req.params.id);
    console.log("Received ID:", id);

    const foodDetails = foods.find(f => f.id === id);
    console.log("Found food:", foodDetails);

    return res.status(200).json(foodDetails);
});


const calorieEntries = [
    {
        calorieAmount: 135,
        createdAt: "2026-11-28T08:00:00.000Z"
    }
];

const dailyTotals = [
    {
        day: 1,
        amount: 0
    }
]

app.post("/api/calories", (req, res) => {
    const calories = req.body?.calories;

    if (
        typeof calories !== "number" ||
        !Number.isFinite(calories)
    ) {
        return res.status(400).json({
            error: "Invalid calorie amount"
        });
    }
    
    // Since it is an array of objects, I need to find the correct object first
    // Maybe create a separate route where the id or day is given
    dailyTotals[0].amount = dailyTotals[0].amount + calories;

    const entry = {
        calorieAmount: calories,
        createdAt: new Date().toISOString()
    };

    calorieEntries.push(entry);

    return res.status(201).json(entry);
});

app.get("/api/calories", (req, res) => {
    return res.status(200).json(dailyTotals[0]);
});




// WORKOUTS
/*
- 
- 
- 
*/
const workouts = [];



// WEIGHTS
/*
- The user should be limited to one entry per day.
*/

// Examples, use a backend later
const weights = [
    { 
        // Perhaps no id needed since entries are limited to one per day
        weight: 64.9,
        createdAt: "2026-11-25T03:00:00.000Z"
    },
    { 
        weight: 65.2,
        createdAt: "2026-11-26T03:00:00.000Z"
    }
];


// Currently not necessary, probably needed later
app.get("/api/weights", (req, res) => {
    return res.status(200).json(weights);
});


app.post("/api/weights", (req, res) => {
    const weight = req.body?.weight;

    if (
        typeof weight !== "number" ||
        !Number.isFinite(weight) ||
        weight <= 0
    ) {
        return res.status(400).json({
            error: "Invalid weight"
        });
    }

    const entry = {
        weightKg: req.body.weight,
        createdAt: new Date().toISOString()
    };

    weights.push(entry);

    return res.status(201).json(entry);
});
