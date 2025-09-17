require('dotenv').config();
const { json } = require('body-parser');
const express=require('express')
const app=express();
const PORT=process.env.PORT || 3000;
app.listen(PORT,()=>{
    console.log("App running....");
})
// middleware to parse json data request data
app.use(express.json());

//import routes for Todo API
const todoRoutes=require('./routes/todo')
//mount the todo API routes
app.use("/api/v1",todoRoutes);

// connected to db
const dbConnect=require('./config/database')
dbConnect();

//default route
app.get("/",(req,res)=>{
    console.log(`<h1> this is homepage baby</h1>`);
})