const mongoose = require('mongoose')
const { type } = require('server/reply')

const announceSchema = mongoose.Schema({
    autoId:{type:Number, default:1},
    addedById:{type:mongoose.Schema.Types.ObjectId, ref:"UserModel"},
    title:{type:String, default:""},
    message : {type:String , default:""},
    status:{type:String, default:"Active"},
    createdAt:{type:Date, default:Date.now()}

})

module.exports = mongoose.model("announceModel", announceSchema)