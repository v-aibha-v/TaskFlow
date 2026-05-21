const Todo=require("../models/model")
exports.del= async(req,res)=>{
  try{
    const {id}= req.params
    await Todo.findByIdAndDelete(id)
    res.status(200).json({
      status:true,
      message:"successful"
    })
  }
  catch(err){
    res.status(500).json({
      status:false,
      message:"error"
    })
  }
}