import pool from "../db.js"
import { getFoodDetails } from "./2_Transform.js";

async function addToCatalog(fdcId, name) {

    try {
        const fd = await getFoodDetails(fdcId);

        const result = await pool.query(`
            INSERT INTO foods (
                name,
                fdc_id,
                description,
                energy_per_100g,
                protein_per_100g,
                fats_per_100g,
                carbs_per_100g,
                fibre_per_100g
            )
            VALUES (
                $1,
                $2,
                $3,
                $4,
                $5,
                $6,
                $7,
                $8
            )
            RETURNING *
        `, [
            name,
            fd.fdcId,
            fd.description,
            fd.energy,
            fd.protein,
            fd.fats,
            fd.carbohydrates,
            fd.fibre
        ]);

        return result.rows[0];
    
    } catch(err) {
        console.log(err);
    }
}

async function addToDatabase(fdcId, name) {
    try {
        const newFood = await addToCatalog(fdcId, name);

        console.log(newFood);

    } catch(err) {
        console.log(err);

    } finally {
        await pool.end();
    }
}


// (4) Provide the name to be displayed later
// (5) Persist the addition to the database
const fdcId = 1105314;
const name = "Banana";

/*
node --env-file=.env ETL_Pipeline/3_Load.js
*/

addToDatabase(fdcId, name);