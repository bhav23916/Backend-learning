// import express from "express"

// const app = express()

// const port = 8000;

// app.get("/about",(req,res)=>{
//     res.send("heyy bhavya")
// })

// app.listen(port,()=>{
//     console.log("started listening")
// })

// let us implement route parameters over here this will allow us to recieve a perticular data on an url parameter such as id 

import express from "express"

const user = [
  {
    "id": 1,
    "name": "Aarav Sharma",
    "username": "aarav_s",
    "email": "aarav.sharma@example.com",
    "role": "admin",
    "isActive": true
  },
  {
    "id": 2,
    "name": "Priya Verma",
    "username": "priyav",
    "email": "priya.verma@example.com",
    "role": "editor",
    "isActive": true
  },
  {
    "id": 3,
    "name": "Rohan Kapoor",
    "username": "rohan_k",
    "email": "rohan.kapoor@example.com",
    "role": "user",
    "isActive": false
  },
  {
    "id": 4,
    "name": "Ananya Iyer",
    "username": "ananya_i",
    "email": "ananya.iyer@example.com",
    "role": "user",
    "isActive": true
  },
  {
    "id": 5,
    "name": "Vikram Singh",
    "username": "vikram_singh",
    "email": "vikram.singh@example.com",
    "role": "moderator",
    "isActive": true
  }
]


const app = express()

const port = 8000;

app.get("/about/:id",(req,res)=>{
  
    const userid = Number(req.params.id);

    const details = user.find((entry)=>entry.id === userid);

    if (!details) {
        return res.status(404).json({ message: "User not found" });
    }

    res.json(details);
    // res.send(userid);
})

app.listen(port,()=>{
    console.log("started listening")
})
