const User =require("../model/user")
const bcrypt = require("bcrypt")

const createacc=async (req,res) => {
    try {
        const {name,email,password}=req.body
        const hashpassword = await bcrypt.hash(password, 10);
        const response=await User.create({name,email,password:hashpassword})
        res.json({
            message:`Account created successfully ${response.name}`,
            userdata:response,
        })
    } catch (e) {
        res.status(401).send(e.message)
    }
}

const loginacc=async (req,res) => {
    try {
        const {email,password}=req.body
        const usercheck =await User.findOne({email})
        if(!usercheck){
            throw new error("Email is not found");

        }

        const passwordcheck=await bcrypt.compare(password,usercheck.password)
        if(!passwordcheck){
            throw new Error("password is invalid");
        }
        res.send("successfuly login")
        
    } catch (e) {
        res.status(401).send(e.message)
    }
    
}



module.exports={createacc,loginacc}