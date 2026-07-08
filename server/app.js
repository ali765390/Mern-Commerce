import express from "express";
import "dotenv/config";
import router from "./routes/testroute.js";
const port=process.env.PORT;
const app=express();
app.use(express.json());
app.use("/user",router);
app.listen(port,()=>{
    console.log("server is started successfully at port ",port)
})
