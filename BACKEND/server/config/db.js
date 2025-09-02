const mongoose = require("mongoose");
mongoose.connect("mongodb://localhost:27017/fundRaise")
.then(()=>{
    console.log("database connected");
    
})
.catch((err)=>{
    console.log(err);
    

})

