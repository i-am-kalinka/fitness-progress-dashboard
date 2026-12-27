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

const form = document.getElementById("foodSearch");
const input = document.getElementById("searchInput");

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

                // Access the object through a closure
                console.log(result.id);
                console.log(result.name);

                // Open a modal dialog
                dialog.showModal();

                // Could make a function and pass the food Object as parameters
                const foodName = document.getElementById("foodName");
                const foodEnergy = document.getElementById("foodEnergy");
                // foodName.textContent = food.name;
                // foodEnergy.textContent = `${food.energy_per_100g} kcal / 100g`;



            });
            item.appendChild(openButton);
        }
    } catch (err) {
        console.error(err);
    }
});

const dialog = document.getElementById("gramAmountInput");

const closeButton = document.getElementById("closeButton");

closeButton.addEventListener("click", () => {
    dialog.close();
});


/*
After a food is selected through a click on its button:

- A modal dialog for the gram amount input
    - Multiple foods cannot be selected simultaneously
        - If A is selcted, then B, the field of A disappears
    - A dialog is a small pop-up, focuses the users attention
        - Should show the nutritional values for 100g and live update upon change
        - Closing it without sibmission, resets the entry
- Info to be retained in JS:
    - One GET request upon food selection
        - Maybe not needed since we fetched the data through the search
    - Doing the calculations using the retrived data
- Not sure if dynamic creation or hiding/unhiding is better here
    - Probably hising/unhiding since only one element is concerned at a time
        - Actually, a modal can handle that
- After successful submission, do a POST request to food_entries
    - Should the BE do the calculation?

*/
