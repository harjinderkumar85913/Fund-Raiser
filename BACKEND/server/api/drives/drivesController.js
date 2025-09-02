const { uploadImg } = require("../../utilities/helper");
const driveModel = require("./drivesModel");

add = (req, res) => {
    let validation = "";
    let formData = req.body;

    if (!formData.title) {
        validation += "Drive title is required. ";
    }
    // if (!formData.date) {
    //     validation += "Drive date is required. ";
    // }
    if (!formData.location) {
        validation += "Location is required. ";
    }
    if (!req.file) {
        validation += "Image is required. ";
    }
    if(!formData.startDate){
        validation += "start date required"
    }
    if(!formData.endDate){
        validation += "end date required"
    }
    if(!formData.categoryId){
        validation += "category id required"
    }

  

    if (validation.trim()) {
        return res.json({
            status: 422,
            success: false,
            message: validation
        });
    } else {
        driveModel.findOne({ title: formData.title })
            .then(async (driveData) => {
                if (!driveData) {
                    let driveObj = new driveModel();
                    let total = await driveModel.countDocuments().exec();
                    driveObj.title = formData.title;
                    driveObj.description = formData.description;
                    driveObj.location = formData.location;
                    driveObj.categoryId = formData.categoryId;
                    driveObj.volunteersNeeded = formData.volunteersNeeded;
                    driveObj.itemsNeeded = formData.itemsNeeded;
                    driveObj.startDate = formData.startDate
                    driveObj.endDate = formData.endDate
                    

                    try {
                        let url = await uploadImg(req.file.buffer);
                        driveObj.image = url;
                    } catch (err) {
                        return res.json({
                            status: 500,
                            success: false,
                            message: "Error while uploading image!",
                        });
                    }

                    driveObj.autoId = total + 1;
                    driveObj.addedById = req.decoded.userId; 

                    driveObj.save()
                        .then((savedDriveData) => {
                            res.json({
                                success: true,
                                status: 200,
                                message: "Drive added successfully!",
                                data: savedDriveData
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
                        message: "Drive with this title already exists",
                        data: driveData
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

all = (req, res) => {
    let formData = req.body;
    let limit = formData?.limit;
    let currentPage = formData?.currentPage;

    delete formData?.limit;
    delete formData?.currentPage;

    driveModel.find(formData)
    .populate("categoryId").populate("addedById")
        .limit(limit)
        .skip((currentPage - 1) * limit)
        .then(async (driveData) => {
            if (driveData.length > 0) {
                let total = await driveModel.countDocuments().exec();
                res.json({
                    status: 200,
                    success: true,
                    message: "Drives loaded successfully",
                    total: total,
                    data: driveData
                });
            } else {
                res.json({
                    status: 404,
                    success: false,
                    message: "No drives found",
                    data: driveData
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
        driveModel.findOne({ _id: formData._id })
            .then((driveData) => {
                if (!driveData) {
                    res.json({
                        status: 404,
                        success: false,
                        message: "No drive found!"
                    });
                } else {
                    res.json({
                        status: 200,
                        success: true,
                        message: "Drive exists",
                        data: driveData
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



update = (req, res) => {
    let formData = req.body;
    let validation = "";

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
        driveModel.findOne({ _id: formData._id })
            .then(async (driveData) => {
                if (!driveData) {
                    res.json({
                        status: 404,
                        success: false,
                        message: "No drive found!"
                    });
                } else {
                    if (formData.title) {
                        driveData.title = formData.title;
                    }
                    if (formData.description) {
                        driveData.description = formData.description;
                    }
                    if (formData.location) {
                        driveData.location = formData.location;
                    }
                    if (formData.volunteersNeeded) {
                        driveData.volunteersNeeded = formData.volunteersNeeded;
                    }
                    if (formData.itemsNeeded) {
                        driveData.itemsNeeded = formData.itemsNeeded;
                    }
                    if(formData.startDate){
                        driveData.startDate = formData.startDate
                    }
                    if(formData.endDate){
                        driveData.endDate = formData.endDate
                    }

                    if (req.file) {
                        try {
                            let url = await uploadImg(req.file.buffer);
                            driveData.image = url;
                        } catch (err) {
                            return res.json({
                                status: 500,
                                success: false,
                                message: "Error while uploading image!"
                            });
                        }
                    }

                    driveData.save()
                        .then((updatedDriveData) => {
                            res.json({
                                status: 200,
                                success: true,
                                message: "Drive updated successfully!",
                                data: updatedDriveData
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
        driveModel.findOne({ _id: formData._id })
            .then((driveData) => {
                if (!driveData) {
                    res.json({
                        status: 404,
                        success: false,
                        message: "No drive found!"
                    });
                } else {
                    driveData.status = formData.status;

                    driveData.save()
                        .then((updatedDriveData) => {
                            res.json({
                                status: 200,
                                success: true,
                                message: "Drive status updated successfully!",
                                data: updatedDriveData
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

updateStatus = (req,res) =>{
    let validationError = []
    if(!req.body._id)
    {
        validationError.push("id is required")
    }
    if(!req.body.status){
        validationError.push("status is required")
    }
    if(validationError.length > 0)
    {
        res.json({
            status:422,
            success:false,
            message:"Validation error occurs",
            error:validationError
        })
    }
    else{
      driveModel.findOne({_id:req.body._id})
        .then((driveModelData) =>{
            if(!driveModelData)
            {
                res.json({
                    status:404,
                    success:false, 
                    message:"Data not found"
                })
            }
            else{
                if(req.body.status){
                  driveModelData.status = req.body.status
                }
              driveModelData.save()
                .then(
                    (resSave) =>{
                        res.json({
                            status:200,
                            success:true,
                            message:"Data Updated Successfully",
                            data:resSave
                        })
                    }
                )
                .catch(
                    (err) =>{
                        res.json({
                            status:500,
                            success:false,
                            message:"Internal server error",
                            errors:err.message
                        })
                    }
                )
            }
        })
        .catch(
            (err) =>{
                res.json({
                    status:500,
                    success:false,
                    message:"Internal server error",
                    errors:err.message
                })
            }
        )
    }
}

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
        driveModel.findOne({ _id: formData._id })
            .then((campaignData) => {
                if (!campaignData) {
                    res.json({
                        status: 404,
                        success: false,
                        message: "No drive found!"
                    });
                } else {
                    campaignData.approvalStatus = formData.approvalStatus;

                    campaignData.save()
                        .then((updatedCampaignData) => {
                            res.json({
                                status: 200,
                                success: true,
                                message: "Drive status updated successfully!",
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
module.exports = { add, all, single, update, changeStatus,updateStatus , approvalStatus};
