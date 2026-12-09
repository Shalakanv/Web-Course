const express = require("express");
const app = express();
const ExpressError = require("./ExpressError");

// app.use((req,res,next)=>{
//     console.log("Hi,I am middleware");
//     next();
// });

// logger - morgans
// app.use((req,res,next)=>{
//     req.time = Date.now();
//     console.log(req.time);
//     console.log(req.method,req.hostname,req.path);
//     next();
// });

// middleware works for specific path
app.use("/random",(req,res,next)=>{
    console.log("I am only for random");
    next();
})

app.get("/api",(req,res,next)=>{
    let {token} = req.query;
    if(token === "giveaccess"){
        next();
    }
    throw new ExpressError(401,"ACCESS DENIED");
});

app.get("/api",(req,res)=>{
    res.send("data");
})

app.get("/",(req,res)=>{
    res.send("Hi I am root");
})

app.get("/random",(req,res)=>{
    res.send("This is a random page");
})

app.get("/err",(req,res)=>{
    abcd = abcd;
});

app.get("/admin",(req,res)=>{
    throw new ExpressError(403,"Access to admin is denied");
});

app.use((err,req,res,next)=>{
    let { status=500, message} = err;
    res.status(status).send(message);
});



app.use((req,res)=>{
    res.send("page not found");
})

app.listen(8080,()=>{
    console.log(403,"Server listening on port 8080");
});