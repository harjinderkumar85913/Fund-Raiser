const mongoose = require("mongoose")

const fundSchema = new mongoose.Schema({
    autoId:{type:Number, default:1},
    organizerId:{type:mongoose.Schema.Types.ObjectId, ref:"organizerModel"},
    campaignId:{type:mongoose.Schema.Types.ObjectId, ref:"campaignModel"},
    donorId:{type:mongoose.Schema.Types.ObjectId, ref:"userModel"},
    amount:{type:Number, default:0},
    donationDate:{type:Date, default:Date.now},
    paymentMethod:{type:String, default:""},
    status:{type:Boolean, default:true},
    createdAt:{type:Date, default:Date.now()}

})

module.exports = mongoose.model("fundModel", fundSchema)