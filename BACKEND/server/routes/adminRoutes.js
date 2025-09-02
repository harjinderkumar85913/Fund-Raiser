const express = require("express")
const router = express.Router();
const multer = require('multer')
const categoryController = require("../api/category/categoryController")
const userController = require("../api/auth/userAuth/userController")
router.post("/category/all", categoryController.getall); 
const adminCheck = require("../middlewares/adminTokenChecker");
const { changePassword } = require("../api/auth/userAuth/userController");


router.post("/changePassword",adminCheck, userController.changePassword)

// category
const categoryStorage = multer.memoryStorage()
const categoryUpload = multer({storage:categoryStorage})

router.post("/category/add", adminCheck,categoryUpload.single("image") ,categoryController.add); 
 
router.post("/category/update", adminCheck,categoryUpload.single("image"), categoryController.update); 
router.post("/category/status", adminCheck, categoryController.updateStatus);
router.post("/category/getsingle", adminCheck, categoryController.getsingle);



module.exports = router