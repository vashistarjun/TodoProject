// import schema
const Todo=require('../model/Todo');

//define route handler

exports.createTodo= async(req,res)=>{
    try{
        //extract title and description from the request body
        const{title,description}=req.body;
        // create a todo obj  and insert in db
        const response=await Todo.create({title,description});
        res.status(200).json(
            {
                success:true,
                data:response,
                message:"entry created successfully"
            }
        );
    }
    catch(err){
        console.err(err);
        res.status(500).json(
            {
                success:false,
                data:"internal error",
                message:err.message
            }
        )
    }
}