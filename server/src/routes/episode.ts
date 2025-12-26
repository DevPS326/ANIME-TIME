import { Router } from 'express';
import { getEpisodeServers, getEpisodeSource } from '../controllers/episodeController';

const router = Router();

router.get('/servers', getEpisodeServers);
router.get('/source', getEpisodeSource);

export default router;
