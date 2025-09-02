
const mongoose = require("mongoose")

const categorySchema = new mongoose.Schema({
  autoId: {type:Number, default:1},
    categoryName: { type: String, default :""},
    description: { type: String, default :"" },
    status: { type:String , default: "Active" },
    image : {type:String , default:"no-pic.jpg"},
    createdAt : {type:Date , default : Date.now()}
  });
  
  module.exports = mongoose.model("categoryModel" , categorySchema)