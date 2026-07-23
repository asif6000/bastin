import { Request, Response } from 'express';
import prisma from '../config/prisma';
import { AuthRequest } from '../types';
import { sendSuccess, sendError } from '../utils/response';
import { generateSlug, calculatePagination, parseSort } from '../utils/helpers';
import { logger } from '../utils/logger';

const toPrismaOrderBy = (sortObj: Record<string, 1 | -1>): Record<string, 'asc' | 'desc'>[] => {
  return Object.entries(sortObj).map(([key, value]) => ({
    [key]: value === 1 ? 'asc' : 'desc',
  }));
};

export const createService = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { category, ...body } = req.body;
    const slug = generateSlug(body.name) + '-' + Date.now().toString(36);

    const cat = await prisma.category.findUnique({ where: { id: category } });
    if (!cat) {
      sendError(res, 'Category not found', 404);
      return;
    }

    const service = await prisma.service.create({
      data: {
        ...body,
        slug,
        categoryId: category,
      },
    });

    sendSuccess(res, service, 'Service created successfully', 201);
  } catch (error: any) {
    logger.error(`Create service error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const getServices = async (req: Request, res: Response): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const sortBy = req.query.sortBy as string;
    const sortOrder = req.query.sortOrder as string;
    const search = req.query.search as string;
    const category = req.query.category as string;
    const subCategory = req.query.subCategory as string;
    const isActive = req.query.isActive as string;
    const minPrice = req.query.minPrice as string;
    const maxPrice = req.query.maxPrice as string;
    const isPopular = req.query.isPopular as string;

    const where: any = {};

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { tags: { hasSome: [search] } },
      ];
    }
    if (category) where.categoryId = category;
    if (subCategory) where.subCategory = subCategory;
    if (isActive !== undefined) where.isActive = isActive === 'true';
    if (isPopular !== undefined) where.isPopular = isPopular === 'true';
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = parseFloat(minPrice);
      if (maxPrice) where.price.lte = parseFloat(maxPrice);
    }

    const total = await prisma.service.count({ where });
    const pagination = calculatePagination(page, limit, total);

    const orderBy = toPrismaOrderBy(parseSort(sortBy, sortOrder));

    const services = await prisma.service.findMany({
      where,
      include: {
        category: {
          select: { name: true, slug: true, icon: true },
        },
      },
      orderBy,
      skip: pagination.skip,
      take: pagination.limit,
    });

    sendSuccess(res, services, 'Services fetched', 200, pagination);
  } catch (error: any) {
    logger.error(`Get services error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const getServiceById = async (req: Request, res: Response): Promise<void> => {
  try {
    const service = await prisma.service.findUnique({
      where: { id: req.params.id },
      include: {
        category: {
          select: { name: true, slug: true, icon: true, subCategories: true },
        },
      },
    });

    if (!service) {
      sendError(res, 'Service not found', 404);
      return;
    }

    sendSuccess(res, service, 'Service fetched');
  } catch (error: any) {
    logger.error(`Get service error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const updateService = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { category, ...body } = req.body;
    const data: any = { ...body };
    if (data.name) {
      data.slug = generateSlug(data.name) + '-' + Date.now().toString(36);
    }
    if (category) {
      data.categoryId = category;
    }

    const existing = await prisma.service.findUnique({ where: { id: req.params.id } });
    if (!existing) {
      sendError(res, 'Service not found', 404);
      return;
    }

    const service = await prisma.service.update({
      where: { id: req.params.id },
      data,
    });

    sendSuccess(res, service, 'Service updated');
  } catch (error: any) {
    logger.error(`Update service error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const deleteService = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const existing = await prisma.service.findUnique({ where: { id: req.params.id } });
    if (!existing) {
      sendError(res, 'Service not found', 404);
      return;
    }

    await prisma.service.delete({ where: { id: req.params.id } });

    sendSuccess(res, null, 'Service deleted');
  } catch (error: any) {
    logger.error(`Delete service error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const createCategory = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { subCategories, ...body } = req.body;
    const slug = generateSlug(body.name);

    const existing = await prisma.category.findUnique({ where: { slug } });
    if (existing) {
      sendError(res, 'Category with this name already exists', 409);
      return;
    }

    const category = await prisma.category.create({
      data: {
        ...body,
        slug,
        ...(subCategories && {
          subCategories: {
            create: subCategories.map((sub: any) => ({
              name: sub.name,
              slug: generateSlug(sub.name),
              description: sub.description || '',
              image: sub.image || '',
              isActive: sub.isActive ?? true,
              displayOrder: sub.displayOrder || 0,
            })),
          },
        }),
      },
      include: { subCategories: true },
    });

    sendSuccess(res, category, 'Category created', 201);
  } catch (error: any) {
    logger.error(`Create category error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const getCategories = async (req: Request, res: Response): Promise<void> => {
  try {
    const isActive = req.query.isActive as string;
    const where: any = {};
    if (isActive !== undefined) where.isActive = isActive === 'true';

    const categories = await prisma.category.findMany({
      where,
      orderBy: [{ displayOrder: 'asc' }, { name: 'asc' }],
      include: { subCategories: true },
    });

    sendSuccess(res, categories, 'Categories fetched');
  } catch (error: any) {
    logger.error(`Get categories error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const getCategoryById = async (req: Request, res: Response): Promise<void> => {
  try {
    const category = await prisma.category.findUnique({
      where: { id: req.params.id },
      include: { subCategories: true },
    });

    if (!category) {
      sendError(res, 'Category not found', 404);
      return;
    }

    sendSuccess(res, category, 'Category fetched');
  } catch (error: any) {
    logger.error(`Get category error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const updateCategory = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const data: any = { ...req.body };
    if (data.name) data.slug = generateSlug(data.name);

    const existing = await prisma.category.findUnique({ where: { id: req.params.id } });
    if (!existing) {
      sendError(res, 'Category not found', 404);
      return;
    }

    const category = await prisma.category.update({
      where: { id: req.params.id },
      data,
    });

    sendSuccess(res, category, 'Category updated');
  } catch (error: any) {
    logger.error(`Update category error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const deleteCategory = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const servicesCount = await prisma.service.count({
      where: { categoryId: req.params.id },
    });
    if (servicesCount > 0) {
      sendError(res, `Cannot delete category with ${servicesCount} associated services`, 400);
      return;
    }

    const existing = await prisma.category.findUnique({ where: { id: req.params.id } });
    if (!existing) {
      sendError(res, 'Category not found', 404);
      return;
    }

    await prisma.category.delete({ where: { id: req.params.id } });

    sendSuccess(res, null, 'Category deleted');
  } catch (error: any) {
    logger.error(`Delete category error: ${error.message}`);
    sendError(res, error.message);
  }
};

export const addSubCategory = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, description, displayOrder } = req.body;

    const category = await prisma.category.findUnique({ where: { id: req.params.id } });
    if (!category) {
      sendError(res, 'Category not found', 404);
      return;
    }

    const existing = await prisma.subCategory.findFirst({
      where: { categoryId: req.params.id, name },
    });
    if (existing) {
      sendError(res, 'Subcategory already exists', 409);
      return;
    }

    await prisma.subCategory.create({
      data: {
        name,
        slug: generateSlug(name),
        description: description || '',
        image: '',
        isActive: true,
        displayOrder: displayOrder || 0,
        categoryId: req.params.id,
      },
    });

    const updatedCategory = await prisma.category.findUnique({
      where: { id: req.params.id },
      include: { subCategories: true },
    });

    sendSuccess(res, updatedCategory, 'Subcategory added', 201);
  } catch (error: any) {
    logger.error(`Add subcategory error: ${error.message}`);
    sendError(res, error.message);
  }
};
