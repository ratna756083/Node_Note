//?http:

//Hypertext 


//?create server

const http=require('http');
const fs=require('fs')
// const server=http.createServer((req,res)=>{ 
//     if(req.url==='/'|| req.url==='/home'){
//         //  res.end("Welcome to Home Page")
//         fs.createReadStream('./home.html').pipe(res)

//     }else if(req.url==='/contact'){
//              fs.createReadStream('./contact.html').pipe(res)

//     }else if(req.url==='/login'){
//        fs.createReadStream('./login.html').pipe(res)
//     }else if(req.url==='/register'){
//               fs.createReadStream('./register.html').pipe(res)

//     }else{
//        fs.createReadStream('./404.html').pipe(res)
       
//     }
// }).listen(3000,(err)=>{
//     if(err) throw err
//     console.log("Server is running on port 3000")

// })

//?HTTP methods
//? GET:to fetch data from the server
//? POST:to send data to the server
//? PUT:to update data on the server
//?PATCH:to partial update data on the server
//?DELETE:to delete data from the server

const http = require("http");

const server = http.createServer((req, res) => {

    if (req.method === "GET" && req.url === "/users") {
        res.writeHead(200, { "Content-Type": "application/json" });

        res.end(JSON.stringify({
            message: "Users fetched"
        }));
    }

    else if (req.method === "POST" && req.url === "/users") {
        res.writeHead(201, { "Content-Type": "application/json" });

        res.end(JSON.stringify({
            message: "User created"
        }));
    }

    else if (req.method === "PATCH" && req.url === "/users") {
        res.writeHead(200, { "Content-Type": "application/json" });

        res.end(JSON.stringify({
            message: "User updated"
        }));
    }

    else {
        res.writeHead(404, { "Content-Type": "application/json" });

        res.end(JSON.stringify({
            message: "Route not found"
        }));
    }
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});