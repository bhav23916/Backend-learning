// import http from "http"; this is done in es modules 
// var http = require('http'); this is the way to import in common js 

// to change this to import syntax move to package.json and change type to modules from common js 

// const http = require("http");   

import http from "http";

// const server = http.createServer((req,res)=>{
//     res.end("hello this is my first server")
// })


const server = http.createServer((req,res)=>{
    res.end("happy bhavya")
})
server.listen(2000,()=>{
    console.log("server is listening on port 2000")
})

