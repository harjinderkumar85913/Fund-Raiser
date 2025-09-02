const jwt = require("jsonwebtoken")
const SECRET="fundRaise@123"
module.exports = (req,res,next)=>{
    let token = req.headers.authorization
    if(!token){
        res.json({
            status:403,
            success:false,
            message:"no token found"
        })
    }else{
        jwt.verify(token,SECRET,(err,decoded)=>{
            if(!!err){
                res.json({
                     status:403,
                     success:false,
                     message:"token not valid"
                })
            }else{
                if(decoded.userType==4){
                    req.decoded = decoded
                    next();
                }else{
                    res.json({
                        status:403,
                        success:false,
                        message:"unauthorized access"
                    })
                }
            }
        })
    }
}