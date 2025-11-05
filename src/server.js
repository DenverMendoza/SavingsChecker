import express  from "express";
import dotenv  from "dotenv";
import pool  from "./config/db.js";

import userRoutes from "./routes/userRoutes.js"
import errorHandling from "./middleware/errorHandler.js"

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());

//Routes
app.use("/api", userRoutes);

//Error Handling Middleware
app.use(errorHandling);


//test postgres connection
app.get("/", async(req, res) => {
    const result = await pool.query("Select current_database()");
    res.send(`The database name is ${result.rows[0].current_database}`)
});

app.listen(port, () => console.log(`Server running on port ${port}`));