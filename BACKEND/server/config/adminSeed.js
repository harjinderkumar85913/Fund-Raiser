const UserModel = require("../api/auth/userAuth/userModel")

const bcryptjs = require("bcryptjs")
UserModel.findOne({email:"admin@gmail.com"})
.then((userData)=>{
    if(!userData){
        let userObj = new UserModel()
        userObj.autoId =1
        userObj.name = "Admin"
        userObj.email = "admin@gmail.com"
        userObj.password = bcryptjs.hashSync("12345",10) 
        userObj.userType = 1
        userObj.save()
        .then((userData)=>{
            console.log("admin seeded successfully");
            
        })  
        .catch((err)=>{
            console.log("error while seeding admin" , err)
        })
     }else{
        console.log("admin already exist")
     }
})
.catch((err)=>{
    console.log("error while seeding admin"  ,err);
    
})