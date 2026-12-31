### USDA FoodData Central API

Integrated the USDA FoodData Central API to retrieve nutritional information for whole foods.

Instead of relying on external API requests during everyday use, the backend retrieves selected foods by their FDC IDs, extracts and normalizes their nutritional values (calories, protein, carbohydrates, fat, and fiber), and stores them in a local food database.

( This allowed me to practice working with external REST APIs, asynchronous requests, API keys, data transformation, and handling inconsistent or missing nutritional information. )


### Generic apple approximation

Honeycrisp apples are used as a representative variety for generic raw apples with skin. This simplifies food tracking without requiring users to select a specific cultivar.

The nutritional values are taken from the USDA FoodData Central database and serve as an approximation rather than an exact representation of all apple varieties.


### Manual Food Logging

Being able to log calories just by entering the calories_per_100g and amount_grams makes quick entries possible.

Beyond the efficiency, this feature does not rely on access to barcodes and can be used everywhere.

In the future, I might expand this to enable users to store their specific foods in their own database.
This way, the lack of micronutrient information can resolved.