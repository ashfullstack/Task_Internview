// const express = require("express");
// const bodyParser = require("body-parser");
// const cookie = require("cookie-parser");


// const authRoutes = require("./routes/auth");


// const app = express();
// const port = 1000;
// app.use(express.json());
// app.use(express.static("public"));
// app.use(cookie());
// app.use(bodyParser.urlencoded({extended:true}));



// app.use(authRoutes);




// app.listen(port,()=>{
//     console.log(`port no is ${port}`);
// })


const express = require("express");
const auth = require("./routes/auth")
const app = express();

app.use(express.json());

app.use("/",auth);

app.listen(1000, ()=>{
    console.log("server is running on 1000")
})