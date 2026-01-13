import { Router } from "express";
import { registerUser } from "../controllers/user.controller.js";

const router = Router();

router.get("/", (req, res) => {
  res.send("Hello World");
});

router.post("/register", registerUser);

export default router;
