// Start server

import "dotenv/config";

import { app } from "./src/appOLD.js";

const PORT = Number(process.env.PORT ?? 3000);

// Use "npm run dev" to actually start the server
// No manual restarts necessary since I added a script to package.json
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}.`);
});