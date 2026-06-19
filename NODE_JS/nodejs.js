const express = required("express");
const app= express();
const PORT=4000;

app.get("/",(req,res)=>{
    res.send("server is live")
})




app.listen (PORT, (req,res)=>{
    console.log (`server is live at http://localhost:${PORT}`);

})
