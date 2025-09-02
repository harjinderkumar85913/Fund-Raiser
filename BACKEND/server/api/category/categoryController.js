const { uploadImg } = require("../../utilities/helper");
const categoryModel = require("./categoryModel");
const CategoryModel = require("./categoryModel");

add = (req, res) => {
  let formData = req.body;
  let validation = "";

  if (!formData.categoryName) {
    validation += "Category name is required";
  }
if(!req.file){
  validation += "image is required"
}

  if (!!validation.trim()) {
    return res.json({
      status: 422,
      success: false,
      message: validation,
    });
  } else {
    CategoryModel.findOne({ categoryName: formData.categoryName })
    .then(async (categoryData) => {
      if(!categoryData){

        let categoryObj = new CategoryModel();
        let total = await CategoryModel.countDocuments().exec();
        categoryObj.categoryName = formData.categoryName;
        categoryObj.description = formData.description;

        try{
    
          console.log("REQ.FILE -->", req.file);

          let url = await uploadImg(req.file.buffer);
          console.log(req.file.buffer)
          categoryObj.image = url
        }
        catch(err){
          console.log("UPLOAD ERROR -->", err);
          return res.json({
            status:500,
            success:false,
            message:"error while uploading image!!"
        })

        }
  
        categoryObj.autoId = total + 1;
        categoryObj.save()
          .then((categoryData) => {
            res.json({
              status: 200,
              success: true,
              message: "Category created successfully",
              data: categoryData,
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

      }else{
        res.json({
          status:200,
          success:false,
          message:"category already exists",
          data:categoryData
      })

      }
     
    })
    .catch((err)=>{
      res.json({
        status:500,
        success:false,
        message:"internal server error1",
        error: err
      })
    })
  }
}

getall = async (req, res) => {
    const totalCount = await categoryModel.countDocuments().exec()
    categoryModel.find()
        .then((categoryModelData) => {
            res.json({
                status: 200,
                success: true,
                message: "Data loaded successfully",
                data: categoryModelData,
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


single = (req, res) => {
  let formData = req.body;
  let validation = "";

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

  CategoryModel.findOne({ _id: formData._id })
    .then((categoryData) => {
      if (!categoryData) {
        return res.json({
          status: 404,
          success: false,
          message: "Category not found",
        });
      }

      res.json({
        status: 200,
        success: true,
        message: "Category found",
        data: categoryData,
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
      message: validation,
    });
  }

  CategoryModel.findOne({ _id: formData._id })
    .then(async (categoryData) => {
      if (!categoryData) {
        return res.json({
          status: 404,
          success: false,
          message: "Category not found",
        });
      }

      if (formData.categoryName) {
        categoryData.categoryName = formData.categoryName;
      }
      if (formData.description) {
        categoryData.description = formData.description;
      }
      if (req.file) {
        try {
          let url = await uploadImg(req.file.buffer);
          categoryData.image = url;
        } catch (err) {
          return res.json({
            status: 500,
            success: false,
            message: "Error while uploading image!",
          });
        }
      }

      categoryData
        .save()
        .then((updatedCategory) => {
          res.json({
            status: 200,
            success: true,
            message: "Category updated successfully",
            data: updatedCategory,
          });
        })
        .catch((err) => {
          res.json({
            status: 500,
            success: false,
            message: "Internal server error",
            error: err,
          });
        });
    })
    .catch((err) => {
      res.json({
        status: 500,
        success: false,
        message: "Internal server error",
        error: err,
      });
    });
};

getsingle = (req, res) => {
    const validationError = []
    if (!req.body._id) {
        validationError.push("id is required")
    }
    if (validationError.length > 0) {
        res.json({
            status: 422,
            success: false,
            message: "validation error occurs",
            error: validationError
        })
    }
    else {
        categoryModel.findOne({ _id: req.body._id })
            .then((categoryModelData) => {
                if (!categoryModelData) {
                    res.json({
                        status: 404,
                        success: false,
                        message: "Data not found"
                    })
                }
                else {
                    res.json({
                        status: 200,
                        success: true,
                        message: "Data loaded successfully",
                        data: categoryModelData
                    })
                }
            })
            .catch((err) => {
                res.json({
                    status: 500,
                    success: false,
                    message: "Internal serverv error",
                    errors: err.message
                })
            })
    }

}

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
      categoryModel.findOne({_id:req.body._id})
        .then((catData) =>{
            if(!catData)
            {
                res.json({
                    status:404,
                    success:false, 
                    message:"Data not found"
                })
            }
            else{
                if(req.body.status){
                  catData.status = req.body.status
                }
              catData.save()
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

module.exports = { add, getall, single,getsingle, update, updateStatus };
