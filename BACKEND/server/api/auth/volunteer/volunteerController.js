
const { uploadImg } = require("../../../utilities/helper")
const userModel = require("../userAuth/userModel")
const volunteerModel = require("./volunteerModel")
const bcrypt = require("bcryptjs")

register = (req,res)=>{

    let validation = ""
    let formData = req.body;
    if(!formData.name){
        validation += "name required"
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

if(!!validation.trim()){
    res.json({
        status:422,
        success:false,
        message:validation
    })
}
else{
    userModel.findOne({email:formData.email})
    .then(async(userData)=>{
        if(!userData){
            let userObj = new userModel()
            let userTotal = await userModel.countDocuments().exec();
            userObj.autoId = userTotal+1
            userObj.name = formData.name
            userObj.email = formData.email
            userObj.password = bcrypt.hashSync(formData.password,5)
            userObj.userType = 4
            userObj.save()
            .then(async (userData)=>{
                let volunteerObj = new volunteerModel()
                let volunteerTotal = await volunteerModel.countDocuments().exec()
                volunteerObj.autoId = volunteerTotal+1
                volunteerObj.phone = formData.phone
                volunteerObj.address = formData.address
                volunteerObj.userId = userData._id
                try{
                    const url = await uploadImg(req.files.image[0].buffer)
                    const aadhaarFrontUrl = await uploadImg(req.files.aadhaarFrontImage[0].buffer)
                    const aadhaarBackUrl = await uploadImg(req.files.aadhaarBackImage[0].buffer)
                    volunteerObj.image = url
                    volunteerObj.aadhaarFrontImage = aadhaarFrontUrl;
                    volunteerObj.aadhaarBackImage = aadhaarBackUrl;

                }
                catch(err){

                }
                volunteerObj.save()
                .then((volunteerData)=>{
                    res.json({
                        status:201,
                        success:true,
                        message:"customer registered successfully",
                        volunteerData,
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
                    message:"Internal server error1"
                })

            })

        }
        else{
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
            success:false,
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
  
    volunteerModel.findOne({ _id: formData._id })
    .populate("userId", "name email")
      .then((volunteerData) => {
        if (!volunteerData) {
          return res.json({
            status: 404,
            success: false,
            message: "No volunteer found!",
          });
        }
  
        res.json({
          status: 200,
          success: true,
          message: "Volunteer exists",
          data: volunteerData,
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

    userModel.findOne({ _id: req.decoded.userId })
        .then((userData) => {
            if (!userData) {
                return res.json({
                    status: 404,
                    success: false,
                    message: "No user found"
                });
            }

            if (!!formData.name) {
                userData.name = formData.name;
            }

            userData.save()
                .then((updatedUserData) => {
                    volunteerModel.findOne({ userId: req.decoded.userId })
                    .populate("userId", "name email")
                        .then((volunteerData) => {
                            if (!volunteerData) {
                                return res.json({
                                    status: 404,
                                    success: false,
                                    message: "No Volunteer found!"
                                });
                            }

                            if (!!formData.phone) {
                                volunteerData.phone = formData.phone;
                            }
                            if (!!formData.address) {
                                volunteerData.address = formData.address;
                            }

                            volunteerData.save()
                                .then((updatedVolunteer) => {
                                    res.json({
                                        status: 200,
                                        success: true,
                                        message: "Volunteer updated successfully!",
                                        data: updatedVolunteer
                                    });
                                })
                                .catch((err) => {
                                    res.json({
                                        status: 500,
                                        success: false,
                                        message: "Internal server error during volunteer update",
                                        error: err
                                    });
                                });
                        })
                        .catch((err) => {
                            res.json({
                                status: 500,
                                success: false,
                                message: "Error fetching volunteer data",
                                error: err
                            });
                        });
                })
                .catch((err) => {
                    res.json({
                        status: 500,
                        success: false,
                        message: "Error updating user data",
                        error: err
                    });
                });
        })
        .catch((err) => {
            res.json({
                status: 500,
                success: false,
                message: "Error fetching user data",
                error: err
            });
        });
};


 changeStatus = (req, res) =>{
    let formData = req.body;
    let validation = "";

    if (!formData._id) {
        validation += "_id is required. ";
    }
    if(!formData.status){
        validation += "status required"
    }
   

    if (!!validation.trim()) {
        return res.json({
            status: 422,
            success: false,
            message: validation
        });
    }

    volunteerModel.findOne({ _id: formData._id })
        .then((volunteerData) => {
            if (!volunteerData) {
                return res.json({
                    status: 404,
                    success: false,
                    message: "No Volunteer found!"
                });
            }

            volunteerData.status = formData.status;

            volunteerData.save()
                .then((updatedVolunteer) => {
                    res.json({
                        status: 200,
                        success: true,
                        message: "Volunteer status updated!",
                        data: updatedVolunteer
                    });
                })
                .catch((err) => {
                    res.json({
                        status: 500,
                        success: false,
                        message: "Error while saving status",
                        error: err
                    });
                });
        })
        .catch((err) => {
            res.json({
                status: 500,
                success: false,
                message: "Error while finding volunteer",
                error: err
            });
        });
}

allVol = (req, res) => {
    let formData = req.body;
    let limit = formData?.limit;
    let currentPage = formData?.currentPage;
    delete formData?.limit;
    delete formData?.currentPage;

    volunteerModel.find(formData)
        .limit(limit)
        .skip((currentPage - 1) * limit)
        .populate("userId", "name email")
        .then(async (volUser) => {
            if (volUser.length > 0) {
                let total = await volunteerModel.countDocuments().exec();
                res.json({
                    status: 200,
                    success: true,
                    message: 'Volunteers fetched successfully',
                    total: total,
                    data: volUser
                });
            } else {
                res.json({
                    status: 404,
                    success: false,
                    message: 'No volunteers found!',
                    data: volUser
                });
            }
        })
        .catch((err) => {
            res.json({
                status: 500,
                success: false,
                message: 'Internal server error',
                error: err
            });
        });
}


module.exports = {register , allVol,single, update, changeStatus}