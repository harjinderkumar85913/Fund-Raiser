const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema({
    
    organizerId: { type: mongoose.Schema.Types.ObjectId, ref: 'UserModel' },
   userId: { type: mongoose.Schema.Types.ObjectId, ref: 'UserModel'},
   campaignId: { type: mongoose.Schema.Types.ObjectId, ref: 'campaignModel'},
    amount:{type:String,default:null},
    status: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now }
});
 
module.exports = mongoose.model("donationModel", donationSchema);
