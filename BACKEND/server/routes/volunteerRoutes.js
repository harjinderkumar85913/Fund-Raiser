const express = require("express")
const router =  express.Router();
const volunteerController = require("../api/auth/volunteer/volunteerController")
const adminCheck = require("../middlewares/adminTokenChecker")
const volunteerCheck = require("../middlewares/volunteerTokenCheck")
const volunteerRequest = require("../api/volunteerRequest/volunteerRequestController")
const organizerCheck  = require("../middlewares/organizerTokenCheck")

// const checkRole = require("../middlewares/checkRole")
// router.use(checkRole([4]));


router.put("/update", volunteerCheck, volunteerController.update)
router.post("/changeStatus",adminCheck, volunteerController.changeStatus)

// vol request controller
router.post("/request/add",volunteerCheck, volunteerRequest.add)


router.put("/request/update",organizerCheck, volunteerRequest.update)
router.put("/request/status",adminCheck, volunteerRequest.changeStatus)


module.exports = router