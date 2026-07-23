import { Response } from 'express';
import { ApiResponse } from '../types';

export const sendSuccess = <T = any>(
  res: Response,
  data: T,
  message: string = 'Success',
  statusCode: number = 200,
  pagination?: ApiResponse['pagination']
): void => {
  const response: ApiResponse<T> = {
    success: true,
    data,
    message,
  };
  if (pagination) {
    response.pagination = pagination;
  }
  res.status(statusCode).json(response);
};

export const sendError = (
  res: Response,
  message: string = 'Internal Server Error',
  statusCode: number = 500,
  errors?: any
): void => {
  const response: ApiResponse = {
    success: false,
    message,
    errors,
  };
  res.status(statusCode).json(response);
};