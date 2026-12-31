CREATE TABLE foods (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name TEXT NOT NULL,
    fdc_id INTEGER UNIQUE,
    description TEXT,

    -- Every food is intended to be loggable 
    energy_per_100g NUMERIC NOT NULL CHECK (energy_per_100g >= 0),

    protein_per_100g NUMERIC CHECK (protein_per_100g >= 0),
    fats_per_100g NUMERIC CHECK (fats_per_100g >= 0),
    carbs_per_100g NUMERIC CHECK (carbs_per_100g >= 0),
    fibre_per_100g NUMERIC CHECK (fibre_per_100g >= 0)
);


CREATE TABLE recipes (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT
);


-- Junction table
CREATE TABLE recipe_ingredients (
    food_id INTEGER REFERENCES foods(id),
    recipe_id INTEGER REFERENCES recipes(id),
    amount_grams NUMERIC NOT NULL CHECK (amount_grams > 0),

    -- Leftmost prefix principle: Order matters due to indexing, this way
    -- it's better for retrieving ingredients of a selected recipe
    PRIMARY KEY (recipe_id, food_id)
);


CREATE TABLE food_entries (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    -- An entry references either a food or a recipe.
    -- Both references are NULL for manually logged entries.
    food_id INTEGER REFERENCES foods(id),
    recipe_id INTEGER REFERENCES recipes(id),

    -- Enable logging calories without including weight
    entry_name TEXT,
    amount_grams NUMERIC CHECK (amount_grams > 0),

    -- Store calories at the time of logging so that later
    -- changes to nutritional data do not affect past entries.
    calories NUMERIC(10, 2) NOT NULL CHECK (calories >= 0),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT food_entries_single_source
        CHECK (food_id IS NULL OR recipe_id IS NULL)
);

-- Later: Think about referential actions