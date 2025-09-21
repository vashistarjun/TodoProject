const Todo=require("../model/Todo")

exports.updateTodo= async (req,res)=>{
    const id=req.params.id;
     const {title,description}=req.body;
    //const title=req.body.title;
    // const  description=req.body.description
    try{
        const todos=await Todo.findByIdAndUpdate(id,{
           title,description
        },{new:true})
        if(!todos){
            return res.status(404).json({
                success:false,
                message:"data not found in database"
            })
        }
        res.status(200).json({
            success:true,
            data:todos,
            message:"data updated successfully"
        })
    }
    catch(err){
        res.status(500).json({
            success:false,
            data:err,
            message:"something went wrong"
        })
    }
}