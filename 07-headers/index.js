import express from "express";

const app = express();

app.use(express.json())

const port = "8080"

app.get("/",(req,res)=>{
    // console.log(req.headers);
    // console.log(req.get("user-agent"));

    // to set am custom username we will use 

    res.set("x-username","bhavya"); 

    res.removeHeader("x-powered-by");

    // here x is set to prove that the response headers are custom made it is an general practice
    res.json({name:"bhavya",age:"18"})
})


app.listen(port,()=>{
    console.log("got it")
})
