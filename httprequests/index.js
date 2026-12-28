import express from "express"

const app = express()

const port = "8000"

app.use(express.json())
app.use(express.text())

app.get("/about",(req,res)=>{
    // res.send("follow us on instagram bhavya sharma @bhvvy1")
    res.json({name:"bhavya",fname:"pankaj"})



    
})



app.post("/about",(req,res)=>{
// to let server know about the type of data which is being posted we use middleware , several 
// types of middleware are there one such is inbuilt middle ware , express already 0has it
//   for this we have app.use(express.json()) this is json middleware
res.end("heyy comeon")

    const response = req.body
    console.log(response)

 
})


app.listen(port,()=>{
    console.log(`server is started on port bhavya ${port}`)
})