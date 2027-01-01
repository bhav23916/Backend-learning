
// import express from "express";

// // import cors from "cors";

// const app = express();

// const port = 8000;

// // after using origin all the other request get blocked form other server



// // app.use(cors({
// //     "origin":"http://localhost:5173" 
// // }))

// const idcode = "121";

// app.use(express.json());

// app.use((req, res, next) => {
//     if (req.body.id !== idcode) {
//         return res.status(401).send("wrong idcode");
//     }
//     next();
// });

// app.get("/",(req,res)=>{
//     // res.send("follow us on instagram bhavya sharma @bhvvy1")
//     res.json({name:"bhavya",fname:"pankaj"})

// //     // we can send html we can also send json file and many more things
// })
// app.post("/",(req,res)=>{
//     console.log(req.body); 
//     res.send("received successfully")
// })


// app.listen(port,()=>{
//     console.log(`server is started on port bhavya ${port}`)
// })




import express from "express";

const app = express();
const port = 8000;
const idcode = "121";

app.use(express.json());

const checkId = (req, res, next) => {
    if (req.body?.id !== idcode) {
        return res.status(401).send("wrong idcode");
    }
    next();
};

app.get("/", (req, res) => {
    res.json({ name: "bhavya", fname: "pankaj" });
});

app.post("/", checkId, (req, res) => {
    console.log(req.body);
    res.status(200).send("received successfully");
});

app.listen(port, () => {
    console.log(`server is started on port bhavya ${port}`);
});