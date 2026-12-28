/*
- An input field where a user types in a food name
    - A) If that food exists in the database:
        - The result(s) is displayed and the user can click on it
            - The user only has to provide amountInG
    - B) If that food doesn't exist in the database:
        - Tell the user there are no matches and ask him to use the manual entry
            - The user has to provide calPer100g and amountInG
*/

/*
Case A:
    (1) An input field where the user types in something
        - Read and validate the input ??
        - Retrieve all matching database entries based on name
            - a) User clicks enter to trigger the search
            - b) Live input and debouncing
        - A get request
            - Use LIKE or ILIKE operator and wildcards

    (2) A list containing clickable buttons with the matching food names

Case B:
    (1)
    (2)
*/

let selectedFood = null;
const dialog = document.getElementById("gramAmountInput");

const foodName = document.getElementById("foodName");
const foodEnergy = document.getElementById("foodEnergy");


const form = document.getElementById("foodSearch");
const input = document.getElementById("searchInput");

const quantity = document.getElementById("quantity");
quantity.addEventListener("input", () => {
    updatePreview();
});


// Shared state & DOM references
// ...




// Submit also works when the user presses Enter
form.addEventListener("submit", async (event) => {

    // Prevent a page reload after form submission
    event.preventDefault();

    const keyword = input.value;

    // Same port as where the backend listens
    const url = new URL("http://localhost:3000/api/wholeFoods");

    url.searchParams.set("keyword", keyword);

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Could not fetch foods");
        }

        const searchResults = await response.json();

        console.log(searchResults);


        
        // Create list
        const resultsList = document.getElementById("searchResults");

        // Reset previous list
        resultsList.replaceChildren();

        if (
            searchResults.length === 0
        ) {
            const item = document.createElement("li");
            item.textContent = "No matching foods!";
            resultsList.appendChild(item);
        }
    

        // Build list
        for (const result of searchResults) {

            const item = document.createElement("li");
            item.textContent = result.name;
            resultsList.appendChild(item);

            const openButton = document.createElement("button");
            openButton.textContent = "Select";
            openButton.addEventListener("click", () => {

                quantity.value = "100"; // yoo

                selectedFood = result;
                console.log(selectedFood);

                foodName.textContent = result.name;
                foodEnergy.textContent = result.energy_per_100g;
                updatePreview();

                // Access the object through a closure
                console.log(result.id);
                console.log(result.name);

                // Open a modal dialog
                dialog.showModal();
            });
            item.appendChild(openButton);
        }

    } catch (err) {
        console.error(err);
    }
});


function validateInput(amount) {
    return (
        Number.isFinite(amount) &&
        amount > 0
    );
}

let grams = null;

function updatePreview() {
    grams = Number(quantity.value);
    console.log(`Currently: ${grams}`);
    if (
        !validateInput(grams)
    ) {
        foodEnergy.textContent = "--";
        return;
    }
    const product = (selectedFood.energy_per_100g * grams) / 100;
    const productRounded = product.toFixed(2);
    foodEnergy.textContent = `Total: ${productRounded} kcal`;
}


// Turn this into a form later, maybe
const confirmButton = document.getElementById("confirmButton");
confirmButton.addEventListener("click", async () => {
    const url = new URL("http://localhost:3000/api/foodEntries");

    if (
        !validateInput(grams)
    ) {
        console.log("This input is not accepted!");
        return;
    }

    try {
        // const response = await fetch(url, {
        //     method: "POST",
        //     headers: {
        //         "Content-Type": "application/json"
        //     },
        //     body: JSON.stringify({
        //         "food_id": selectedFood.id,
        //         "amount_grams": grams
        //     })
        // });
        // console.log(response);
        // if (!response.ok) {
        //     throw new Error("Could not send foods");
        // }
        console.log(selectedFood.id, grams);

        dialog.close();  // Add a small delay?
        // quantity.value = "100";
        // grams = 100;

        // Message of success?

    } catch(err) {
        console.log(err);
    }
});

const closeButton = document.getElementById("closeButton");
closeButton.addEventListener("click", () => {
    // quantity.value = "100";
    // grams = 100;
    dialog.close();
});