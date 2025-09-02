
const router = require('express').Router();
const userController = require("../api/auth/userAuth/userController")
const customerController = require("../api/auth/customer/customerController")
const organizerController = require("../api/auth/organizerAuth/organizerController")
const volunteerController = require("../api/auth/volunteer/volunteerController")
const volunteerRequest = require("../api/volunteerRequest/volunteerRequestController")
const categoryController = require("../api/category/categoryController")
const driveController = require("../api/drives/drivesController")
const campaignController = require("../api/campaigns/campaignController")
const announcementController = require("../api/annoucements/announceController")
const donationController = require("../api/Donation/donationController")

const multer = require("multer");
const organizerStorage = multer.memoryStorage()
const organizerUpload = multer({storage:organizerStorage})
const volunteerStorage = multer.memoryStorage()
const volunteerUpload = multer({storage:volunteerStorage})

router.post("/user/login" , userController.login)
router.post("/user/register" , customerController.register)
router.get("/user/all" , userController.getAllUsers)
router.post("/user/single" , userController.single)
router.post("/customer/getsingle",customerController.getSingle)
router.post("/customer/update",customerController.update)
router.post("/user/update",userController.update)
router.post("/user/changePassword",userController.changePassword)
router.post("/organizer/getsingle",organizerController.getSingle)
router.post("/organizer/update",organizerUpload.single("image"),organizerController.update)
router.post("/organizer/registergetsingle",organizerUpload.fields([
    {name:"image", maxCount:1},
    {name:"aadhaarFrontImage", maxCount:1},
    {name:"aadhaarBackImage", maxCount:1}
]), organizerController.register)
const organizerCheck = require("../middlewares/organizerTokenCheck")
const adminCheck = require("../middlewares/adminTokenChecker")

//category

//compaign pay
router.post("/campaigns/pay", campaignController.pay)

//donation
router.post("/donation/getall",donationController.getall)


router.post("/organizer/all", organizerController.getAllOrg)
router.post("/customer/all", customerController.getall)
router.post("/customer/updateStatus", customerController.updateStatus)
router.post("/user/updateStatus", userController.updateStatus)

//request
router.post("/request/add", volunteerRequest.add)
router.post("/request/all", volunteerRequest.all)
router.post("/request/updateStatus", volunteerRequest.updateStatus)
// user
router.post("/organizer/updatestatus", organizerController.updateStatus)
//anouncements
router.post("/announcement/add", announcementController.add)
router.post("/announcement/all", announcementController.all)
router.post("/announcement/single", announcementController.single)
router.post("/announcement/update",announcementController.update)
router.post("/announcement/status",announcementController.changeStatus)


router.use(require("../middlewares/userTokenChecker"))
router.post("/changePassword", userController.changePassword)


// organizer



router.post("/single", organizerController.single)

// volunteer
router.post("/all", volunteerController.allVol)
router.post("/single", volunteerController.single)

// volunteer request


router.post("/request/single", volunteerRequest.single)

// category

router.post("/category/single", categoryController.single);


//drives

router.get("/drives/all",driveController.all)
router.post("/drives/single",driveController.single)

// campaigns
router.get("/campaigns/all",  campaignController.all);
router.post("/campaigns/single", campaignController.single); 







router.post("/volunteer/register" , volunteerUpload.fields([
    {name:"image", maxCount:1},
    {name:"aadhaarFrontImage", maxCount:1},
    {name:"aadhaarBackImage", maxCount:1}
     
])  ,volunteerController.register)



// Announcements




router.put("/announcement/status" , adminCheck,announcementController.changeStatus)




module.exports = router










