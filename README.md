## JavaScript Library for Charts: Chart.js
    - Step 1) Display a chart with pre-made static data.
    - Step 2) Let the data be entered by a user.
    - Step 3) Store and retrieve the data from somewhere.

## Functionality Breakdown & Prioritization
    - First: Build just one finished page for weight trackin.
    - Then: Add the calorie tracking and nutrition API.
    - Later: the workout tracker.


### Notes
- The application integrates the USDA FoodData Central API to retrieve nutritional information. Since food searches can return ambiguous results, users select and save verified food records. Subsequent lookups use locally stored data to reduce unnecessary API requests and improve performance.
- ...