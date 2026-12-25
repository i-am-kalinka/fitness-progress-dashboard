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
    food_id INTEGER NOT NULL REFERENCES foods(id),
    amount_grams NUMERIC NOT NULL,
    consumed_at TIMESTAMPTZ DEFAULT NOW()
);