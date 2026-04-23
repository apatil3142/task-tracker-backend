import dotenv from 'dotenv'
dotenv.config();

const envs = {
  PORT: Number(process.env.PORT),
  ACCESS_SECRET: String(process.env.ACCESS_SECRET)
};

export default envs;