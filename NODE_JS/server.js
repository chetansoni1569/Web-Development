const express = required("express")
const app =express()
const PORT= 4000;

app.get ("/search ", (req,res)=>{
    const query = req.query;
    console.log(query);
    res.send("query received",query)
})


app.get("/user/:id/data", (req, res)=>{
    const params= req.params;
    console.log(params);
    res.send("params received", params);
})

app.listen 