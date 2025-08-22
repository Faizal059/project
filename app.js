const express = require('express');
require('dotenv').config();
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

app.get("/",(req,res) => {
res.send("E-Commerce API is running");
});

async function connectDB(){
    try{ await
        mongoose.connect(process.env.MONGO_URL);
    }
    catch (error){
        console.error("Mongodb connection failed",error.message);
        process.exit(1);
}
}

connectDB();

const PORT = process.env.PORT || 3000;
app.listen(PORT,() => {
    console.log(`server is running on port ${PORT}`);
});

