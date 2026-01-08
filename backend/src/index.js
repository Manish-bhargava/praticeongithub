const express=require("express");
const app=express();
app.listen(3000,(req,res)=>{
    res.send("server is lisitng on the poirt 30000");
})