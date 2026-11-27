import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config";
import { pool } from "../db";

const auth = async (req: Request, res: Response, next: NextFunction) => {
  // Check if the token exits
  // Verify token
  // Check if the user exits
  // Is the user status is_active

  const token = req.headers.authorization;
  if (!token) {
    res.status(401).json({
      success: false,
      message: "Unauthrized access!",
    });
  }

  const decoded = jwt.verify(token as string, config.jwt_secret) as JwtPayload;
  console.log(decoded);

  const user = await pool.query(`SELECT * FROM users WHERE id=$1`, [
    decoded.eamil,
  ]);

  // console.log(user.rows[0]);
  if (user.rowCount === 0) {
    res.status(404).json({
      success: false,
      message: "User not found",
    });
  }
  if (!user.rows[0].is_active) {
    res.status(403).json({
      success: false,
      message: "Forbidden",
    });
  }

  req.user = decoded;

  next();
};

export default auth;
