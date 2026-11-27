import type { Request, Response } from "express";
import { profielService } from "./profile.service";

const createProfile = async (req: Request, res: Response) => {
  try {
    const result = await profielService.createProfileFromDB(req.body);
    return res.status(201).json({
      success: true,
      message: "Profile created successfull",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      sucess: "false",
      message: error?.message,
      error: error,
    });
  }
};

export const profileController = {
  createProfile,
};
