import type { Request, Response } from "express";
import { pool } from "../../db";
import { userService } from "./user.service";

const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.createUserIntoDB(req.body);
    return res.status(201).json({
      success: "true",
      message: "User created successfull",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

const getAllUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.getAllUserFromDB();
    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    return res.status(200).json({
      success: true,
      message: "User retrived successfull",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: "false",
      message: error?.message,
      error: error,
    });
  }
};

const getSingleUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await userService.getSingleUserFormDB(id as string);
    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    return res.status(200).json({
      success: "true",
      message: "User retrived successfull",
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

const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await userService.upadateUserFromDB(req.body, id as string);
    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    return res.status(200).json({
      success: "true",
      message: "User updated successfull",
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

const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await userService.deleteUserFromDB(id as string);
    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: "true",
      message: "User deleted successfull",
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

export const userController = {
  createUser,
  getAllUser,
  getSingleUser,
  updateUser,
  deleteUser,
};
