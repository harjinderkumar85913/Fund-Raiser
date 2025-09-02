const express = require("express")
const router =  express.Router();
const organizerController = require("../api/auth/organizerAuth/organizerController")
const adminCheck = require("../middlewares/adminTokenChecker")
const categoryController = require("../api/category/categoryController")
const organizerCheck = require("../middlewares/organizerTokenCheck");
const driveController = require("../api/drives/drivesController");
const campaignController = require("../api/campaigns/campaignController")

const multer = require("multer")



// const checkRole = require("../middlewares/checkRole")
// router.use(checkRole([3]));


router.put("/update" , organizerCheck, organizerController.update)
router.post("/changeStatus",adminCheck, organizerController.changeStatus)



// drives
const driveStorage = multer.memoryStorage()
const driveUpload = multer({storage:driveStorage})
router.post("/drives/add", organizerCheck,driveUpload.single("image"), driveController.add)

router.post("/drives/update", organizerCheck, driveUpload.single("image") ,driveController.update)
router.post("/drives/status",driveController.updateStatus)
router.post("/drives/getsingle", organizerCheck,driveController.single)
router.post("/drives/approvalStatus",driveController.approvalStatus)

// campaigns

const campaignStorage = multer.memoryStorage();
const campaignUpload = multer({ storage: campaignStorage });

router.post("/campaigns/add", organizerCheck, campaignUpload.single("image"), campaignController.add);
router.post("/campaigns/getall", campaignController.all);
router.post("/campaigns/getsingle", organizerCheck,campaignController.single);
router.post("/drives/all",driveController.all)
router.post("/campaigns/update", organizerCheck, campaignUpload.single("image"), campaignController.update);
router.post("/campaigns/status", campaignController.changeStatus);
router.post("/campaigns/approvalstatus", campaignController.approvalStatus);


module.exports = router