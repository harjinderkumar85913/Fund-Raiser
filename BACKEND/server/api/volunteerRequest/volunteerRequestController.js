const volunteerRequestModel = require("./volunteerRequestModel");

// Add a new volunteer request
add = (req, res) => {
    let validation = "";
    let formData = req.body;

    if (!formData.driveId) {
        validation += "driveId is required. ";
    }

    if (validation.trim()) {
        return res.json({
            status: 422,
            success: false,
            message: validation
        });
    } else {
        volunteerRequestModel.findOne({
            volunteerId: formData.volunteerId,
            driveId: formData.driveId
        })
        .then(async (existingRequest) => {
            if (!existingRequest) {
                let newRequest = new volunteerRequestModel();
                let total = await volunteerRequestModel.countDocuments().exec();

                newRequest.volunteerId = req.body.volunteerId;
                newRequest.driveId = formData.driveId;
                newRequest.organizerId = formData.organizerId;
                newRequest.autoId = total + 1;

                newRequest.save()
                    .then((savedData) => {
                        res.json({
                            success: true,
                            status: 200,
                            message: "Volunteer request added successfully!",
                            data: savedData
                        });
                    })
                    .catch((err) => {
                        res.json({
                            status: 500,
                            success: false,
                            message: "Internal server error",
                            error: err.message
                        });
                    });
            } else {
                res.json({
                    status: 200,
                    success: false,
                    message: "Volunteer request already exists",
                    data: existingRequest
                });
            }
        })
        .catch((err) => {
            res.json({
                status: 500,
                success: false,
                message: "Internal server error",
                error: err.message
            });
        });
    }
};

// Get all volunteer requests with pagination
all = (req, res) => {
    let formData = req.body;
    let limit = formData?.limit;
    let currentPage = formData?.currentPage;

    delete formData?.limit;
    delete formData?.currentPage;

    volunteerRequestModel.find(formData)
    .populate("volunteerId").populate("driveId").populate("organizerId")
        .limit(limit)
        .skip((currentPage - 1) * limit)
        .then(async (data) => {
            if (data.length > 0) {
                let total = await volunteerRequestModel.countDocuments(formData).exec();
                res.json({
                    status: 200,
                    success: true,
                    message: "Volunteer requests loaded successfully",
                    total: total,
                    data: data
                });
            } else {
                res.json({
                    status: 404,
                    success: false,
                    message: "No volunteer requests found",
                    data: data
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

// Get a single volunteer request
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
        volunteerRequestModel.findOne({ _id: formData._id })
        .populate("volunteerId", "name email")
        .populate("driveId", "title")
        .then((data) => {
            if (!data) {
                res.json({
                    status: 404,
                    success: false,
                    message: "No volunteer request found!"
                });
            } else {
                res.json({
                    status: 200,
                    success: true,
                    message: "Volunteer request exists",
                    data: data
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

// Update a volunteer request
update = (req, res) => {
    let formData = req.body;
    let validation = "";

    if (!formData._id) {
        validation += "_id is required";
    }

    if (validation.trim()) {
        return res.json({
            status: 422,
            success: false,
            message: validation
        });
    }

    volunteerRequestModel.findOne({ _id: formData._id })
        .then((data) => {
            if (!data) {
                return res.json({
                    status: 404,
                    success: false,
                    message: "No volunteer request found"
                });
            }

            if (formData.assignedTasks) {
                data.assignedTasks = formData.assignedTasks;
            }
            if (formData.status !== undefined) {
                data.status = formData.status;
            }

            data.save()
                .then((updatedData) => {
                    res.json({
                        status: 200,
                        success: true,
                        message: "Volunteer request updated successfully",
                        data: updatedData
                    });
                })
                .catch((err) => {
                    res.json({
                        status: 500,
                        success: false,
                        message: "Error saving updated data",
                        error: err
                    });
                });
        })
        .catch((err) => {
            res.json({
                status: 500,
                success: false,
                message: "Error fetching data",
                error: err
            });
        });
};

// Change volunteer request status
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
        volunteerRequestModel.findOne({ _id: formData._id })
            .then((data) => {
                if (!data) {
                    res.json({
                        status: 404,
                        success: false,
                        message: "No volunteer request found!"
                    });
                } else {
                    data.status = formData.status;

                    data.save()
                        .then((updatedData) => {
                            res.json({
                                status: 200,
                                success: true,
                                message: "Status updated successfully!",
                                data: updatedData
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
      volunteerRequestModel.findOne({_id:req.body._id})
        .then((volunteerRequestModelData) =>{
            if(!volunteerRequestModelData)
            {
                res.json({
                    status:404,
                    success:false, 
                    message:"Data not found"
                })
            }
            else{
                if(req.body.status){
                  volunteerRequestModelData.status = req.body.status
                }
              volunteerRequestModelData.save()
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

module.exports = { add, all, single, update, changeStatus,updateStatus };
