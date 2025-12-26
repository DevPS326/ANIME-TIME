import { Request, Response, NextFunction } from 'express';
import { searchAnime as searchAnimeService, getAnimeDetails as getAnimeDetailsService, getAnimeEpisodes as getAnimeEpisodesService } from '../services/animeService';
import { z } from 'zod';

const searchSchema = z.object({
  query: z.string(),
});

export const searchAnime = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { query } = searchSchema.parse(req.query);
    const result = await searchAnimeService(query as string);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

const idSchema = z.object({
  id: z.string(),
});

export const getAnimeDetails = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = idSchema.parse(req.params);
    const result = await getAnimeDetailsService(id);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

export const getAnimeEpisodes = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = idSchema.parse(req.params);
    const result = await getAnimeEpisodesService(id);
    res.json(result);
  } catch (error) {
    next(error);
  }
};
