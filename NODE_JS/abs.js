const express=require("express");
const app =express();
const port =5000;

app.use(express.json());
//custom middleware
app.use((req,res)=>{
    console.log(req,path);
    console.log("custom middleware");
    next();
    
    
})
//path specific middleware
app.use("/user", (req, res, next) => {
    console.log("user middleware");
    next();
});

app.get("/",(req,res)=>{
    res.send("hello from server")
})
app.get("/user/:id/data",(req,res)=>{
    const params=req.params
    const id=params.id
    console.log("user",id);
    res.send(id)
    
})
app.get("/product/:id/data",(req,res)=>{
    const params=req.params
    const id=params.id
    console.log("product",id);
    res.send(id)
    
})

app.listen(port,()=>console.log("server running on port"+port));