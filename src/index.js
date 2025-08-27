const express = require('express');

const { PORT } = require('./config/serverConfig')


const app = express();

app.listen(PORT, ()=>{
    console.log(`[INFO]: Server for Shopcart is up and running on port: ${PORT}`);
})