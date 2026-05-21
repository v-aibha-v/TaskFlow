// to make new

const Todo= require("../models/model")
exports.put = async(req,res)=>{
  try{
    const {title,description}=req.body
    const response= await Todo.create({title,description})
    res.status(200).json({
      status:true,
      data:response,
      message:"successfully entered"
    })
  }
  catch(err){
    res.status(500).json({
      status:false,
      data:"not succcessful",
      message:"sorry try again"
    })
  }
}