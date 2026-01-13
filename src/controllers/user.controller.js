import { errorResponse, successResponse } from "../utils/response.util.js";
import bcrypt from "bcrypt";
import prisma from "../config/prisma.js";

export const registerUser = async (req, res) => {
  const { username, password } = req.body;
  if (!username?.trim() || !password?.trim()) {
    return errorResponse(res, 400, "Username and password are required");
  }
  try {
    const existingUser = await prisma.user.findUnique({
      where: {
        username,
      },
    });
    if (existingUser) {
      return errorResponse(res, 409, "User already exists");
    }
    const hashPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        username,
        password: hashPassword,
      },
    });
    return successResponse(res, 201, "User created successfully", {
      userId: user.id,
    });
  } catch (error) {
    console.log(error);
    errorResponse(res, 500, error.message);
  }
};
