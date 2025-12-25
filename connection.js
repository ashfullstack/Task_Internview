
const mysql = require("mysql");

const conn = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"interview"
})

conn.connect((err)=>{
    if(err) throw err,
    console.log("MY SQL Connected");
})



module.exports = conn;