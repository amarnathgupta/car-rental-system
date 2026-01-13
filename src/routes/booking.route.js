import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import {
  addBooking,
  getBookingById,
  getBookings,
} from "../controllers/booking.controller.js";

const router = Router();

router.use(authMiddleware);

router.post("/", addBooking);
router.get("/", getBookings);
router.get("/:id", getBookingById);

export default router;
