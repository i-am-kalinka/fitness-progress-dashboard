const form = document.getElementById("weightEntry");
const input = document.getElementById("weightInput");

// Submit also works when the user presses Enter
form.addEventListener("submit", async (event) => {
    // Prevent a page reload after form submission
    event.preventDefault();

    const weight = Number(input.value);

    // Same port as where the backend listens
    const url = "http://localhost:3000/api/weights";

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ weight })
        });
        
        if (!response.ok) {
            throw new Error("Could not save weight");
        }

        const savedEntry = await response.json();
        
        // Here temporary for trouble shooting
        console.log(`The weight ${savedEntry.weightKg}kg was saved.`);

    } catch (err) {
        console.error(err);
    }

    // First for verification, to be moved somewhere else later
    try {
        const response = await fetch("http://localhost:3000/api/weights");

        if (!response.ok) {
            throw new Error("Could not fetch weights");
        }

        const weights = await response.json();
        console.log(weights);

    } catch (err) {
        console.error(err);
    }
});