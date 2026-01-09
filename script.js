let express= require("express");
let app = express();

let path=require("path");
let port= 20022;

app.set("view engine","view");

app.set("views",path.join(__dirname,"views"));

app.listen(port,()=>{
    console.log(`connected to the port ${port}`);
    
})

app.get("/",(req,res)=>{
    res.render("home.ejs")
})

app.get("/contact",(req,res)=>{
    res.render("contact.ejs");
})

app.get("/education",(req,res)=>{
    res.render("education.ejs")
})

app.get("/intro",(req,res)=>{
    res.render("intro.ejs")
})

app.get("/skills",(req,res)=>{
    res.render("skills.ejs")
})