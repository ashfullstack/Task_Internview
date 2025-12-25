const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const {generateAccessToken, generateRefreshToken, REFRESH_SECRET }= require("../util/jwt");
const conn = require("../connection");



exports.register = async (req,res)=>{
    const {name, email, password} = req.body;

    const hash = await bcrypt.hash(password,10);
    const sql = `insert into users (name,email, password) values (?,?,?) `;

    conn.query(sql,[name,email,hash] ,(err)=>{
        if(err){
            return res.json({
                sucess: false, message : "User already exists"
            })
        }
        res.json({
            sucess:true, message:"User Registered"
        })
    } )
};



exports.login = (req,res) =>{
    const {email, password} = req.body;

    conn.query(`select * from users where email = ?`, [email], async (err, result)=>{
        if (result.length === 0 ) {
            return res.json({success:false, message:"user not found"});
        }

        const user = result[0];
        const isMatch = await bcrypt.compare(password,user.password);

        if(!isMatch){
            return res.json({success :false, message:"Invalid Password"});
        }

        const accessToken = generateAccessToken(user);
        const refreshToken = generateRefreshToken(user);

        conn.query(
            `update users SET refresh_token = ? where id = ?`,
            [refreshToken, user.id]
        )

        res.json({
            success:true,
            accessToken,
            refreshToken
        })
    })
}


    exports.refreshToken = (req,res)=>{
    const {refreshToken} = req.body
    if(!refreshToken){
        return res.status(401).json({message:"missing token"});
    }


    conn.query(
        `select * from users where refresh_token=?`,
        [refreshToken],
        (err, result)=>{
            if(result.length===0){
                return res.status(403).json({message:"invalid refresh token"})
            }
       
    

    jwt.verify(refreshToken, REFRESH_SECRET,(err,decoded) =>{
        if(err){
            return res.status(403).json({message:"Token Expired"});
        }

        const newAccessToken = generateAccessToken(result[0]);
        res.json({accessToken:newAccessToken})
    })

     }

    )
}

