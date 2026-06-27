const mongoose = require('mongoose');
const express = require('express');
const router = express.Router();
const StudentModel = require('./employee');



// Connecting to database
const query = 'mongodb://localhost:27017/university'
mongoose.connect(query)
    .then(() => {
        console.log("Database connected sucessfully");

    })

    .catch((error) => {

        console.log("Error connected to the database:" + error);
    });

module.exports = router;