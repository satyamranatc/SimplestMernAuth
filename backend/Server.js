import express from "express"
import cors from "cors"
import mongoose from "mongoose"
import "dotenv/config"
import authRoute from "./routes/authRoute.js"

let Port = process.env.PORT;
let MongoUri = process.env.MongoUri;

const app = express();

app.use(express.json())
app.use(cors())

mongoose.connect(MongoUri).then(()=>{
    console.log("Connected to MongoDB...");
})



app.get("/",(req,res)=>{
    return res.json({"mwssage":"Server is Running..."})
})


app.use("/api/auth",authRoute);



app.listen(Port,()=>{
    console.log(`Server is Running On ${Port}...`);
})
