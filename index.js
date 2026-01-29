require('dotenv').config();
const express = require('express');
const app = express();
const port = 5000;

app.get('/',(req,res)=>{
    res.send("hey, how are you ")
})

app.get('/twitter',(req,res)=>{
    res.send("this is routed to /twitter")
})

app.get('/vignesh', (req,res)=>{
    res.send("<h1> Hello Vignesh! </h1>")
})

app.listen(process.env.PORT,(req,res)=>{
    console.log(`Now this app is running on ${process.env.PORT}`);
})