import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import connectDB from "./util/database.js";

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} `);
  });
});