import jwt from 'jsonwebtoken'
import envs from '../config/env.js';
import crypto from 'crypto';

export const generateAccessToken = (user) => {
  const payload = {
    id: user.id,
    email: user.email,
    username: user.username
  };
  const token = jwt.sign(payload, envs.ACCESS_SECRET, {expiresIn: '15m'});
  return token;
}

export const generateRefreshToken = () => {
  return crypto.randomBytes(64).toString("hex"); // opaque token
};

export const hashToken = (token) => {
  return crypto.createHash("sha256").update(token).digest("hex");
};