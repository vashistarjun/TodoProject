const express= require('express')
const router=express.Router();

/// import controller
const {createTodo}=require("../controller/createTodo");
const {getTodo}=require("../controller/getTodo")
const {getTodoById}=require("../controller/getTodoById")
const {updateTodo}=require("../controller/updateTodo");
const { deleteTodo } = require('../controller/deleteTodo');


// define Api
router.post("/createTodo",createTodo);
router.get("/getTodo",getTodo)
router.get("/getTodoById/:id",getTodoById) // for taking id
router.put("/updateTodo/:id",updateTodo); //for taking id
router.delete("/deleteTodo/:id",deleteTodo);
module.exports=router