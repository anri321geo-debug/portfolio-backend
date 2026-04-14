import { Request, Response } from "express";
import { tagService } from "../services/tag.service";

export const tagController = {
  async list(_req: Request, res: Response) {
    return res.json(await tagService.list());
  },

  async create(req: Request, res: Response) {
    return res.status(201).json(await tagService.create(req.body.name));
  },

  async update(req: Request, res: Response) {
    return res.json(await tagService.update(String(req.params.id), req.body.name));
  },

  async remove(req: Request, res: Response) {
    await tagService.remove(String(req.params.id));
    return res.status(204).send();
  }
};
