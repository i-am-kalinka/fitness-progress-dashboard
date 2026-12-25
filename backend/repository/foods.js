export async function addToCatalog(client, a, b, c, d, e, f, g, h) {
    try {
        const result = await client.query(`
            INSERT INTO foods (
                name,
                description,
                fdc_id,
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
        `, [a, b, c, d, e, f, g, h]);

        return result.rows;
    
    } catch(err) {
        console.log(err);
    }

}
