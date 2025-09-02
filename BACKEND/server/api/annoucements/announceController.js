const AnnounceModel = require("./announceModel");

// Add announcement
add = async (req, res) => {
    let formData = req.body;
    let validation = "";

    if (!formData.title) {
        validation += "Title is required. ";
    }
    if (!formData.message) {
        validation += "Message is required. ";
    }
  

    if (validation.trim()) {
        return res.json({
            status: 422,
            success: false,
            message: validation
        });
    }
    else{
        AnnounceModel.findOne({title:formData.title})
        .then(async(announceData)=>{
            if(!announceData){
                let announceObj = new AnnounceModel();
                 let total = await AnnounceModel.countDocuments().exec();
                                    announceObj.autoId = total +1
                                    announceObj.title = formData.title;
                                    announceObj.message = formData.message;
                                  
                                    announceObj.addedById = req.body.addedById;
                                    announceObj.save()
                                    .then((savedAnnounceData) => {
                                        res.json({
                                            success: true,
                                            status: 200,
                                            message: "Announcement added successfully!",
                                            data: savedAnnounceData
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

                
            }else{
                res.json({
                    status: 200,
                    success: false,
                    message: "Announcement with this title already exists",
                    data: announceData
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

// Get all announcements
all = async (req, res) => {
    let formData = req.body;
    let limit = formData?.limit;
    let currentPage = formData?.currentPage;

    delete formData?.limit;
    delete formData?.currentPage;

   AnnounceModel.find(formData)
   .limit(limit)
   .skip((currentPage-1)*limit)
   .populate("addedById")
   .then(async(announceData)=>{
    if(announceData.length>0){
        let total = await AnnounceModel.countDocuments(formData).exec()
        res.json({
            status: 200,
            success: true,
            message: "Announcements loaded successfully",
            total: total,
            data: announceData
        });
    }
    else{
        res.json({
            status: 404,
            success: false,
            message: "No announcement found",
            data: announceData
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

// Get single announcement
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

    }else{
        AnnounceModel.findOne({_id:formData._id})
       
        .then((announceData) => {
            if (!announceData) {
                res.json({
                    status: 404,
                    success: false,
                    message: "No announcement found!"
                });
            } else {
                res.json({
                    status: 200,
                    success: true,
                    message: "Announcement exists",
                    data: announceData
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

}




// Update announcement
update = (req, res) => {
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
    else{
        AnnounceModel.findOne({_id:formData._id})
        .then(async(announceData)=>{
            if(!announceData){
                return res.json({
                    status: 404,
                    success: false,
                    message: "No announcement found"
                });  
            }
            if (!!formData.title) {
                announceData.title = formData.title;
            }
            if (!!formData.message) {
                announceData.message = formData.message;
            }
            announceData.save()
            .then((updatedAnnounce) => {
                res.json({
                    status: 200,
                    success: true,
                    message: "announcement updated successfully",
                    data: updatedAnnounce 
                });
            })
            .catch((err) => {
                res.json({
                    status: 500,
                    success: false,
                    message: "Error saving updated announcement",
                    error: err
                });
            });

        })
        .catch((err) => {
            res.json({
                status: 500,
                success: false,
                message: "Error fetching announcement",
                error: err
            });
        });

    }

    
};

// Change status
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
        AnnounceModel.findOne({ _id: formData._id })
            .then((announceData) => {
                if (!announceData) {
                    res.json({
                        status: 404,
                        success: false,
                        message: "No announcement found!"
                    });
                } else {
                    announceData.status = formData.status;

                    announceData.save()
                        .then((updatedannounceData) => {
                            res.json({
                                status: 200,
                                success: true,
                                message: "announcement status updated successfully!",
                                data: updatedannounceData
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

module.exports = { add, all, single, update, changeStatus };
