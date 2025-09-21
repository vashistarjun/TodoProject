const Todo=require("../model/Todo")

exports.deleteTodo= async(req,res)=>{
    try{
        const id=req.params.id;
        const todo=await Todo.findByIdAndDelete(id);
        if(!todo){
            return res.status(404).json({
                success: false,
                message:"cant find details"
            })
        }
        res.status(200).json({
            success: true,
            message: "data deleted successfully"
        })
    }
    catch(errr){
        res.status(500).json({
            success: false,
            message:"something went wrong",
            data:err
        })

    }
}