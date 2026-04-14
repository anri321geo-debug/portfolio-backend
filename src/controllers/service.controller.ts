import { Request, Response } from "express";
import { serviceService } from "../services/service.service";

export const serviceController = {
  async listPublic(_req: Request, res: Response) {
    return res.json(await serviceService.list(false));
  },

  async listAdmin(_req: Request, res: Response) {
    return res.json(await serviceService.list(true));
  },

  async create(req: Request, res: Response) {
    return res.status(201).json(await serviceService.create(req.body));
  },

  async update(req: Request, res: Response) {
    return res.json(await serviceService.update(String(req.params.id), req.body));
  },

  async remove(req: Request, res: Response) {
    await serviceService.remove(String(req.params.id));
    return res.status(204).send();
  }
};
