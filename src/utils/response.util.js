export const successResponse = async (
  res,
  statusCode,
  message,
  data = null
) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

export const errorResponse = async (res, statusCode, error) => {
  return res.status(statusCode).json({
    success: false,
    error,
  });
};
