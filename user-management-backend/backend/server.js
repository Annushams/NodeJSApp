require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');


const userRoutes = require('./routes/userRoutes');


const app = express();


// Middlewares
app.use(cors());
app.use(express.json());


// Routes
app.use('/api/users', userRoutes);


// Connect DB and start server
const PORT = process.env.PORT || 9000;
const MONGO_URI = process.env.MONGO_URI;


mongoose
    .connect(MONGO_URI)
    .then(() => {
        console.log('MongoDB connected');
        app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
    })
    .catch((err) => {
        console.error('DB connection error:', err.message);
        process.exit(1);
    });