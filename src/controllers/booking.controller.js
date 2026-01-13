import prisma from "../config/prisma.js";
import { errorResponse, successResponse } from "../utils/response.util.js";

export const addBooking = async (req, res) => {
  const userId = req.user.userId;
  const { carId, startDate, endDate } = req.body;

  if (!carId || !startDate || !endDate) {
    return errorResponse(res, 400, "All fields are required");
  }

  const start = new Date(startDate + "T00:00:00");
  const end = new Date(endDate + "T00:00:00");

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  start.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);

  if (
    isNaN(start.getTime()) ||
    isNaN(end.getTime()) ||
    start < today ||
    start >= end
  ) {
    return errorResponse(res, 400, "Invalid date format");
  }
  try {
    const car = await prisma.car.findUnique({
      where: {
        id: carId,
      },
    });
    if (!car) {
      return errorResponse(res, 404, "Car not found");
    }

    const booking = await prisma.booking.create({
      data: {
        userId,
        carId,
        startDate: start,
        endDate: end,
      },
    });
    const totalDays = (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24);
    const totalPrice = totalDays * car.pricePerDay;

    return successResponse(res, 201, "Booking added successfully", {
      bookingId: booking.id,
      startDate: booking.startDate,
      endDate: booking.endDate,
      status: booking.status,
      totalPrice,
      car: {
        id: car.id,
        name: car.name,
        type: car.type,
        pricePerDay: car.pricePerDay,
        vehicleNumber: car.vehicleNumber,
      },
      createdAt: booking.createdAt,
    });
  } catch (error) {
    console.log(error);
    errorResponse(res, 500, error.message);
  }
};

export const getBookings = async (req, res) => {
  const userId = req.user.userId;
  try {
    const bookings = await prisma.booking.findMany({
      where: {
        userId,
      },
      select: {
        id: true,
        startDate: true,

        status: true,
        car: {
          select: {
            id: true,
            name: true,
            type: true,
            pricePerDay: true,
          },
        },
        createdAt: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    if (bookings.length === 0) {
      return errorResponse(res, 404, "No bookings found");
    }

    return successResponse(res, 200, "Bookings fetched successfully", {
      bookings,
    });
  } catch (error) {
    console.log(error);
    errorResponse(res, 500, error.message);
  }
};

export const getBookingById = async (req, res) => {
  const userId = req.user.userId;
  const { id } = req.params;
  try {
    const booking = await prisma.booking.findUnique({
      where: {
        id,
        userId,
      },
      select: {
        id: true,
        startDate: true,
        endDate: true,
        status: true,
        car: {
          select: {
            id: true,
            name: true,
            type: true,
            pricePerDay: true,
          },
        },
        createdAt: true,
      },
    });
    if (!booking) {
      return errorResponse(res, 404, "Booking not found");
    }
    const totalDays =
      (booking.endDate.getTime() - booking.startDate.getTime()) /
      (1000 * 60 * 60 * 24);
    const totalPrice = totalDays * booking.car.pricePerDay;
    return successResponse(res, 200, "Booking fetched successfully", {
      booking: {
        id: booking.id,
        startDate: booking.startDate,
        endDate: booking.endDate,
        status: booking.status,
        totalPrice,
        car: {
          id: booking.car.id,
          name: booking.car.name,
          type: booking.car.type,
          pricePerDay: booking.car.pricePerDay,
        },
        createdAt: booking.createdAt,
      },
    });
  } catch (error) {
    console.log(error);
    errorResponse(res, 500, error.message);
  }
};
