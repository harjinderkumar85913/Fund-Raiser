const cloudinary = require('cloudinary').v2;

cloudinary.config({
    cloud_name:'dwjlelerj',
    api_key:'421843147252575',
    api_secret:'TkZPs8N3tCIxCh_gwuUTk6YazLs'
    
})

const uploadImg = (fileBuffer,publicId)=>{
    return new Promise((resolve,reject)=>{
        const uploadStream = cloudinary.uploader.upload_stream(
            {publicId},
            (error,uploadResult)=>{
                if(error){
                    return reject({error:"upload failed", details:error})
                }
                else{
                    resolve(uploadResult.secure_url);
                }
            }
        )
        uploadStream.end(fileBuffer)
    })
}

module.exports = {uploadImg}