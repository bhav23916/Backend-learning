import http from "http";

const server = http.createServer((req,res)=>{

    // console.log(req.url);
    if(req.url == "/"){
        res.end("home page");
    }
    else if(req.url == "/about"){
        res.end("about page");

    }
    else if(req.url == "/contact"){
        res.end("contact page");
    }
    else{
        res.end("404 not found");
    }
})

server.listen(3000,()=>{
    console.log("listening on port 3000");
})

