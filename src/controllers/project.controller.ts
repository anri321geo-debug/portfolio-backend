import { Request, Response } from "express";
import { projectService } from "../services/project.service";

export const projectController = {
  async listPublic(req: Request, res: Response) {
    const data = await projectService.list(req.query as any, false);
    return res.json(data);
  },

  async listAdmin(req: Request, res: Response) {
    const data = await projectService.list(req.query as any, true);
    return res.json(data);
  },

  async getBySlug(req: Request, res: Response) {
    const record = await projectService.getBySlug(String(req.params.slug));
    if (!record) {
      return res.status(404).json({ message: "Project not found" });
    }
    return res.json(record);
  },

  async getById(req: Request, res: Response) {
    const record = await projectService.getById(String(req.params.id));
    if (!record) {
      return res.status(404).json({ message: "Project not found" });
    }
    return res.json(record);
  },

  async create(req: Request, res: Response) {
    const record = await projectService.create(req.body);
    return res.status(201).json(record);
  },

  async update(req: Request, res: Response) {
    const record = await projectService.update(String(req.params.id), req.body);
    return res.json(record);
  },

  async remove(req: Request, res: Response) {
    await projectService.remove(String(req.params.id));
    return res.status(204).send();
  },

  async reorder(req: Request, res: Response) {
    await projectService.reorder(req.body.items);
    return res.status(204).send();
  },

  async toggleFeatured(req: Request, res: Response) {
    const record = await projectService.toggleFeatured(String(req.params.id), req.body.value);
    return res.json(record);
  },

  async togglePublished(req: Request, res: Response) {
    const record = await projectService.togglePublished(String(req.params.id), req.body.value);
    return res.json(record);
  }
};
