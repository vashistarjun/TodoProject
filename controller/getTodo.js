// import schema
const Todo=require('../model/Todo');

exports.getTodo=async(req,res)=>{
    try{
        //fetch all todo from database
        const todos=await Todo.find({});

        //response
        res.status(200).json({
            success:true,
            data:todos,
            message:"all data is fetch"
        })
    }
    catch(error){
        console.err(err);
        res.status(500).json({
            success:false,
            data:"internal error",
            message:err.message
        })
    }
}