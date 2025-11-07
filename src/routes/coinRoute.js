import express from 'express';
import { createCoin } from '../controllers/coinController.js';
import { getCoins } from '../controllers/coinController.js';
import { getCoinById } from '../controllers/coinController.js';
const router = express.Router();

router.post("/", createCoin);
router.get("/", getCoins);
router.get("/:id", getCoinById);
// router.post("/", createCoin);



export default router;
