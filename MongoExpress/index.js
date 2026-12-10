const express = require('express');
const app = express();
const mongoose = require('mongoose');
const path = require('path');
const Chat = require('./Models/chat.js');
const methodOverride = require('method-override');
app.use(methodOverride('_method'));
const ExpressError = require('./ExpressError.js');

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));

main()
    .then((res) => {
        console.log("Database connected successfully");
    })
    .catch((err) => {
        console.error(err);
    });

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

// Index Route
app.get("/chats",async (req,res)=>{
    let chats = await Chat.find();
    // console.log(chats);
    res.render("index.ejs",{chats});
})

// New Route   
// app.get("/chats/new",(req,res)=>{
//     throw new ExpressError(404,"Page not found");
//     res.render("new.ejs");
// });

app.get("/chats/new",asyncWrap(async(req,res)=>{
    res.render("new.ejs");
}));

// create route
app.post("/chats",asyncWrap(async(req,res)=>{
    let {from,to,msg} = req.body;
    let newChat = new Chat({
        from: from,
        to: to,
        msg: msg,
        create_at: new Date()
    })
    newChat
        .save()
        .then((result) => {
            console.log("Chat created successfully");
        })
        .catch((err) => {
            console.error(err);
        });
    res.redirect("/chats");
}));

function asyncWrap(fn){
    return function(req,res,next){
        fn(req,res,next).catch((err)=>next(err));   
    };
}

// new - show route
app.get("/chats/:id",asyncWrap(async(req,res,next)=>{
    let{id} = req.params;
    let chat = await Chat.findById(id);
       if (!chat) {
        res.send("Chat not found!");
    } else {
        res.render("edit.ejs", { chat });
    }
}));

// edit route
app.get("/chats/:id/edit",async (req,res)=>{
    let {id} = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs",{chat});
});

// update route
app.put("/chats/:id",async (req,res)=>{
    let {id} = req.params;
    let {msg : newMsg} = req.body;
    // console.log(newMsg);
    let updatedChat = await Chat.findByIdAndUpdate(
        id,
        {msg:newMsg},
        {runValidators:true,new:true}
    );
    console.log(updatedChat);
    res.redirect("/chats");
});

// delete route
app.delete("/chats/:id",async (req,res)=>{
    let {id} = req.params;
    let deletedChat = await Chat.findByIdAndDelete(id);
    console.log(deletedChat);
    res.redirect("/chats");
});

app.get('/',(req,res)=>{    
    res.send("Hello World");
});

const handleValidationError = (err) => {
    console.log("This was a validation error.Please check the data you are sending.");
    console.dir(err.message);
    return err;
}

app.use((err,req,res,next)=>{
    console.log(err.name);
    if(err.name === "ValidationError"){
        err = handleValidationError(err);
    }
    next(err);
});

// Error handling middleware
app.use((err,req,res,next)=>{
    let {status=500,message="Something went wrong"} = err;
    res.status(status).send(message);
});

app.listen(8080,()=>{
    console.log("Server is running on port 8080");
});