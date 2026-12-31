import express from "express";
import cors from "cors";
import pool from "./db.js";

const app = express();

app.use(cors());

app.use(express.json());


app.use((req, res, next) => {
    console.log("Incoming request:", req.method, req.url);
    next();
});


app.get("/food_entries", async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT *
            FROM food_entries
        `);
        const allEntries = result.rows;
        return res.status(200).json(allEntries);
    } catch(err) {
        console.log(err);
        return res.status(500).json({
            error: "Database operation failed"
        });
    }
});




import { isPositiveInteger } from "./inputValidation.js";
import { calculateCalories } from "../frontend/nutrition/nutritionUtils.js";

app.post("/api/foodEntries", async (req, res) => {

    console.log("POST route reached");
    console.log("Request body:", req.body);

    /*
    request body example:
    {
        "foodId": 7
        "amountGrams": 150
    }
    */

    const foodId = req.body?.food_id;
    const amountInGrams = req.body?.amount_grams;

    if (
        !isPositiveInteger(foodId) ||
        !isPositiveInteger(amountInGrams)
    ) {
        return res.status(400).json({
            error: "Invalid input"
        }); 
    }

    try {
        // If there is a non-matching record, query succeeds but nothing is inserted
        const newEntry = await pool.query(`
            INSERT INTO food_entries (food_id, amount_grams, calories)
            SELECT id, $2, energy_per_100g * $2 / 100
            FROM foods
            WHERE id = $1
            RETURNING *
        `, [foodId, amountInGrams]);

        if (newEntry.rowCount === 0) {
            return res.status(404).json({ error: "Food (id) not found" });
        }

        return res.status(201).json(newEntry.rows[0]);

    } catch(err) {
        console.log(err);

        return res.status(500).json({ 
            error: "Internal server error"
        });
    }
});

// For now, separate endpoints for calorie logging
// Later I could combine them, and have separate handler functions instead

app.post("/api/foodEntries2", async (req, res) => {

    console.log("POST route2 reached");
    console.log("Request body:", req.body);

    /*
    request body example:
    {
        "energy_per_100g": 93,
        "amount_grams": 110
    }
    */

    const kcal = req.body?.energy_per_100g;
    const grams = req.body?.amount_grams;

    if (
        !isPositiveInteger(kcal) ||
        !isPositiveInteger(grams)
    ) {
        return res.status(400).json({
            error: "Invalid input"
        }); 
    }

    const calories = kcal * grams / 100;

    try {
        const newEntry = await pool.query(`
            INSERT INTO food_entries (amount_grams, calories)
            VALUES ($1, $2)
            RETURNING *
        `, [grams, calories]);

        // Temp
        console.log(newEntry.rows[0]);

        return res.status(201).json(newEntry.rows[0]);

    } catch(err) {
        console.log(err);

        return res.status(500).json({ 
            error: "Internal server error"
        });
    }
});


// 
app.get("/api/wholeFoods", async (req, res) => {
    const searchTerm = req.query.keyword;

    try {
        const result = await pool.query(`
            SELECT id, name, energy_per_100g
            FROM foods
            WHERE name ILIKE $1
        `, [`${searchTerm}%`]);
    
        return res.status(200).json(result.rows);

    } catch(err) {
        console.log(err);

        return res.status(500).json({ 
            error: "Internal server error"
        });
    }
});



app.listen(3000, () => {
    console.log("Server running on port 3000");
});

/*
node --env-file=.env app.js
*/


app.get("/experiment", (req, res) => {
    console.log(req.query);

    res.status(200).json(req.query);
});