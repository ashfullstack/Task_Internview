const jwt = require("jsonwebtoken");

const ACCESS_SECRET = "access_secret_key";
const REFRESH_SECRET = "refresh_secret_key";

const generateAccessToken = (user)=>{
    return jwt.sign(
        {id:user.id, email:user.email},
        ACCESS_SECRET,
        {expiresIn:"1m"}
    )
}

const generateRefreshToken = (user)=>{
    return jwt.sign(
        {id:user.id},
        REFRESH_SECRET,
        {expiresIn:"7d"}
    )
}

module.exports = {generateAccessToken, generateRefreshToken , ACCESS_SECRET, REFRESH_SECRET};