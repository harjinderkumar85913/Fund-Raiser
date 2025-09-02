const donation = require("./donationModel")

add = (req, res) => {
    let validationError = []

    if (!req.body.organizerId) {
        validationError.push("organizer Id is required")
    }
    if (!req.body.campaignId) {
        validationError.push("campaign Id is required")
    }
    if (!req.body.userId) {
        validationError.push("user Id is required")
    }
    if (!req.body.amount) {
        validationError.push("amount is required")
    }
   
  
    if (validationError.length > 0) {
        res.json({
            status: 422,
            success: false,
            message: "validation error occurrs",
            error: validationError
        })
    }
    else {
        let donObj = new donation();
                   donObj.organizerId = req.body.organizerId
                   donObj.campaignId = req.body.campaignId
                   donObj.userId = req.body.userId
                    donObj.amount = req.body.amount
                   donObj.save()
                        .then(
                            (resSave) => {
                                res.json({
                                    status: 200,
                                    success: true,
                                    message: "data added successfully",
                                    data: resSave
                                })
                            }
                        )
                        .catch(
                            (err) => {
                                res.json({
                                    status: 500,
                                    success: false,
                                    message: "Internal server error",
                                    errors: err.message
                                })
                            }
                        )
    }
}


getall = async (req, res) => {
    const totalCount = await donation.countDocuments(req.body).exec()
    donation.find(req.body).populate("userId").populate("organizerId").populate("campaignId")
        .then((donationData) => {
            res.json({
                status: 200,
                success: false,
                message: "Data loaded successfully",
                data: donationData,
                count: totalCount
            })
        })
        .catch((err) => {
            res.json({
                status: 500,
                success: false,
                message: "Internal server error",
                errors: err.message
            })
        })
}


module.exports = {
    add,
    getall
}