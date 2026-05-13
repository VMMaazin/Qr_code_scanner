import { Router } from "express";
import { proxyStream } from "../controllers/streamController.js";

const router = Router();

router.get("/", proxyStream);

export default router;
