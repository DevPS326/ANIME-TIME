import { Request, Response } from "express";
import { proxyService } from "../services/proxyService";

class ProxyController {
  async proxy(req: Request, res: Response) {
    try {
      const { url } = req.query;
      if (typeof url !== "string") {
        return res.status(400).send("URL is required");
      }
      const videoStream = await proxyService.getProxiedStream(url as string);
      videoStream.pipe(res);
    } catch (error) {
      console.error(error);
      res.status(500).send("Error proxying video");
    }
  }
}

export const proxyController = new ProxyController();