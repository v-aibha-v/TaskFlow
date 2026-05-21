const Todo= require("../models/model")
exports.update = async(req,res)=>{
  try{
    const {id} = req.params
    const{title,description}=req.body
    const response= await Todo.findByIdAndUpdate(
      {_id:id},
      {title,description,updatedAt: Date.now()},
      {new:true}
    )
     res.status(200).json({
            success:true,
            data:response,
            message: `Updated Successfully`,
           })
  }
  catch(err){
    res.status(500).json({
      success:false,
      message:"error"
    })
  }
}