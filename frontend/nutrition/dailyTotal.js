const totalCalories = document.getElementById("totalCalories");

try {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Could not fetch food details");
    }

    const total = await response.json();
    totalCalories.textContent = total.amount;

} catch (err) {
    console.error(err);
}