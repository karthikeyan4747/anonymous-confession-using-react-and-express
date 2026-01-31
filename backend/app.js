const express = require("express");
const app = express();

const cors = require("cors");
app.use(cors());

app.use(express.json());

let messages = [];


app.post("/confessions",(req,res)=>{
    messages.push(req.body.text);
    res.json({success:true});
})

app.get("/confessions",(req,res)=>{
    res.json(messages);
})


app.listen(3000,()=>{
    console.log("Server running at http://localhost:3000")
})