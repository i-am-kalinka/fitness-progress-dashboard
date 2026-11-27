const foodId = 1105314;

const url = `http://localhost:3000/api/foods/${foodId}`;

try {
    // By default, fetch() uses GET
    const response = await fetch(url);
    
    if (!response.ok) {
        throw new Error("Could not fetch food details");
    }

    const foodFacts = await response.json();

    console.log(foodFacts);
    
} catch (err) {
    console.error(err);
}

// To see if the backend worked:
// http://localhost:3000/api/foods/1105314
