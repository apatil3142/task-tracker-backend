import { Op, where } from "sequelize"
import db from "../models/index.js"
import bcrypt from "bcryptjs"
import { generateAccessToken, generateRefreshToken, hashToken } from "../utils/authUtils.js"

export const handleLogin = async (req, res) => {
  try {
    const {username, password} = req.body;
    if(!username || !password){
      res.status(400).json({message: "Please fill all the required details"})
      return;
    }

    const user = await db.User.findOne({
      where: {
        [Op.or]: {
          email: username,
          username: username
        }
      }
    })

    if(!user){
      res.status(400).json({message: "Invalid credentials"})
      return;
    }

    const isValidPass = await bcrypt.compare(password, user.password);

    console.log(isValidPass, 'isValidPass')

    if(!isValidPass){
      res.status(400).json({message: "Invalid credentials"})
      return;
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken();
    const hashedToken = hashToken(refreshToken);

    await db.Refresh.create({
      userId: user.id,
      tokenHash: hashedToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict"
    });

    res.status(200).json({ accessToken });

  } catch (error) {
    console.log('Error in Login', error)
    res.status(500).json({message: 'Something went wrong'});
  }
}

export const handleRegister = async (req, res) => {
  try {
    if(!req.body.email || !req.body.username || !req.body.password){
      res.status(400).json({message: "Please fill all the required details"})
      return;
    }

    const user = await db.User.findOne({
      where: {
        [Op.or]: {
          email: req.body.email,
          username: req.body.username
        }
      }
    })
    if(user){
      res.status(400).json({message: "Username or Email already exist"})
      return;
    }

    const hashedPass = await bcrypt.hash(req.body.password, 10);
    await db.User.create({...req.body, password: hashedPass});

    res.status(200).json({message: 'Registerd successfully'});

  } catch (error) {
    
  }
}

export const handleRefresh = async (req, res) => {

  try {

    const token = req.cookies.refreshToken;

  if(!token){
    return res.status(401).json({message: "Unauthorised"});
  }

  const hashed = hashToken(token);

  const storedToken = await db.Refresh.findOne({
    where: {
      tokenHash: hashed,
      revoked: false,
    }
  })

  if(!storedToken){
    return res.status(403).json({message: "Bad request or forbidden"})
  }

  const user = await db.User.findOne({
    where: {
      id: storedToken.userId
    }
  });

  await db.Refresh.update(
    {revoked: true},
    {where: {id: storedToken.id}}
  )

  const newRefreshToken = generateRefreshToken();
  const newHashedToken = hashToken(newRefreshToken);

  await db.Refresh.create({
      userId: user.id,
      tokenHash: newHashedToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  })
  const newAccessToken = generateAccessToken(user);
  res.cookie("refreshToken", newRefreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: "strict"
  });
  res.status(200).json({ accessToken:  newAccessToken});
  } catch (error) {
    console.log("Error in Refresh controller: ",error);
    res.status(500).json({ message:  "Something went wrong"});
  }
}