import { Router } from "express";
import userRouter from "./user.route.js";
import carRouter from "./car.route.js";
import bookingRouter from "./booking.route.js";

const router = Router();

router.get("/", (req, res) => {
  res.send("Hello World");
});

router.use("/users", userRouter);
router.use("/cars", carRouter);
router.use("/bookings", bookingRouter);

export default router;
