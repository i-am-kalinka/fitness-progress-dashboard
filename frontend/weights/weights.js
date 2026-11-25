const input = document.querySelector("#weightInput");
const button = document.querySelector("#saveButton");
const message = document.querySelector("#message");

button.addEventListener("click", async () => {
    const weight = Number(input.value);

    try {
        const response = await fetch("http://localhost:3000/api/weights", {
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

        message.textContent = `Saved ${savedEntry.weightKg} kg!`;

    } catch (err) {
        console.error(err);
        message.textContent = "Something went wrong.";
    }

    try {
        const response = await fetch("http://localhost:3000/api/weights");

        if (!response.ok) {
            throw new Error("Could not fetch weights");
        }

        const weights = await response.json();
        console.log(weights);

    } catch (err) {
        console.error(err);
        message.textContent = "Something went wrong 2.";
    }
});