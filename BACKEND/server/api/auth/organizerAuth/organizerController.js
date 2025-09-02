const { error } = require("server/router")
const { uploadImg } = require("../../../utilities/helper")
const userModel = require("../userAuth/userModel")
const UserModel = require("../userAuth/userModel")
const organizerModel = require("./organizerModel")

const OrganizerModel = require("./organizerModel")
const bcrypt = require("bcryptjs")

register = (req,res)=>{
     //userModel, organizerModel
    //name, email, password, phone, address
    let validation  = ""
    let formData =  req.body
    if(!formData.name){
        validation += "Name is required"
    }
    if(!formData.email){
        validation+=" email is required"
    }
    if(!formData.password){
        validation+=" password is required"
    }
    if(!formData.phone){
        validation+=" phone is required"
    }
    if(!formData.address){
        validation+=" address is required"
}

if (!req.files?.aadhaarFrontImage?.length) {
    validation += "Aadhaar front image is required. ";
}
if (!req.files?.aadhaarBackImage?.length) {
    validation += "Aadhaar back image is required. ";
}
if (!req.files?.image?.length) {
    validation += "Profile image is required. ";
}



if(!!validation.trim()){
    res.json({
        status:422,
        success:false,
        message:validation
    })
}else{
    UserModel.findOne({ email:formData.email})
    .then(async(userData)=>{
        if(!userData){
            let userObj = new UserModel()
            let userTotal = await UserModel.countDocuments().exec();
            userObj.autoId = userTotal+1
            userObj.name = formData.name
            userObj.email = formData.email
            userObj.password = bcrypt.hashSync(formData.password,5)
            userObj.userType = 3
            userObj.status == "Inactive"
            userObj.save()
            .then(async (userData)=>{
                let organizerTotal = await OrganizerModel.countDocuments().exec()
                let organizerObj = new OrganizerModel()
                organizerObj.autoId = organizerTotal+1
                organizerObj.phone = formData.phone
                organizerObj.address=formData.address
                organizerObj.userId = userData._id
                try{
                    const url = await uploadImg(req.files.image[0].buffer)
                    const aadhaarFrontUrl = await uploadImg(req.files.aadhaarFrontImage[0].buffer)
                    const aadhaarBackUrl = await uploadImg(req.files.aadhaarBackImage[0].buffer)
                    organizerObj.image = url 
                    organizerObj.aadhaarFrontImage = aadhaarFrontUrl;
                    organizerObj.aadhaarBackImage = aadhaarBackUrl;
                }
                catch(err){
                    console.log("UPLOAD ERROR -->", err);
                    res.json({
                          status:500,
                          success:false,
                          message:"error while uploading image!!"
                      })

                    
                }
               
               
                organizerObj.save()
                .then((organizerData)=>{
                    res.json({
                        status:201,
                        success:true,
                        message:"organizer registered successfully",
                        organizerData,
                        userData

                    })
                })
                .catch((err)=>{

                    res.json({
                        status:500,
                        success:false,
                        message:"Internal server error1"
                    })

                })

            })
            .catch((err)=>{
                res.json({
                    status:500,
                    success:false,
                    message:"Internal server error2"
                })

            })


        }else{
            res.json({
                status:200,
                success:false,
                message:"user already exist",
                data:userData
            })
        }

    })
    .catch((err)=>{
        res.json({
            status:500,
            succcess:false,
            message: "Internal server error3"
        })
    })
}

}

single = (req, res) => {
    let validation = "";
    let formData = req.body;
  
    if (!formData._id) {
      validation += "_id is required";
    }
  
    if (!!validation.trim()) {
      return res.json({
        status: 422,
        success: false,
        message: validation,
      });
    }
  
    OrganizerModel.findOne({ _id: formData._id })
    .populate("userId", 'name email')
      .then((organizerData) => {
        if (!organizerData) {
          return res.json({
            status: 404,
            success: false,
            message: "No organizer found!",
          });
        }
  
        res.json({
          status: 200,
          success: true,
          message: "Organizer exists",
          data: organizerData,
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

const update = (req, res) => {
    let formData = req.body;
    let validation = "";

    if (!req.body.userId) {
        validation += "user id is required";
    }

    if (!!validation.trim()) {
        return res.json({
            status: 422,
            success: false,
            message: validation
        });
    }

    organizerModel.findOne({ userId: formData.userId})
        .then(async (organizerData) => {
            if (!organizerData) {
                return res.json({
                    status: 404,
                    success: false,
                    message: "No organize found"
                });
            }

            // Optional field updates
            if (!!formData.phone) {
                organizerData.phone = formData.phone;
            }
            if (!!formData.address) {
                organizerData.address = formData.address;
            }
            
            if (req.file) {
                    try {
                      let url = await uploadImg(req.file.buffer);
                     organizerData.image = url;
                    } catch (err) {
                      return res.json({
                        status: 500,
                        success: false,
                        message: "Error while uploading image!",
                      });
                    }
                  }

            // Optional image update
          

            organizerData.save()
                .then((updatedOrganizer) => {
                    res.json({
                        status: 200,
                        success: true,
                        message: "Profile updated successfully",
                        data: updatedOrganizer
                    });
                })
                .catch((err) => {
                    res.json({
                        status: 500,
                        success: false,
                        message: "Error saving updated campaign",
                        error: err
                    });
                });
        })
        .catch((err) => {
            res.json({
                status: 500,
                success: false,
                message: "Error fetching campaign",
                error: err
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
     organizerModel.findOne({userId:req.body.userId})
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
 

  changeStatus = (req,res)=>{
    let formData = req.body;
    let validation = ""

    if(!formData._id){
        validation += " _id is required"
    }
    
    
    if (!!validation.trim()) {
        return res.json({
            status: 422,
            success: false,
            message: validation
        });
    }
    OrganizerModel.findOne({_id:formData._id})
    .then((organizerData)=>{
        if(!organizerData){
            res.json({
                status:404,
                success: false,
                message:"no organizer found"
            })
        }
        organizerData.status = formData.status
        organizerData.save()
        .then((updatedOrganizer)=>{
            res.json({
                status:200,
                success:true,
                message:"organizer status updated",
                data:updatedOrganizer
            })
        })
        .catch((err)=>{
            res.json({
                status:500,
                success:false,
                message:"error while saving status",
                error:err
            })
        })
    })
    .catch((err)=>{
        res.json({
            status: 500,
            success: false,
            message: "Error while finding organizer",
            error: err
        });
    })

  }

  getAllOrg = (req, res) => {
    let formData = req.body;
    let limit = formData?.limit;
    let currentPage = formData?.currentPage;
    
    delete formData?.limit;
    delete formData?.currentPage;

    OrganizerModel.find(formData)
    .limit(limit)
    .skip((currentPage - 1) * limit)
    .populate("userId")
    .then(async (orgUser) => {
        if (orgUser.length > 0) {
            let total = await OrganizerModel.countDocuments(formData).exec();
            res.json({
                status: 200,
                success: true,
                message: 'Organizers fetched successfully',
                total: total,
                data: orgUser
            });
        } else {
            res.json({
                status: 404,
                success: false,
                message: "No organizers found",
                data: orgUser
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
      organizerModel.findOne({_id:req.body._id})
        .then((organizerModelData) =>{
            if(!organizerModelData)
            {
                res.json({
                    status:404,
                    success:false, 
                    message:"Data not found"
                })
            }
            else{
                if(req.body.status){
                  organizerModelData.status = req.body.status
                }
              organizerModelData.save()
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

module.exports = {register , getAllOrg , single, update , changeStatus,updateStatus,getSingle}
