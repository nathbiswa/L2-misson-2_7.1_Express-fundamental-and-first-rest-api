import { Router } from "express";
import { profileController } from "./profile.controller";

const route = Router();

route.use("/", profileController.createProfile);

export const profileRouter = route;
