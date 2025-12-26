import { Request, Response, NextFunction } from 'express';
import { getEpisodeServers as getEpisodeServersService, getEpisodeSource as getEpisodeSourceService } from '../services/episodeService';
import { z } from 'zod';

const serversSchema = z.object({
  episodeId: z.string(),
});

export const getEpisodeServers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { episodeId } = serversSchema.parse(req.query);
    const result = await getEpisodeServersService(episodeId);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

const sourceSchema = z.object({
  episodeId: z.string(),
  server: z.string(),
  category: z.string().optional(),
});

export const getEpisodeSource = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { episodeId, server, category } = sourceSchema.parse(req.query);
    const result = await getEpisodeSourceService(episodeId, server, category);
    res.json(result);
  } catch (error) {
    next(error);
  }
};
