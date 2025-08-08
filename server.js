const express = require('express')
const app = express()

app.get('/',(req,res)=>{
    res.send("Hello")
})

app.listen(3000,()=>{

    console.log("sever server startd at : http://localhost:3000")
})














