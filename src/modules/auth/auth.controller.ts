import type { Request, Response } from "express";
import { authSercive } from "./auth.service";

const loginUser = async (req: Request, res: Response) => {
  try {
    const result = await authSercive.loginUserIntoDB(req.body);
    res.status(200).json({
      sucess: true,
      message: "User login successfuly",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      sucess: "false",
      message: error?.message,
      error: error,
    });
  }
};

export const authController = {
  loginUser,
};
