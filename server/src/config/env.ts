import dotenv from "dotenv";

const CONFIG = () => {
  PORT: process.env.PORT || 3000,
  JWT_SECRET: process.env.JWT_SECRET!,
};

export default CONFIG;