
import express from "express";
// npm installimport express from "express"

import cors from "cors";

const app = express("http:")

const port = "8000"

// after using origin all the other request get blocked form other server

app.use(cors({
    "origin":"http://localhost:5173" 
}))

app.use(express.json())

// app.get("/",(req,res)=>{
//     // res.send("follow us on instagram bhavya sharma @bhvvy1")
//     res.json({name:"bhavya",fname:"pankaj"})

//     // we can send html we can also send json file and many more things
// })
app.post("/",(req,res)=>{
    console.log(req.body); 
    res.send("received successfully")
})


app.listen(port,()=>{
    console.log(`server is started on port bhavya ${port}`)
})