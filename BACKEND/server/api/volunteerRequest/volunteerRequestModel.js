const mongoose = require ('mongoose')
const volRequestSchema = mongoose.Schema({
    autoId: {type:Number, default:1},
    volunteerId:{type:mongoose.Schema.Types.ObjectId, ref:"UserModel"},
    driveId: {type:mongoose.Schema.Types.ObjectId, ref:"driveModel"},
    organizerId: {type:mongoose.Schema.Types.ObjectId, ref:"UserModel"},
    
    status:{type:String, default:"Pending"},
    createdAt:{type:Date, default:Date.now()}

})

module.exports = mongoose.model("volunteerRequest", volRequestSchema)