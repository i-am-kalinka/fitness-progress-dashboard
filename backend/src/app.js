import express from "express";
import cors from "cors";

// Create an Express application object
const app = express();

// Allow cross-origin requests
app.use( cors() );

// Read and parse incoming JSON request bodies
app.use( express.json() );



// NUTRITION
/*
- Retrive all available foods (internal api)
- Retrieve a specific food and its nutrients (external api)
- 
*/
const foods = [
    {
        name: "banana",
        id: "123"
    }
];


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


// To actually start the server: "node src/app.js"
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
