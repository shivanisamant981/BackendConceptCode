const  express= require("express");
const app=express();
app.use(express.json());
const userModel=require('./db');

app.get("/",function(req,res){
    res.send("hello this is server");


})

app.get("/create",async function(req, res){
     let createUser=await userModel.create({
        user:"saurabh",
        email:"saurabhsamant797@gmail.com",
        username:"saurabh samant"
    })
    res.send(createUser);
})
app.get("/update",async (req, res)=>{
    let updatedUser= await userModel.findOneAndUpdate({username:"shivani samant"}, 
        {user:"ramsingh",email:"saurabh@gmail.com",username:"saurabh"}, {new:true})
    res.send(updatedUser);


})
app.get("/read",async (req,res)=>{
    let userView=await userModel.find();
    res.send(userView);
})
app.get("/delete",async (req, res)=>{
    let userDelete=await userModel.findOneAndDelete({username:"saurabh samant"})
    res.send(userDelete)
})


app.listen(3000);