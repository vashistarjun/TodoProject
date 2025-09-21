const Todo=require("../model/Todo")
exports.getTodoById=async(req,res)=>{
    try{
        //exract by id 
        const id=req.params.id;
        const todos= await Todo.findById(id)
       if(!todos){
        return res.status(404).json({
            success:false,
            message:"data not found in database"
        })
       }
        res.status(200).json({
            success:true,
            data:todos,
            message:"data fetched successfully..."


        })
    }
    catch(err){
        res.status(500).json({
            success:false,
            data:err,
            message:"failed to fetch data...."
        })
    }
}