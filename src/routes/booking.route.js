import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { addBooking } from "../controllers/booking.controller.js";

const router = Router();

router.use(authMiddleware);

router.post("/", addBooking);

export default router;
