import express from "express";
import router from "./routers/index.js";
import dotenv from "./configs/dotenv.js";
import db from "./configs/db.js";
import cookieParser from "cookie-parser";
import session from "express-session";
import flash from "connect-flash";
import flashMsg from "./middlewares/flashMsg.js";


const app = express();
const port = dotenv.PORT || 8081;

app.set("view engine", "ejs");
app.use(express.static("public"));

app.use(express.urlencoded({extended:true}));

app.use(cookieParser());

app.use(session({
    secret: "secret_key",
    resave:false,
    saveUninitialized:false,
}))

app.use(flash());
app.use(flashMsg);

app.use("/uploads",express.static("uploads"))

app.use("/",router)

app.listen(port,(err)=>{
    if(!err) {
        console.log(`Server start on http://localhost:${port}`);
    } 
    
})
