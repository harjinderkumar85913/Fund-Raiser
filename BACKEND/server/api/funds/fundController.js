const fundModel = require("./fundModel");

// Add Fund
add = (req, res) => {
    let validation = "";
    let formData = req.body;

   
    if (!formData.campaignId) {
        validation += "Campaign ID is required. ";
    }
    if (!formData.donorId) {
        validation += "Donor ID is required. ";
    }
    if (!formData.amount) {
        validation += "Amount is required. ";
    }
    if (!formData.paymentMethod) {
        validation += "Payment Method is required. ";
    }

    if (validation.trim()) {
        return res.json({
            status: 422,
            success: false,
            message: validation
        });
    } else {
        fundModel.findOne({ autoId: formData.autoId })
            .then(async (fundData) => {
                if (!fundData) {
                    let fundObj = new fundModel();
                    let total = await fundModel.countDocuments().exec();

                    fundObj.autoId = total + 1;
                    fundObj.organizerId = req.decoded._id;

                    fundObj.campaignId = formData.campaignId;
                    fundObj.donorId = formData.donorId;
                    fundObj.amount = formData.amount;
                    fundObj.donationDate = formData.donationDate || Date.now();
                    fundObj.paymentMethod = formData.paymentMethod;


                    fundObj.save()
                        .then((savedFund) => {
                            res.json({
                                success: true,
                                status: 200,
                                message: "Fund added successfully!",
                                data: savedFund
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
                        message: "Fund with this Auto ID already exists",
                        data: fundData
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

// Get All Funds
all = (req, res) => {
    let formData = req.body;
    let limit = formData?.limit;
    let currentPage = formData?.currentPage;

    delete formData?.limit;
    delete formData?.currentPage;

    fundModel.find(formData)
        .limit(limit)
        .skip((currentPage - 1) * limit)
        .then(async (funds) => {
            if (funds.length > 0) {
                let total = await fundModel.countDocuments().exec();
                res.json({
                    status: 200,
                    success: true,
                    message: "Funds loaded successfully",
                    total: total,
                    data: funds
                });
            } else {
                res.json({
                    status: 404,
                    success: false,
                    message: "No funds found",
                    data: funds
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

// Get Single Fund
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
        fundModel.findOne({ _id: formData._id })
            .then((fundData) => {
                if (!fundData) {
                    res.json({
                        status: 404,
                        success: false,
                        message: "No fund found!"
                    });
                } else {
                    res.json({
                        status: 200,
                        success: true,
                        message: "Fund exists",
                        data: fundData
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

// Update Fund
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
        fundModel.findOne({ _id: formData._id })
            .then((fundData) => {
                if (!fundData) {
                    res.json({
                        status: 404,
                        success: false,
                        message: "No fund found!"
                    });
                } else {
                    if (formData.amount) {
                        fundData.amount = formData.amount;
                    }
                    if (formData.paymentMethod) {
                        fundData.paymentMethod = formData.paymentMethod;
                    }
                    if (formData.status !== undefined) {
                        fundData.status = formData.status;
                    }

                    fundData.save()
                        .then((updatedFund) => {
                            res.json({
                                status: 200,
                                success: true,
                                message: "Fund updated successfully!",
                                data: updatedFund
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

// Change Fund Status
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
        fundModel.findOne({ _id: formData._id })
            .then((fundData) => {
                if (!fundData) {
                    res.json({
                        status: 404,
                        success: false,
                        message: "No fund found!"
                    });
                } else {
                    fundData.status = formData.status;

                    fundData.save()
                        .then((updatedFund) => {
                            res.json({
                                status: 200,
                                success: true,
                                message: "Fund status updated successfully!",
                                data: updatedFund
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
