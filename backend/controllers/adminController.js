const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.loginAdmin = async (req,res)=>{

const {email,password}=req.body;

const admin = await Admin.findOne({email});

if(!admin){
return res.status(400).json({message:"Admin not found"});
}

const match = await bcrypt.compare(password,admin.password);

if(!match){
return res.status(400).json({message:"Invalid Password"});
}

const token = jwt.sign(
{id:admin._id},
process.env.JWT_SECRET,
{expiresIn:"1d"}
);

res.json({token});

}
// required to remove
const User = require("../models/Admin");
const Certificate = require("../models/Certificate");

exports.getAdminStats = async (req, res) => {
  const totalUsers = await User.countDocuments();
  const totalCertificates = await Certificate.countDocuments();

  res.json({ totalUsers, totalCertificates });
};
// 