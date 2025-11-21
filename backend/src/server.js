
// import dotenv from "dotenv";
// dotenv.config();


// const app = require('./app');
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, ()=> console.log('Server listening on', PORT));



import dotenv from "dotenv";
dotenv.config();

console.log("DEBUG MONGO URI =", process.env.MONGO_URI);  // <-- MUST PRINT STRING

import app from "./app.js";

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
