const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const {studentRouter} = require('./routes/studentRoute');
const port = 4000;
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));

mongoose.connect(`mongodb+srv://chaitanya:chaitanya@cluster0.ojoav.mongodb.net/school?appName=Cluster0`).then(() => console.log("Connected to MongoDB")).catch((e) => console.error(e))
app.use('/students', studentRouter)


app.listen(port, () => console.info(`Server started on port ${port}`));
