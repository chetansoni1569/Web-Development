const epress=require ("express")
const app= express();

app.get("/",(req, res)=>{
    console.log(req.url);
    console.log(req.ip);
    res.send("home page....")
})

app.use((req,res,next)=>{
    console.log("middlewware 1.. user trying ")
    next();     
})

app.listen(3000,()=>{
    console.log("server is running at 3000")
})