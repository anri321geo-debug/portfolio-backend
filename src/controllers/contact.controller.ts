import { Request, Response } from "express";
import { contactService } from "../services/contact.service";

export const contactController = {
  async submit(req: Request, res: Response) {
    const result = await contactService.submit(req.body.name, req.body.email, req.body.message);
    return res.status(201).json(result);
  },

  async list(_req: Request, res: Response) {
    return res.json(await contactService.list());
  }
};
