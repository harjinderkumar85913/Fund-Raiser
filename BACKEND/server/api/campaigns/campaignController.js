const { uploadImg } = require("../../utilities/helper");
const campaignModel = require("./campaignModel");
const donation = require("../Donation/donationModel")
const Razorpay = require("razorpay");
// Add a new campaign
add = (req, res) => {
    let validation = "";
    let formData = req.body;

    // Validate incoming data
    if (!formData.title) {
        validation += "Campaign name is required. ";
    }
    if (!req.file) {
        validation += "Image is required. ";
    }
    if(!formData.categoryId){
        validation += "category id required"
    }
    if(!formData.startDate){
        validation += "start date required"
    }
    if(!formData.endDate){
        validation += "end date required"
    }
    if(!formData.goalAmount){
        validation += "goal amount required"
    }
    // if(!formData.categoryName){
    //     validation += "category name required"

    // }



    if (validation.trim()) {
        return res.json({
            status: 422,
            success: false,
            message: validation
        });
    } else {
        // Check for duplicate campaign
        campaignModel.findOne({ title : formData.title })
            .then(async (campaignData) => {
                if (!campaignData) {
                    let campaignObj = new campaignModel();
                    let total = await campaignModel.countDocuments().exec();
                    campaignObj.title = formData.title;
                    campaignObj.description = formData.description;
                    campaignObj.startDate = formData.startDate;
                    campaignObj.endDate = formData.endDate;
                    campaignObj.goalAmount = formData.goalAmount;
                    campaignObj.raisedAmount = formData.raisedAmount;
                    campaignObj.categoryId = formData.categoryId;
                    
                    

                    try {
                        let url = await uploadImg(req.file.buffer); // Uploading image to cloudinary
                        campaignObj.image = url;
                    } catch (err) {
                        return res.json({
                            status: 500,
                            success: false,
                            message: "Error while uploading image!"
                        });
                    }

                    campaignObj.autoId = total + 1;
                    campaignObj.addedById = req.decoded.userId; 


                    campaignObj.save()
                        .then((savedCampaignData) => {
                            res.json({
                                success: true,
                                status: 200,
                                message: "Campaign added successfully!",
                                data: savedCampaignData
                            });
                        })
                        .catch((err) => {
                            res.json({
                                status: 500,
                                success: false,
                                message: "Internal server error",
                                error: err
                            });
                        });
                } else {
                    res.json({
                        status: 200,
                        success: false,
                        message: "Campaign with this name already exists",
                        data: campaignData
                    });
                }
            })
            .catch((err) => {
                res.json({
                    status: 500,
                    success: false,
                    message: "Internal server error",
                    error: err
                });
            });
    }
};

// Get all campaigns with pagination
all = (req, res) => {
    let formData = req.body;
    let limit = formData?.limit;
    let currentPage = formData?.currentPage;

    delete formData?.limit;
    delete formData?.currentPage;

    // Fetch campaigns with limit and pagination
    campaignModel.find(formData)
        .limit(limit)
        .skip((currentPage - 1) * limit)
        .populate("categoryId").populate("addedById") 
        .then(async (campaignData) => {
            if (campaignData.length > 0) {
                let total = await campaignModel.countDocuments(formData).exec();
                res.json({
                    status: 200,
                    success: true,
                    message: "Campaigns loaded successfully",
                    total: total,
                    data: campaignData
                });
            } else {
                res.json({
                    status: 404,
                    success: false,
                    message: "No campaigns found",
                    data: campaignData
                });
            }
        })
        .catch((err) => {
            res.json({
                status: 500,
                success: false,
                message: "Internal server error",
                error: err
            });
        });
};

// Get a single campaign by its ID
single = (req, res) => {
    let validation = "";
    let formData = req.body;

    if (!formData._id) {
        validation += "_id is required.";
    }

    if (validation.trim()) {
        return res.json({
            status: 422,
            success: false,
            message: validation
        });
    } else {
        campaignModel.findOne({ _id: formData._id })
        .populate("addedById" , "name email")
            .then((campaignData) => {
                if (!campaignData) {
                    res.json({
                        status: 404,
                        success: false,
                        message: "No campaign found!"
                    });
                } else {
                    res.json({
                        status: 200,
                        success: true,
                        message: "Campaign exists",
                        data: campaignData
                    });
                }
            })
            .catch((err) => {
                res.json({
                    status: 500,
                    success: false,
                    message: "Internal server error",
                    error: err
                });
            });
    }
};



const update = (req, res) => {
    let formData = req.body;
    let validation = "";

    if (!formData._id) {
        validation += "_id is required";
    }

    if (!!validation.trim()) {
        return res.json({
            status: 422,
            success: false,
            message: validation
        });
    }

    campaignModel.findOne({ _id: formData._id })
        .then(async (campaignData) => {
            if (!campaignData) {
                return res.json({
                    status: 404,
                    success: false,
                    message: "No campaign found"
                });
            }

            // Optional field updates
            if (!!formData.title) {
                campaignData.title = formData.title;
            }
            if (!!formData.description) {
                campaignData.description = formData.description;
            }
            if (!!formData.goalAmount) {
                campaignData.goalAmount = formData.goalAmount;
            }
           
            if(!!formData.raisedAmount){
                campaignData.raisedAmount = formData.raisedAmount
            }
            if(!!formData.startDate){
                campaignData.startDate = formData.startDate
            }
            if(!!formData.endDate){
                campaignData.endDate = formData.endDate
            }

            // Optional image update
            if (req.files?.image) {
                try {
                    const imgUrl = await uploadImg(req.files.image[0].buffer);
                    campaignData.image = imgUrl;
                } catch (err) {
                    console.log("Image Upload Error -->", err);
                    return res.json({
                        status: 500,
                        success: false,
                        message: "Error while uploading image"
                    });
                }
            }

            campaignData.save()
                .then((updatedCampaign) => {
                    res.json({
                        status: 200,
                        success: true,
                        message: "Campaign updated successfully",
                        data: updatedCampaign
                    });
                })
                .catch((err) => {
                    res.json({
                        status: 500,
                        success: false,
                        message: "Error saving updated campaign",
                        error: err
                    });
                });
        })
        .catch((err) => {
            res.json({
                status: 500,
                success: false,
                message: "Error fetching campaign",
                error: err
            });
        });
};




// Change campaign status (active/inactive)
changeStatus = (req, res) => {
    let validation = "";
    let formData = req.body;

    if (!formData._id) {
        validation += "_id is required.";
    }
    if (formData.status === undefined || formData.status === null) {
        validation += " Status is required.";
    }

    if (validation.trim()) {
        return res.json({
            status: 422,
            success: false,
            message: validation
        });
    } else {
        campaignModel.findOne({ _id: formData._id })
            .then((campaignData) => {
                if (!campaignData) {
                    res.json({
                        status: 404,
                        success: false,
                        message: "No campaign found!"
                    });
                } else {
                    campaignData.status = formData.status;

                    campaignData.save()
                        .then((updatedCampaignData) => {
                            res.json({
                                status: 200,
                                success: true,
                                message: "Campaign status updated successfully!",
                                data: updatedCampaignData
                            });
                        })
                        .catch((err) => {
                            res.json({
                                status: 500,
                                success: false,
                                message: "Internal server error",
                                error: err
                            });
                        });
                }
            })
            .catch((err) => {
                res.json({
                    status: 500,
                    success: false,
                    message: "Internal server error",
                    error: err
                });
            });
    }
};



const pay = async (req, res) => {
    try {
        // Order Step
        
            let validationErrors = "";
            // Validate required fields
            if(req.body.step == "order"){
            if (!req.body._id) validationErrors += "_id is required ";
            if (!req.body.raisedAmount) validationErrors += "Raised amount is required. ";
           

            // Return validation errors
            if (validationErrors) {
                return res.json({
                    success: false,
                    status: 400,
                    message: validationErrors.trim(),
                });
            }

            console.log(process.env.RAZORPAY_KEY_ID);
            
            // Razorpay order creation
            const razorpay = new Razorpay({
                key_id: process.env.RAZORPAY_KEY_ID,
                key_secret: process.env.RAZORPAY_KEY_SECRET,
            });
            
            let totalAmount=req.body.raisedAmount
            const options = {
                amount: totalAmount * 100, // Razorpay expects amount in paise
                currency: "INR",
                receipt: "receipt_order_" + new Date().getTime(),
            };

            const order = await razorpay.orders.create(options);
            let campianData = await campaignModel.findOne({ _id: req.body._id })

            campianData.raisedAmount += req.body.raisedAmount
    let savedCompaign = await campianData.save()
return res.json({
                success: true,
                status: 200,
                message: "Donated successfully",
                order: order,
                totalAmount: totalAmount,
                data:savedCompaign,
            });

        }
        if(req.body.step == "confirm"){
   
const newDonation = new donation({
               userId: req.body.userId,
                organizerId: req.body.organizerId,
                amount: req.body.amount,
                campaignId:req.body.campaignId
            });

            const savedDonation = await newDonation.save();


            return res.json({
                success: true,
                status: 200,
                message: "Razorpay order created",
                donationData:savedDonation
            });

        }
        
        


        // Confirm Step
        
          
          
           

            

            
           
            
            
        

        // Invalid step
        
    } catch (err) {
        console.error("Add booking error:", err);
        return res.json({
            success: false,
            status: 500,
            message: err.message || "Something went wrong",
        });
    }
};



const approvalStatus = (req, res) => {
    let validation = "";
    let formData = req.body;

    if (!formData._id) {
        validation += "_id is required.";
    }
    if (!formData.approvalStatus ) {
        validation += " Status is required.";
    }

    if (validation.trim()) {
        return res.json({
            status: 422,
            success: false,
            message: validation
        });
    } else {
        campaignModel.findOne({ _id: formData._id })
            .then((campaignData) => {
                if (!campaignData) {
                    res.json({
                        status: 404,
                        success: false,
                        message: "No campaign found!"
                    });
                } else {
                    campaignData.approvalStatus = formData.approvalStatus;

                    campaignData.save()
                        .then((updatedCampaignData) => {
                            res.json({
                                status: 200,
                                success: true,
                                message: "Campaign status updated successfully!",
                                data: updatedCampaignData
                            });
                        })
                        .catch((err) => {
                            res.json({
                                status: 500,
                                success: false,
                                message: "Internal server error",
                                error: err
                            });
                        });
                }
            })
            .catch((err) => {
                res.json({
                    status: 500,
                    success: false,
                    message: "Internal server error",
                    error: err
                });
            });
    }
};


module.exports = { add, all, single, update, changeStatus ,pay,approvalStatus};
