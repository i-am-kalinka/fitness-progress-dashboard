CREATE TABLE foods (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name TEXT NOT NULL,
    fdc_id INTEGER,
    description TEXT,
    energy_per_100g NUMERIC CHECK (energy_per_100g >= 0),
    protein_per_100g NUMERIC CHECK (protein_per_100g >= 0),
    fats_per_100g NUMERIC CHECK (fats_per_100g >= 0),
    carbs_per_100g NUMERIC CHECK (carbs_per_100g >= 0),
    fibre_per_100g NUMERIC CHECK (fibre_per_100g >= 0)
);


CREATE TABLE food_entries (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    -- An entry references either a food or a recipe.
    -- Both references are NULL for manually logged entries.
    food_id INTEGER REFERENCES foods(id),
    recipe_id INTEGER REFERENCES recipes(id),

    name TEXT,

    amount_grams NUMERIC NOT NULL CHECK (amount_grams > 0),

    -- Store calories at the time of logging so that later
    -- changes to nutritional data do not affect past entries.
    calories NUMERIC NOT NULL CHECK (calories >= 0),

    consumed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT food_entries_single_source
        CHECK (food_id IS NULL OR recipe_id IS NULL)
);


CREATE TABLE recipes (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name
    -- description?

);

-- let the user enter a portion of a recipe if he didn't finish everything?


CREATE TABLE recipe_ingredients (
    -- id?

    -- recipe_id FK
    -- foods_id FK
    -- amount_g

    -- this is a junction table to resolve a n:m relationship ?
);