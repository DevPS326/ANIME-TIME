import { Router } from "express";
import { proxyController } from "../controllers/proxyController";

const router = Router();

router.get("/", proxyController.proxy);

export default router;