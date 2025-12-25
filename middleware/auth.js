const jwt = require("jsonwebtoken");
const { decode } = require("node:punycode");

module.exports = (req, res,next)=>{
    const token = req.cookies.token;

    if(!token){
        return res.statu(401).json({message:"Token required"});
    }

    try{
        const decoded = jwt.verify(token,"SECREATE456");
        Request.user = decode;
        next();
    }
    catch(err){
        res.status(401).json({message:"Invalid Token"});
        
    }
}