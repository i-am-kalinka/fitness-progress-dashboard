// Shared state & DOM references
let selectedFood = null;

const dialog = document.getElementById("gramAmountInput");

const foodName = document.getElementById("foodName");
const foodEnergy = document.getElementById("foodEnergy");

const foodSearch = document.getElementById("foodSearch");
const input = document.getElementById("searchInput");

const quantity = document.getElementById("quantity");

// Part of the modal dialog
function updatePreview() {
    const grams = Number(quantity.value);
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

quantity.addEventListener("input", () => {
    updatePreview();
});


function validateInput(amount) {
    return (
        Number.isFinite(amount) &&
        amount > 0
    );
}


foodSearch.addEventListener("submit", async (event) => {

    // Prevent a page reload after form submission
    event.preventDefault();

    const keyword = input.value;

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
    
        // Build a list dynamically
        for (const result of searchResults) {

            const item = document.createElement("li");
            item.textContent = result.name;
            resultsList.appendChild(item);

            const openButton = document.createElement("button");
            openButton.textContent = "Select";
            openButton.addEventListener("click", () => {

                quantity.value = "100";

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


// Part of the modal dialog
const confirmButton = document.getElementById("confirmButton");
confirmButton.addEventListener("click", async () => {
    const url = new URL("http://localhost:3000/api/foodEntries");

    const grams = Number(quantity.value);

    if (
        !validateInput(grams)
    ) {
        console.log("This input is not accepted!");
        return;
    }

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "food_id": selectedFood.id,
                "amount_grams": grams
            })
        });
        console.log(response);
        if (!response.ok) {
            throw new Error("Could not send foods");
        }
        console.log(selectedFood.id, grams);

        dialog.close();

    } catch(err) {
        console.log(err);
    }
});

// Part of the modal dialog
const closeButton = document.getElementById("closeButton");
closeButton.addEventListener("click", () => {
    dialog.close();
});