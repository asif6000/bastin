import { z } from 'zod';

const addOnSchema = z.object({
  name: z.string().min(1, 'Add-on name is required'),
  price: z.number().min(0, 'Add-on price must be non-negative'),
  duration: z.number().min(0, 'Add-on duration must be non-negative'),
  description: z.string().optional(),
});

export const createServiceSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Name must be at least 2 characters').max(200),
    description: z.string().max(5000).optional().default(''),
    category: z.string().min(1, 'Category ID is required'),
    subCategory: z.string().min(1, 'Subcategory name is required'),
    price: z.number().min(0, 'Price must be non-negative'),
    discountedPrice: z.number().min(0).optional().default(0),
    duration: z.number().min(15, 'Minimum duration is 15 minutes'),
    addOns: z.array(addOnSchema).optional().default([]),
    tags: z.array(z.string()).optional().default([]),
    features: z.array(z.string()).optional().default([]),
    isActive: z.boolean().optional().default(true),
    isPopular: z.boolean().optional().default(false),
  }),
});

export const updateServiceSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(200).optional(),
    description: z.string().max(5000).optional(),
    category: z.string().optional(),
    subCategory: z.string().optional(),
    price: z.number().min(0).optional(),
    discountedPrice: z.number().min(0).optional(),
    duration: z.number().min(15).optional(),
    addOns: z.array(addOnSchema).optional(),
    tags: z.array(z.string()).optional(),
    features: z.array(z.string()).optional(),
    isActive: z.boolean().optional(),
    isPopular: z.boolean().optional(),
  }),
});

export const createCategorySchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Name must be at least 2 characters').max(100),
    description: z.string().max(2000).optional().default(''),
    icon: z.string().optional().default(''),
    subCategories: z.array(
      z.object({
        name: z.string().min(2, 'Subcategory name is required').max(100),
        description: z.string().max(1000).optional().default(''),
        displayOrder: z.number().optional().default(0),
      })
    ).optional().default([]),
    isActive: z.boolean().optional().default(true),
    displayOrder: z.number().optional().default(0),
  }),
});

export const updateCategorySchema = z.object({
  body: z.object({
    name: z.string().min(2).max(100).optional(),
    description: z.string().max(2000).optional(),
    icon: z.string().optional(),
    isActive: z.boolean().optional(),
    displayOrder: z.number().optional(),
  }),
});