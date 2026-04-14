import { Request, Response } from "express";
import { testimonialService } from "../services/testimonial.service";

export const testimonialController = {
  async listPublic(_req: Request, res: Response) {
    return res.json(await testimonialService.list(false));
  },

  async listAdmin(_req: Request, res: Response) {
    return res.json(await testimonialService.list(true));
  },

  async create(req: Request, res: Response) {
    return res.status(201).json(await testimonialService.create(req.body));
  },

  async update(req: Request, res: Response) {
    return res.json(await testimonialService.update(String(req.params.id), req.body));
  },

  async remove(req: Request, res: Response) {
    await testimonialService.remove(String(req.params.id));
    return res.status(204).send();
  }
};
