import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { AuthRequest } from '../types';
import { sendSuccess, sendError } from '../utils/response';
import { logger } from '../utils/logger';

export const createArea = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const area = await prisma.area.create({ data: req.body });
    sendSuccess(res, area, 'Area created', 201);
  } catch (error: any) { logger.error(`Create area error: ${error.message}`); sendError(res, error.message); }
};

export const getAreas = async (req: Request, res: Response): Promise<void> => {
  try {
    const isActive = req.query.isActive as string;
    const filter: any = {};
    if (isActive !== undefined) filter.isActive = isActive === 'true';
    const areas = await prisma.area.findMany({
      where: filter,
      orderBy: { city: 'asc' },
    });
    sendSuccess(res, areas, 'Areas fetched');
  } catch (error: any) { logger.error(`Get areas error: ${error.message}`); sendError(res, error.message); }
};

export const getAreaById = async (req: Request, res: Response): Promise<void> => {
  try {
    const area = await prisma.area.findUnique({ where: { id: req.params.id } });
    if (!area) { sendError(res, 'Area not found', 404); return; }
    sendSuccess(res, area, 'Area fetched');
  } catch (error: any) { logger.error(`Get area error: ${error.message}`); sendError(res, error.message); }
};

export const updateArea = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const area = await prisma.area.update({
      where: { id: req.params.id },
      data: req.body,
    });
    if (!area) { sendError(res, 'Area not found', 404); return; }
    sendSuccess(res, area, 'Area updated');
  } catch (error: any) {
    if (error.code === 'P2025') { sendError(res, 'Area not found', 404); return; }
    logger.error(`Update area error: ${error.message}`); sendError(res, error.message);
  }
};

export const deleteArea = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const area = await prisma.area.delete({ where: { id: req.params.id } });
    if (!area) { sendError(res, 'Area not found', 404); return; }
    sendSuccess(res, null, 'Area deleted');
  } catch (error: any) {
    if (error.code === 'P2025') { sendError(res, 'Area not found', 404); return; }
    logger.error(`Delete area error: ${error.message}`); sendError(res, error.message);
  }
};