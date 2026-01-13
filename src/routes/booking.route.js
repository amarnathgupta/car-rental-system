import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { addBooking, getBookings } from "../controllers/booking.controller.js";

const router = Router();

router.use(authMiddleware);

router.post("/", addBooking);
router.get("/", getBookings);

export default router;
