// Once I want to publish this application as a website, I'll need to think 
// about how to NOT expose my API key through the browser session!

const USDA_API_KEY = process.env.USDA_API_KEY;

if (!USDA_API_KEY) {
    throw new Error("Missing API_KEY environment variable");
}

export { USDA_API_KEY };