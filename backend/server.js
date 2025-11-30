const express = require('express');
const app = express();
const cors = require("cors");
const connectDB = require('./db/db');
const router = require('./routes/musicRoutes');
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cors());

connectDB;

app.use("/api", router);

app.listen(port, ()=>{
    console.log("Mai jinda huu at "+ port);
});