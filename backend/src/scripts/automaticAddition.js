import pool from "../../db.js";
import { getFoodDetails } from "../services/foodData.service.js";
import { addToCatalog } from "../../repository/foods.js";

async function addToDB(foodIdentifier) {

    let client;
    try {
        client = await pool.connect();

        // Retrieve the food details
        const fd = await getFoodDetails(foodIdentifier);

        const result = await addToCatalog(
            client,
            fd.name,
            fd.fdcId,
            fd.description,
            fd.energy,
            fd.protein,
            fd.fats,
            fd.carbohydrates,
            fd.fibre
        );

        console.log(result);

    } catch(err) {
        console.error(err);
    } finally {
        client?.release();
    }
}

addToDB(1105314);

/*
node --env-file=.env src/scripts/automaticAddition.js
*/

// async function fixi() {
//     let client;
//     try {
//         client = pool.connect();
//         const test = await client.query(`
//             SELECT * FROM foods    
//         `);
//         console.log(test.rows);
//     } catch(err) {
//         console.log(err);
//     } 
// }
// fixi();
