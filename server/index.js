require('dotenv').config();

const express = require('express');
const app = express();

const cors = require('cors');
app.use(cors());

app.use(express.json());

const mongoose = require('mongoose');

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB connected successfully"))
.catch(err => console.log("MongoDB connection error:", err));

const jwtSecret = process.env.JWT_SECRET;

const serverPort = process.env.PORT || 5643;

app.get('/', (req, res) => {
    res.json({ message: "I am running fine" });
});

app.listen(serverPort, () => {
    console.log(`Lift off!!! server is running at ${serverPort}`);
});