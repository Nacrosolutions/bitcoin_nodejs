 import dotenv from "dotenv";
import connectDB from "./src/config/db.js";
import app from "./src/expressapp.js";
dotenv.config();

const PORT= process.env.EXPRESS_DEFAULT_PORT || 3000;

 
connectDB();

app.listen(PORT,()=>{
    console.log(`APP listening on PORT ${PORT}`);
})