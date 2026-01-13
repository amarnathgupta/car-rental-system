import prisma from "../config/prisma.js";
import { errorResponse, successResponse } from "../utils/response.util.js";

export const addCar = async (req, res) => {
  const { name, type, pricePerDay, vehicleNumber } = req.body;
  if (
    !name?.trim() ||
    !type?.trim() ||
    !pricePerDay ||
    !vehicleNumber?.trim()
  ) {
    return errorResponse(res, 400, "All fields are required");
  }
  try {
    const car = await prisma.car.create({
      data: {
        name,
        type,
        pricePerDay,
        vehicleNumber,
      },
    });
    return successResponse(res, 201, "Car added successfully", { car });
  } catch (error) {
    console.log(error);
    errorResponse(res, 500, error.message);
  }
};

export const getAllCars = async (req, res) => {
  try {
    const cars = await prisma.car.findMany();
    return successResponse(res, 200, "Cars fetched successfully", { cars });
  } catch (error) {
    console.log(error);
    errorResponse(res, 500, error.message);
  }
};

export const getCarById = async (req, res) => {
  const { id } = req.params;
  try {
    const car = await prisma.car.findUnique({
      where: {
        id,
      },
    });
    if (!car) {
      return errorResponse(res, 404, "Car not found");
    }
    return successResponse(res, 200, "Car fetched successfully", { car });
  } catch (error) {
    console.log(error);
    errorResponse(res, 500, error.message);
  }
};
