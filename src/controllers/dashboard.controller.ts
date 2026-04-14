import { Request, Response } from "express";
import { dashboardService } from "../services/dashboard.service";

export const dashboardController = {
  async metrics(_req: Request, res: Response) {
    return res.json(await dashboardService.metrics());
  }
};
