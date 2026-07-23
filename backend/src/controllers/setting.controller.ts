import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { AuthRequest } from '../types';
import { sendSuccess, sendError } from '../utils/response';
import { logger } from '../utils/logger';

export const getSettings = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const group = req.query.group as string;
    const where: any = {};
    if (group) where.group = group;
    if (req.user!.role === 'customer') where.isPublic = true;

    const settings = await prisma.setting.findMany({
      where,
      orderBy: [{ group: 'asc' }, { key: 'asc' }],
    });
    sendSuccess(res, settings, 'Settings fetched');
  } catch (error: any) { logger.error(`Get settings error: ${error.message}`); sendError(res, error.message); }
};

export const getSettingByKey = async (req: Request, res: Response): Promise<void> => {
  try {
    const setting = await prisma.setting.findUnique({ where: { key: req.params.key } });
    if (!setting || !setting.isPublic) { sendError(res, 'Setting not found', 404); return; }
    sendSuccess(res, setting, 'Setting fetched');
  } catch (error: any) { logger.error(`Get setting error: ${error.message}`); sendError(res, error.message); }
};

export const updateSetting = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { value, group, description, isPublic } = req.body;
    const setting = await prisma.setting.upsert({
      where: { key: req.params.key },
      update: { value, group, description, isPublic },
      create: {
        key: req.params.key,
        value: value ?? {},
        group: group ?? 'general',
        description: description ?? '',
        isPublic: isPublic ?? false,
      },
    });
    sendSuccess(res, setting, 'Setting updated');
  } catch (error: any) { logger.error(`Update setting error: ${error.message}`); sendError(res, error.message); }
};

export const createSetting = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const setting = await prisma.setting.create({ data: req.body });
    sendSuccess(res, setting, 'Setting created', 201);
  } catch (error: any) { logger.error(`Create setting error: ${error.message}`); sendError(res, error.message); }
};

export const getPublicSettings = async (req: Request, res: Response): Promise<void> => {
  try {
    const settings = await prisma.setting.findMany({
      where: { isPublic: true },
      orderBy: [{ group: 'asc' }, { key: 'asc' }],
    });
    const settingsMap: Record<string, any> = {};
    settings.forEach((s) => { settingsMap[s.key] = s.value; });
    sendSuccess(res, settingsMap, 'Public settings fetched');
  } catch (error: any) { logger.error(`Public settings error: ${error.message}`); sendError(res, error.message); }
};
