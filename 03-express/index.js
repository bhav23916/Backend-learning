import express from "express"

const app = express()

const port = "8000"

app.get("/about",(req,res)=>{
    // res.send("follow us on instagram bhavya sharma @bhvvy1")
    res.json({name:"bhavya",fname:"pankaj"})

    // we can send html we can also send json file and many more things
})


app.listen(port,()=>{
    console.log(`server is started on port bhavya ${port}`)
})