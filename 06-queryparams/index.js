import express from "express"

const app = express();

const port = 8000;

const users = [
  { id: 1, name: 'Aarav', role: 'admin' },
  { id: 2, name: 'Priya', role: 'user' },
  { id: 3, name: 'Rohan', role: 'admin' },
  { id: 4, name: 'Neha', role: 'editor' }
];




app.get("/users",(req,res)=>{
    console.log(req.query);

    const {role,name}= req.query;

    let result = [...users];

    if(role){
        result = result.filter((user)=>user.role.toLowerCase()===role.toLowerCase())
    }
    if(name){
        result = result.filter((user)=>user.name.toLowerCase().includes(name.toLowerCase()))
    }
    res.json(result);

})

app.listen(port,()=>{
    console.log("server started")
})

