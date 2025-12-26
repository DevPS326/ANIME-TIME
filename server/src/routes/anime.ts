import { Router } from 'express';
import { searchAnime, getAnimeDetails, getAnimeEpisodes } from '../controllers/animeController';

const router = Router();

router.get('/search', searchAnime);
router.get('/:id', getAnimeDetails);
router.get('/:id/episodes', getAnimeEpisodes);

export default router;
