const mongoose = require("mongoose");

const campaignSchema = new mongoose.Schema({
    autoId: { type: Number, default: 1 },
    title: { type: String, default:"" },
    description: { type: String, default :""},
    goalAmount: { type: Number, default:0 },
    raisedAmount: { type: Number, default: 0 },
    startDate : {type: String ,  default:""},
    endDate : {type:String, default : ""},
    // categoryName: {type:String, default : ""},
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'categoryModel' },
    addedById: { type: mongoose.Schema.Types.ObjectId, ref: 'UserModel'},
    image: { type: String, default: "no-pic.jpg" },
    status: { type: String, default: "Pending" },
    approvalStatus: { type: String, default:"Pending"},
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("campaignModel", campaignSchema);
