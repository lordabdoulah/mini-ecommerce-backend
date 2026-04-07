// usersController.js
const User = require("../models/userModel");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


const register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || name.length < 3 || name.length > 50) {
    return res.status(400).json({ message: "Invalid name" });
  }

  const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  if (!email || email.length > 50 || !emailRegex.test(email)) {
    return res.status(400).json({ message: "Invalid email" });
  }

  if (!password || password.length < 8 || password.length > 50) {
    return res.status(400).json({ message: "Invalid password" });
  }

  const userExists = await User.findOne({ email });

  if (userExists) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const createdUser = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  res.status(201).json({user :{ name: createdUser.name, email: createdUser.email , role: createdUser.role}});
};

const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Please provide email and password" });
  }

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const passwordIsCorrect = await bcrypt.compare(password, user.password);

  if (!passwordIsCorrect) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const token = jwt.sign(
    { id: user._id },
    process.env.My_SecretKey,
    { expiresIn: "24h" }
  );

  res.status(200).json({ token, user : { name: user.name, email: user.email , role: user.role}});
};

const getuserprofile = async ( req, res) => {
  const db_user =  req.user
  if (!db_user) {
    return res.status(401).json({message : ""})
  }
  return res.status(200).json({name: db_user.name ,email : db_user.email})
}

const updateuserprofile = async ( req, res) =>{
  const user = await User.findById(req.user._id);
  user.name  = req.body.name || user.name ;
  if (req.body.password){
  user.password = await bcrypt.hash(req.body.password, 12) 
  }

  if (req.body.email && req.body.email !== req.user.email){
    const emailExists = await User.findOne({email: req.body.email})
    if (emailExists){
      return res.status(401).json({message:"new email is alredy Exists"})
    }
  }
  user.email = req.body.email || user.email;
  
  const updatedUser = await user.save();
  res.status(200).json({name: updatedUser.name ,email: updatedUser.email})

}

const getallusers = async (req ,res ) =>{
  const users = await User.find();
  res.status(200).json(users)
}

const updateuserpass = async (req, res) => {
  const { oldpassword, newpassword } = req.body;

  if (!oldpassword || !newpassword || newpassword.length < 8) {
    return res.status(400).json({ message: "Invalid data" });
  }

  const user = await User.findById(req.user._id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const isMatch = await bcrypt.compare(oldpassword, user.password);

  if (!isMatch) {
    return res.status(401).json({ message: "Wrong password" });
  }

  const hashedPassword = await bcrypt.hash(newpassword, 12);

  user.password = hashedPassword;

  await user.save();

  res.status(200).json({ message: "Password updated" });
};
module.exports = { register, login ,getuserprofile ,updateuserprofile ,getallusers ,updateuserpass }