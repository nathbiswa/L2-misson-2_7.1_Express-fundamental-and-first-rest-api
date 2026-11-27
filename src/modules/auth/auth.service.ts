import bcrypt from "bcryptjs";
import { pool } from "../../db";
import jwt from "jsonwebtoken";
import config from "../../config";

const loginUserIntoDB = async (payload: {
  email: string;
  password: string;
}) => {
  const { email, password } = payload;

  const user = await pool.query(`SELECT * FROM users WHERE email=$1`, [email]);
  // console.log(user.rowCount[0]);
  if (user.rowCount === 0) {
    throw new Error("Invalide rowcount creadencial !!");
  }

  const matchPassword = await bcrypt.compare(password, user.rows[0].password);
  if (!matchPassword) {
    throw new Error("Invalide passwordmatch creadencial !!");
  }

  if (user.rows[0].is_active) {
    throw new Error("Your account is denite");
  }

  const jwtPlaylod = {
    id: user.rows[0].id,
    name: user.rows[0].name,
    email: user.rows[0].email,
  };

  const accessToken = jwt.sign(jwtPlaylod, config.jwt_secret as string, {
    expiresIn: "1d",
  });
  return accessToken;
};

export const authSercive = {
  loginUserIntoDB,
};
