import { Router } from "express";
import userRouter from "./user.route.js";

const router = Router();

router.get("/", (req, res) => {
  res.send("Hello World");
});

router.use("/users", userRouter);
router.use("/cars", carRouter);

export default router;
