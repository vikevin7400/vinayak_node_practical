const http = require('http');

const server = http.createServer((req,resp)=>{
    resp.end("Hi")
})

server.listen(3000,()=>{
    console.log("running...");
    
})