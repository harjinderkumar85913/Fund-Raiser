const userModel = require("./userModel")
const bcryptjs = require("bcryptjs")
const jwt = require("jsonwebtoken")
const SECRET="fundRaise@123"

login = (req,res)=>{
    let validation = ""

    let formData = req.body;
    if(!formData.email){
        validation += "email required"

    }
    if(!formData.password){
        validation += "password required"
    }

    if(!!validation.trim()){
       res.status(422).json({
        success:false,
        message:validation
       })
    }
    else{
        userModel.findOne({email:formData.email})
        .then((userData)=>{
            if(!userData){
                res.json({
                    status:404,
                    success:false,
                    message : "user doesn't exist"
                })
            }else{
                let result = bcryptjs.compareSync(formData.password,userData.password)
                if(result){
                    let payload = {
                        userId : userData._id,
                        email:userData.email,
                        password:userData.password,
                        userType : userData.userType
                    }
                    let token = jwt.sign(payload,SECRET, {expiresIn:"24h"})
                    console.log(token)
                    res.json({
                        status:200,
                        success:true,
                        message:"Login successfully",
                        token,
                        data:userData
                    })

                }
                else{
                    res.json({
                        status:200,
                        success:false,
                        message:"invalid credentials"
                    })
                }
            }
        })

        .catch(()=>{
            res.json({
                status:500,
                success:false,
                message:"internal server error"
            })

        })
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
      userModel.findOne({ _id: formData._id })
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

const changePassword = (req, res) => {
    let validation = ''
    if (!req.body._id) {
        validation += '_id is required'
    }
    if (!req.body.currentPassword) {
        validation += 'currentPassword is required'
    }
    if (!req.body.newPassword) {
        validation += 'newPassword is required'
    }
    if (!req.body.confirmPassword) {
        validation += 'confirmPassword is required'
    }

    if (!!validation) {
        res.send({
            success: false,
            status: 400,
            message: 'Validation error' + validation
        })
    }
    else {
        userModel.findOne({ _id: req.body._id })
            .then((userData) => {
                if (userData == null) {
                    res.send({
                        success: false,
                        status: 404,
                        message: "Account does not exist"
                    })

                }
                else {
                    if (bcryptjs.compareSync(req.body.currentPassword, userData.password)) {

                        if (req.body.newPassword == req.body.confirmPassword) {
                            userData.password = bcryptjs.hashSync(req.body.newPassword, 10)
                            userData.save().then((userData) => {
                                res.send({
                                    success: true,
                                    status: 200,
                                    message: "Password Changed",
                                    data: userData

                                })

                            }).catch((err) => {
                                res.send({
                                    success: false,
                                    status: 403,
                                    message: err.message
                                })

                            })
                        }
                        else {
                            res.json({
                                status: 422,
                                success: false,
                                message: "New password and confirm password not matched"
                            })
                        }
                    }
                    else {
                        res.send({
                            success: false,
                            status: 403,
                            message: 'Current Password does not match'
                        })

                    }

                }

            }).catch((err) => {
                res.send({
                    success: false,
                    status: 403,
                    message: err.message
                })


            })
    }
}


getAllUsers = (req, res) => {
    let formData = req.body;
    let limit = formData?.limit;
    let currentPage = formData?.currentPage;
    delete formData?.limit;
    delete formData?.currentPage;

    userModel.find(formData)
        .limit(limit)
        .skip((currentPage - 1) * limit)
        .then(async (users) => {
            if (users.length > 0) {
                let total = await userModel.countDocuments().exec();
                res.json({
                    status: 200,
                    success: true,
                    message: "Users fetched successfully",
                    total: total,
                    data: users,
                });
            } else {
                res.json({
                    status: 404,
                    success: false,
                    message: "No users found!",
                    data: users,
                });
            }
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
      userModel.findOne({_id:req.body._id})
        .then((userModelData) =>{
            if(!userModelData)
            {
                res.json({
                    status:404,
                    success:false, 
                    message:"Data not found"
                })
            }
            else{
                if(req.body.status){
                  userModelData.status = req.body.status
                }
              userModelData.save()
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

const update = (req,res)=>{
    var errMsgs = []
    if(!req.body._id){
        errMsgs.push("_id is required!!")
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
      userModel.findOne({_id:req.body._id})
        .then((userData)=>{
                
                if(userData == null){
                    res.send({
                        status:404,
                        success:false,
                        message:"Data not found!!"
                    })
                }
                else{
                    //update data 
                    
                   
                    if(req.body.name){
                        userData.name = req.body.name
                    }
                   
                    
                    userData.save()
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

module.exports = {login , getAllUsers, single, changePassword,updateStatus,update}