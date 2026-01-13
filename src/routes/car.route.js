import { Router } from "express";
import {
  addCar,
  getAllCars,
  getCarById,
} from "../controllers/car.controller.js";

const router = Router();

router.get("/", getAllCars);
router.get("/:id", getCarById);
router.post("/", addCar);

export default router;
