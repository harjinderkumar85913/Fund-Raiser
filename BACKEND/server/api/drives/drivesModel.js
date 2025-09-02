const mongoose = require("mongoose");

const driveSchema = new mongoose.Schema({
    autoId: { type: Number, default: 1 },
    title: { type: String, default: "" },
    description: { type: String, default: "" },
    location: { type: String, default: "" },
    startDate : {type: String ,  default:""},
    endDate : {type:String, default : ""},
    // date: { type: Date, default: Date.now },
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'categoryModel' },
    // categoryName:{type:String, default:""},
    addedById: { type: mongoose.Schema.Types.ObjectId, ref: 'UserModel'},
    image: { type: String, default: "no-pic.jpg" },
    status: { type: String, default:"Pending"},
    approvalStatus: { type: String, default:"Pending"},
    itemsNeeded: [{ type: String, default: ""}],
    volunteersNeeded: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("driveModel", driveSchema);
