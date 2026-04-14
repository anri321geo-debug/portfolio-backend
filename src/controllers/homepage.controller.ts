import { Request, Response } from "express";
import { homepageService } from "../services/homepage.service";

export const homepageController = {
  async get(_req: Request, res: Response) {
    return res.json(await homepageService.get());
  },

  async update(req: Request, res: Response) {
    return res.json(await homepageService.update(req.body));
  }
};
