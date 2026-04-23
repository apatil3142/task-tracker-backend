import jwt from 'jsonwebtoken';
import envs from '../config/env.js';

export const authenticate = (req, res, next) => {
  try {
    const autheHeader = req.headers.authorization;

    if(!autheHeader){
      return res.status(401).json({message: 'Unauthorised'});
    }

    const token = autheHeader.split(" ")[1];

    const payload = jwt.verify(token, envs.ACCESS_SECRET);
    req.user = payload;
    next();
  } catch (error) {
    console.log(error, 'error')
    res.status(403).json({message: "Forbidden"});
  }
}