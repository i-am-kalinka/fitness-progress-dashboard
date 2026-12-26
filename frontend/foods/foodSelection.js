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

        if (searchResults.length === 0) {
            console.log("No matching foods :/");
        }
        console.log(searchResults);


        const resultsList = document.getElementById("searchResults");
        const item = document.createElement("li");
        item.textContent = searchResults[0].name;
        resultsList.appendChild(item);

        const button = document.createElement("button");
        button.textContent = "Example";
        button.addEventListener("click", () => {
            console.log("Button clicked");
        });


    } catch (err) {
        console.error(err);
    }
});