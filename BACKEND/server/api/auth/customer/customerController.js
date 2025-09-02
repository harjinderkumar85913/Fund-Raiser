const customerModel = require("./customerModel");
const userModel = require("../userAuth/userModel")
const bcrypt = require("bcryptjs");

register = (req, res) => {
    let validation = "";
    let formData = req.body;

    // Validate input fields
    if (!formData.name) {
        validation += "Name is required. ";
    }
    if (!formData.email) {
        validation += "Email is required. ";
    }
    if (!formData.password) {
        validation += "Password is required. ";
    }
    if (!formData.phone) {
        validation += "Phone number is required. ";
    }
    // if (!formData.address) {
    //     validation += "Address is required. ";
    // }

    // If there are validation errors
    if (validation.trim() !== "") {
        return res.json({
            status: 422,
            success: false,
            message: validation.trim()
        });
    }

    // Check if user already exists
    userModel.findOne({ email: req.body.email })
        .then(async (userData) => {
            if (!userData) {
                let userObj = new userModel();
                let userTotal = await customerModel.countDocuments().exec();
                userObj.autoId = userTotal + 1;
                userObj.name = formData.name;
                userObj.email = formData.email;
                userObj.password = bcrypt.hashSync(formData.password, 5);
                userObj.userType = 2; // 2 for customer

                userObj.save()
                    .then(async (savedUser) => {
                        let customerObj = new customerModel();
                        let customerTotal = await customerModel.countDocuments().exec();
                        customerObj.autoId = customerTotal + 1;
                        customerObj.phone = formData.phone;
                        customerObj.address = formData.address;
                        customerObj.userId = savedUser._id;

                        customerObj.save()
                            .then((customerData) => {
                                res.json({
                                    status: 201,
                                    success: true,
                                    message: "User registered successfully",
                                    userData: savedUser,
                                    customerData
                                });
                            })
                            .catch((err) => {
                                console.error("Error saving customer:", err);
                                res.status(500).json({
                                    success: false,
                                    message: "Internal server error while saving customer data"
                                });
                            });
                    })
                    .catch((err) => {
                        console.error("Error saving user:", err);
                        res.status(500).json({
                            success: false,
                            message: "Internal server error while saving user data"
                        });
                    });
            } else {
                res.json({
                    status: 200,
                    success: false,
                    message: "User already exists",
                    data: userData
                });
            }
        })
        .catch((err) => {
            console.error("Error during registration:", err);
            res.status(500).json({
                success: false,
                message: "Internal server error while checking user existence"
            });
        });
};

getall = (req, res) => {
    let formData = req.body;
    let limit = formData?.limit;
    let currentPage = formData?.currentPage;
    
    delete formData?.limit;
    delete formData?.currentPage;

    customerModel.find(formData)
    .limit(limit)
    .skip((currentPage - 1) * limit)
    .populate("userId")
    .then(async (custUser) => {
        if (custUser.length > 0) {
            let total = await customerModel.countDocuments(formData).exec();
            res.json({
                status: 200,
                success: true,
                message: 'Custometer fetched successfully',
                total: total,
                data: custUser
            });
        } else {
            res.json({
                status: 404,
                success: false,
                message: "No Customer",
                data: custUser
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
      customerModel.findOne({_id:req.body._id})
        .then((customerModelData) =>{
            if(!customerModelData)
            {
                res.json({
                    status:404,
                    success:false, 
                    message:"Data not found"
                })
            }
            else{
                if(req.body.status){
                  customerModelData.status = req.body.status
                }
              customerModelData.save()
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

single = (req,res) => {
    let validation = ""
    let formData = req.body;
    if(!formData._id){
        validation += "id is required"
    }
    if (!!validation.trim()) {
        return res.json({
          status: 422,
          success: false,
          message: validation,
        });
      }
      customerModel.findOne({ userId: formData.userId })
    .then((userData) => {
      if (!userData) {
        return res.json({
          status: 404,
          success: false,
          message: "No user found!",
        });
      }

      res.json({
        status: 200,
        success: true,
        message: "User exists",
        data: userData,
      });
    })
    .catch((err) => {
      res.json({
        status: 500,
        success: false,
        message: "Internal server error",
        error: err.message,
      });
    });
};


const getSingle = (req,res)=>{
    let find = {}
    if(!!req.body._id==true) {
        find = { _id:req.body._id};
    } 
    if(!!req.body.user_id==true) {
        find= {user_id:req.body.user_id};
    }
    customerModel.findOne({userId:req.body.userId})
     .populate("userId")
     .then((customerdata)=>{
         //console.log(customerdata);
         
         if(customerdata == null){
 
             res.send({
                 status:404,
                 success:false,
                 message:"Data not found!!",
              
             })
         }
         else{
             res.json({
                 status:200,
                 success:true,
                 message:"Single record loaded!!",
                 data:customerdata
             })
         }
 
     })
     .catch((err)=>{
         res.send({
             status:500,
             success:false,
             message:"Internel server error",
             errMsg :err
         })
     })
 
 }

const update = (req,res)=>{
    var errMsgs = []
    if(!req.body.userId){
        errMsgs.push("user Id is required!!")
    }
    if(errMsgs.length>0){
            res.json({
                status:422,
                success:false,
                message:errMsgs
            })
    }
    else{
        //update logic
       customerModel.findOne({userId:req.body.userId})
        .then((customerData)=>{
                
                if(customerData == null){
                    res.send({
                        status:404,
                        success:false,
                        message:"Data not found!!"
                    })
                }
                else{
                    //update data 
                    
                   
                    if(req.body.name){
                        customerData.name = req.body.name
                    }
                    if(req.body.phone){
                        customerData.phone = req.body.phone
                    }
                    if(req.body.address){
                        customerData.address = req.body.address
                    }
                    
                    customerData.save()
                    .then((updateddata)=>{
                        res.send({
                            status:200,
                            success:true,
                            message:"Data updated Successfully!",
                            data:updateddata
                        })
                    })
                    .catch((err)=>{
                        res.send({
                            status:500,
                            success:false,
                            message:"Internal server error",
                            errmsg:err
                        })
                    })
                }
                
        })
        .catch((err)=>{
            res.send({
                status:500,
                success:false,
                message:"Internal server error",
                errmsg:err
            })
        })
    }  
}


module.exports = { register ,getall,updateStatus,single,getSingle,update};
