import { Request, Response } from "express";
import { categoryService } from "../services/category.service";

export const categoryController = {
  async list(_req: Request, res: Response) {
    return res.json(await categoryService.list());
  },

  async create(req: Request, res: Response) {
    return res.status(201).json(await categoryService.create(req.body.name, req.body.description));
  },

  async update(req: Request, res: Response) {
    return res.json(await categoryService.update(String(req.params.id), req.body.name, req.body.description));
  },

  async remove(req: Request, res: Response) {
    await categoryService.remove(String(req.params.id));
    return res.status(204).send();
  }
};
