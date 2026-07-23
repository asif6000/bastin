import dotenv from 'dotenv';
dotenv.config();

import prisma from '../config/prisma';
import { logger } from '../utils/logger';
import { hashPassword } from '../utils/helpers';

const categories = [
  {
    name: 'AC & Refrigeration',
    slug: 'ac-refrigeration',
    description: 'Installation, repair, and maintenance of air conditioners and refrigeration systems',
    icon: 'air-conditioner',
    displayOrder: 1,
    subCategories: [
      { name: 'AC Installation', slug: 'ac-installation', description: 'New AC installation services', displayOrder: 1 },
      { name: 'AC Repair', slug: 'ac-repair', description: 'AC repair and troubleshooting', displayOrder: 2 },
      { name: 'AC Service', slug: 'ac-service', description: 'Regular AC maintenance service', displayOrder: 3 },
      { name: 'Refrigerator Repair', slug: 'refrigerator-repair', description: 'Refrigerator repair services', displayOrder: 4 },
    ],
  },
  {
    name: 'Electrical',
    slug: 'electrical',
    description: 'Electrical wiring, repair, and installation services for your home',
    icon: 'electrical',
    displayOrder: 2,
    subCategories: [
      { name: 'Wiring & Rewiring', slug: 'wiring-rewiring', description: 'Electrical wiring services', displayOrder: 1 },
      { name: 'Switch & Socket', slug: 'switch-socket', description: 'Switch and socket installation', displayOrder: 2 },
      { name: 'Fan Installation', slug: 'fan-installation', description: 'Ceiling and exhaust fan installation', displayOrder: 3 },
      { name: 'Electric Panel Repair', slug: 'electric-panel-repair', description: 'Electrical panel repair', displayOrder: 4 },
    ],
  },
  {
    name: 'Plumbing',
    slug: 'plumbing',
    description: 'Plumbing repairs, installation, and maintenance services',
    icon: 'plumbing',
    displayOrder: 3,
    subCategories: [
      { name: 'Tap Repair', slug: 'tap-repair', description: 'Faucet and tap repairs', displayOrder: 1 },
      { name: 'Pipe Installation', slug: 'pipe-installation', description: 'New pipe installation', displayOrder: 2 },
      { name: 'Drain Cleaning', slug: 'drain-cleaning', description: 'Drain and pipe cleaning', displayOrder: 3 },
      { name: 'Water Heater', slug: 'water-heater', description: 'Water heater installation and repair', displayOrder: 4 },
    ],
  },
  {
    name: 'Cleaning',
    slug: 'cleaning',
    description: 'Professional home and office cleaning services',
    icon: 'cleaning',
    displayOrder: 4,
    subCategories: [
      { name: 'Deep Cleaning', slug: 'deep-cleaning', description: 'Full home deep cleaning', displayOrder: 1 },
      { name: 'Bathroom Cleaning', slug: 'bathroom-cleaning', description: 'Bathroom cleaning services', displayOrder: 2 },
      { name: 'Kitchen Cleaning', slug: 'kitchen-cleaning', description: 'Kitchen cleaning services', displayOrder: 3 },
      { name: 'Sofa Cleaning', slug: 'sofa-cleaning', description: 'Sofa and upholstery cleaning', displayOrder: 4 },
    ],
  },
  {
    name: 'Painting',
    slug: 'painting',
    description: 'Interior and exterior painting services for your home',
    icon: 'painting',
    displayOrder: 5,
    subCategories: [
      { name: 'Interior Painting', slug: 'interior-painting', description: 'Interior wall painting', displayOrder: 1 },
      { name: 'Exterior Painting', slug: 'exterior-painting', description: 'Exterior wall painting', displayOrder: 2 },
      { name: 'Wood Polish', slug: 'wood-polish', description: 'Furniture wood polishing', displayOrder: 3 },
      { name: 'Waterproofing', slug: 'waterproofing', description: 'Wall waterproofing services', displayOrder: 4 },
    ],
  },
  {
    name: 'Pest Control',
    slug: 'pest-control',
    description: 'Professional pest control and extermination services',
    icon: 'pest-control',
    displayOrder: 6,
    subCategories: [
      { name: 'General Pest Control', slug: 'general-pest-control', description: 'General pest control treatment', displayOrder: 1 },
      { name: 'Termite Control', slug: 'termite-control', description: 'Termite treatment services', displayOrder: 2 },
      { name: 'Mosquito Control', slug: 'mosquito-control', description: 'Mosquito control treatment', displayOrder: 3 },
      { name: 'Bed Bug Treatment', slug: 'bed-bug-treatment', description: 'Bed bug elimination', displayOrder: 4 },
    ],
  },
  {
    name: 'Home Appliances',
    slug: 'home-appliances',
    description: 'Repair and maintenance of home appliances',
    icon: 'appliances',
    displayOrder: 7,
    subCategories: [
      { name: 'Washing Machine', slug: 'washing-machine', description: 'Washing machine repair', displayOrder: 1 },
      { name: 'Microwave', slug: 'microwave', description: 'Microwave oven repair', displayOrder: 2 },
      { name: 'Water Purifier', slug: 'water-purifier', description: 'Water purifier repair', displayOrder: 3 },
      { name: 'Geyser', slug: 'geyser', description: 'Geyser repair and installation', displayOrder: 4 },
    ],
  },
  {
    name: 'Carpentry',
    slug: 'carpentry',
    description: 'Custom furniture, repairs, and woodwork services',
    icon: 'carpentry',
    displayOrder: 8,
    subCategories: [
      { name: 'Furniture Assembly', slug: 'furniture-assembly', description: 'Furniture assembly services', displayOrder: 1 },
      { name: 'Furniture Repair', slug: 'furniture-repair', description: 'Furniture repair and restoration', displayOrder: 2 },
      { name: 'Kitchen Cabinet', slug: 'kitchen-cabinet', description: 'Kitchen cabinet installation', displayOrder: 3 },
      { name: 'Door Repair', slug: 'door-repair', description: 'Door repair and installation', displayOrder: 4 },
    ],
  },
];

const serviceTemplates = [
  { category: 'AC & Refrigeration', subCategory: 'AC Service', name: 'AC Servicing & Maintenance', price: 499, duration: 60, tags: ['ac', 'service', 'maintenance'] },
  { category: 'AC & Refrigeration', subCategory: 'AC Repair', name: 'AC Gas Refill & Leak Repair', price: 999, duration: 90, tags: ['ac', 'gas', 'refill', 'leak'] },
  { category: 'AC & Refrigeration', subCategory: 'AC Installation', name: 'Split AC Installation', price: 1499, duration: 120, tags: ['ac', 'installation', 'split'] },
  { category: 'AC & Refrigeration', subCategory: 'Refrigerator Repair', name: 'Refrigerator Repair', price: 599, duration: 60, tags: ['refrigerator', 'repair'] },
  { category: 'Electrical', subCategory: 'Wiring & Rewiring', name: 'House Wiring & Rewiring', price: 1999, duration: 180, tags: ['wiring', 'electrical'] },
  { category: 'Electrical', subCategory: 'Switch & Socket', name: 'Switch & Socket Installation', price: 299, duration: 30, tags: ['switch', 'socket'] },
  { category: 'Electrical', subCategory: 'Fan Installation', name: 'Ceiling Fan Installation', price: 399, duration: 45, tags: ['fan', 'installation'] },
  { category: 'Electrical', subCategory: 'Electric Panel Repair', name: 'MCB & Electric Panel Repair', price: 499, duration: 60, tags: ['mcb', 'panel', 'repair'] },
  { category: 'Plumbing', subCategory: 'Tap Repair', name: 'Tap & Faucet Repair', price: 249, duration: 30, tags: ['tap', 'faucet'] },
  { category: 'Plumbing', subCategory: 'Pipe Installation', name: 'Pipe Installation & Repair', price: 799, duration: 90, tags: ['pipe', 'installation'] },
  { category: 'Plumbing', subCategory: 'Drain Cleaning', name: 'Drain & Pipe Cleaning', price: 499, duration: 60, tags: ['drain', 'cleaning'] },
  { category: 'Plumbing', subCategory: 'Water Heater', name: 'Water Heater Installation', price: 899, duration: 90, tags: ['water', 'heater'] },
  { category: 'Cleaning', subCategory: 'Deep Cleaning', name: 'Full Home Deep Cleaning (2 BHK)', price: 2499, duration: 180, tags: ['deep', 'cleaning', 'home'] },
  { category: 'Cleaning', subCategory: 'Bathroom Cleaning', name: 'Bathroom Deep Cleaning', price: 499, duration: 60, tags: ['bathroom', 'cleaning'] },
  { category: 'Cleaning', subCategory: 'Kitchen Cleaning', name: 'Kitchen Deep Cleaning', price: 699, duration: 90, tags: ['kitchen', 'cleaning'] },
  { category: 'Cleaning', subCategory: 'Sofa Cleaning', name: 'Sofa & Upholstery Cleaning', price: 799, duration: 60, tags: ['sofa', 'upholstery', 'cleaning'] },
  { category: 'Painting', subCategory: 'Interior Painting', name: 'Interior Wall Painting (1 Room)', price: 2999, duration: 180, tags: ['painting', 'interior'] },
  { category: 'Painting', subCategory: 'Exterior Painting', name: 'Exterior Wall Painting', price: 2499, duration: 180, tags: ['painting', 'exterior'] },
  { category: 'Painting', subCategory: 'Wood Polish', name: 'Furniture Wood Polishing', price: 1499, duration: 120, tags: ['wood', 'polish'] },
  { category: 'Painting', subCategory: 'Waterproofing', name: 'Wall Waterproofing', price: 1999, duration: 120, tags: ['waterproofing'] },
  { category: 'Pest Control', subCategory: 'General Pest Control', name: 'General Pest Control Treatment', price: 799, duration: 60, tags: ['pest', 'control'] },
  { category: 'Pest Control', subCategory: 'Termite Control', name: 'Termite Control Treatment', price: 1999, duration: 120, tags: ['termite', 'control'] },
  { category: 'Pest Control', subCategory: 'Mosquito Control', name: 'Mosquito Control Treatment', price: 599, duration: 45, tags: ['mosquito', 'control'] },
  { category: 'Pest Control', subCategory: 'Bed Bug Treatment', name: 'Bed Bug Treatment', price: 1499, duration: 90, tags: ['bedbug', 'treatment'] },
  { category: 'Home Appliances', subCategory: 'Washing Machine', name: 'Washing Machine Repair', price: 499, duration: 60, tags: ['washing', 'machine'] },
  { category: 'Home Appliances', subCategory: 'Microwave', name: 'Microwave Oven Repair', price: 449, duration: 45, tags: ['microwave', 'repair'] },
  { category: 'Home Appliances', subCategory: 'Water Purifier', name: 'Water Purifier Service', price: 399, duration: 45, tags: ['water', 'purifier'] },
  { category: 'Home Appliances', subCategory: 'Geyser', name: 'Geyser Repair & Installation', price: 599, duration: 60, tags: ['geyser', 'repair'] },
  { category: 'Carpentry', subCategory: 'Furniture Assembly', name: 'Furniture Assembly Service', price: 599, duration: 90, tags: ['furniture', 'assembly'] },
  { category: 'Carpentry', subCategory: 'Furniture Repair', name: 'Furniture Repair & Restoration', price: 899, duration: 120, tags: ['furniture', 'repair'] },
  { category: 'Carpentry', subCategory: 'Kitchen Cabinet', name: 'Kitchen Cabinet Installation', price: 1999, duration: 180, tags: ['cabinet', 'kitchen'] },
  { category: 'Carpentry', subCategory: 'Door Repair', name: 'Door Repair & Installation', price: 699, duration: 60, tags: ['door', 'repair'] },
];

const commonAddOns: { name: string; price: number; duration: number; description: string }[] = [
  { name: 'Weekend Booking', price: 199, duration: 0, description: 'Schedule service on Saturday or Sunday' },
  { name: 'Emergency Service', price: 399, duration: 0, description: 'Priority same-day service' },
  { name: 'Extra Worker', price: 499, duration: 0, description: 'Additional technician for faster service' },
  { name: 'Extended Warranty', price: 299, duration: 0, description: '30-day service warranty extension' },
  { name: 'Remote Area', price: 199, duration: 0, description: 'Service beyond city limits' },
];

const seed = async (): Promise<void> => {
  try {
    await prisma.$connect();
    logger.info('Connected to database for seeding');

    logger.info('Clearing existing data...');
    await prisma.bookingAddOn.deleteMany();
    await prisma.booking.deleteMany();
    await prisma.review.deleteMany();
    await prisma.payment.deleteMany();
    await prisma.invoice.deleteMany();
    await prisma.chat.deleteMany();
    await prisma.notification.deleteMany();
    await prisma.walletTransaction.deleteMany();
    await prisma.wishlist.deleteMany();
    await prisma.userSubscription.deleteMany();
    await prisma.activityLog.deleteMany();
    await prisma.attendance.deleteMany();
    await prisma.performance.deleteMany();
    await prisma.employeeDocument.deleteMany();
    await prisma.employee.deleteMany();
    await prisma.addOn.deleteMany();
    await prisma.service.deleteMany();
    await prisma.offer.deleteMany();
    await prisma.coupon.deleteMany();
    await prisma.subCategory.deleteMany();
    await prisma.blog.deleteMany();
    await prisma.faq.deleteMany();
    await prisma.testimonial.deleteMany();
    await prisma.contactMessage.deleteMany();
    await prisma.otp.deleteMany();
    await prisma.area.deleteMany();
    await prisma.zone.deleteMany();
    await prisma.subscriptionPlan.deleteMany();
    await prisma.user.deleteMany();
    await prisma.category.deleteMany();
    await prisma.setting.deleteMany();

    logger.info('Creating super admin...');
    const adminPassword = await hashPassword('admin123');
    const adminUser = await prisma.user.create({
      data: {
        name: 'Super Admin',
        email: 'admin@bastin.com',
        phone: '+919999999999',
        password: adminPassword,
        role: 'admin',
        isEmailVerified: true,
        isPhoneVerified: true,
        isActive: true,
      },
    });
    logger.info(`Super admin created: ${adminUser.email}`);

    logger.info('Creating sample customers...');
    const customerPassword = await hashPassword('password123');
    const customers = await prisma.user.createManyAndReturn({
      data: [
        { name: 'Rahul Sharma', email: 'rahul@example.com', phone: '+919876543210', password: customerPassword, role: 'customer' as const, isEmailVerified: true, isActive: true },
        { name: 'Priya Patel', email: 'priya@example.com', phone: '+919876543211', password: customerPassword, role: 'customer' as const, isEmailVerified: true, isActive: true },
        { name: 'Amit Singh', email: 'amit@example.com', phone: '+919876543212', password: customerPassword, role: 'customer' as const, isEmailVerified: true, isActive: true },
        { name: 'Sneha Gupta', email: 'sneha@example.com', phone: '+919876543213', password: customerPassword, role: 'customer' as const, isEmailVerified: true, isActive: true },
      ],
    });
    logger.info(`Created ${customers.length} customers`);

    logger.info('Creating staff users...');
    const staffUsers = await prisma.user.createManyAndReturn({
      data: [
        { name: 'Vikram Kumar', email: 'vikram@homepro.com', phone: '+919876543220', password: customerPassword, role: 'seller' as const, isEmailVerified: true, isActive: true },
        { name: 'Ravi Verma', email: 'ravi@homepro.com', phone: '+919876543221', password: customerPassword, role: 'seller' as const, isEmailVerified: true, isActive: true },
        { name: 'Suresh Reddy', email: 'suresh@homepro.com', phone: '+919876543222', password: customerPassword, role: 'seller' as const, isEmailVerified: true, isActive: true },
        { name: 'Deepak Joshi', email: 'deepak@homepro.com', phone: '+919876543223', password: customerPassword, role: 'seller' as const, isEmailVerified: true, isActive: true },
        { name: 'Anita Desai', email: 'anita@homepro.com', phone: '+919876543224', password: customerPassword, role: 'seller' as const, isEmailVerified: true, isActive: true },
      ],
    });
    logger.info(`Created ${staffUsers.length} staff users`);

    logger.info('Creating categories with subcategories...');
    const createdCategories = await Promise.all(
      categories.map((cat) =>
        prisma.category.create({
          data: {
            name: cat.name,
            slug: cat.slug,
            description: cat.description,
            icon: cat.icon,
            displayOrder: cat.displayOrder,
            subCategories: {
              create: cat.subCategories,
            },
          },
        })
      )
    );
    const categoryMap: Record<string, typeof createdCategories[number]> = {};
    createdCategories.forEach((cat) => {
      categoryMap[cat.name] = cat;
    });
    logger.info(`Created ${createdCategories.length} categories`);

    logger.info('Creating services...');
    const createdServices = await Promise.all(
      serviceTemplates.map((t) => {
        const cat = categoryMap[t.category];
        const addOns = commonAddOns.slice(0, 2 + Math.floor(Math.random() * 3));
        const slugSuffix = Date.now().toString(36);
        return prisma.service.create({
          data: {
            name: t.name,
            slug: `${t.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${slugSuffix}`,
            description: `Professional ${t.name.toLowerCase()} service by experienced technicians. Quality guaranteed.`,
            categoryId: cat.id,
            subCategory: t.subCategory,
            price: t.price,
            duration: t.duration,
            tags: JSON.stringify(t.tags),
            coverImage: '',
            images: JSON.stringify([]),
            features: JSON.stringify([
              'Professional & trained technicians',
              'Quality service guarantee',
              'Transparent pricing',
              'Same-day service available',
              '100% satisfaction guaranteed',
            ]),
            isActive: true,
            isPopular: Math.random() > 0.7,
            bookingCount: Math.floor(Math.random() * 500),
            addOns: {
              create: addOns,
            },
          },
        });
      })
    );
    logger.info(`Created ${createdServices.length} services`);

    logger.info('Creating employees...');
    const employeeData = [
      { user: staffUsers[0], role: 'technician', employeeId: 'EMP001', skills: ['AC Repair', 'Refrigeration', 'Electrical'], salary: { base: 25000, overtime: 2000, bonus: 3000, deductions: 1500, total: 28500 } },
      { user: staffUsers[1], role: 'technician', employeeId: 'EMP002', skills: ['Plumbing', 'Water Heater', 'Drain Cleaning'], salary: { base: 22000, overtime: 1500, bonus: 2500, deductions: 1200, total: 24800 } },
      { user: staffUsers[2], role: 'technician', employeeId: 'EMP003', skills: ['Cleaning', 'Deep Cleaning', 'Sofa Cleaning'], salary: { base: 18000, overtime: 1000, bonus: 2000, deductions: 1000, total: 20000 } },
      { user: staffUsers[3], role: 'technician', employeeId: 'EMP004', skills: ['Painting', 'Waterproofing', 'Wood Polish'], salary: { base: 24000, overtime: 2000, bonus: 3000, deductions: 1500, total: 27500 } },
      { user: staffUsers[4], role: 'supervisor', employeeId: 'EMP005', skills: ['Management', 'Quality Control', 'Customer Service'], salary: { base: 35000, overtime: 0, bonus: 5000, deductions: 2000, total: 38000 } },
    ];
    await prisma.employee.createMany({
      data: employeeData.map((e) => ({
        userId: e.user.id,
        role: e.role,
        employeeId: e.employeeId,
        skills: JSON.stringify(e.skills),
        salaryBase: e.salary.base,
        salaryOvertime: e.salary.overtime,
        salaryBonus: e.salary.bonus,
        salaryDeductions: e.salary.deductions,
        salaryTotal: e.salary.total,
        isAvailable: true,
        isActive: true,
        joiningDate: new Date('2024-01-01'),
      })),
    });
    const createdEmployees = await prisma.employee.findMany({ where: { userId: { in: staffUsers.map((u) => u.id) } } });
    logger.info(`Created ${createdEmployees.length} employees`);

    logger.info('Creating coupons...');
    const coupons = await Promise.all([
      prisma.coupon.create({
        data: {
          code: 'WELCOME50',
          description: 'Get 50% off on your first booking (up to ₹500)',
          discountType: 'percentage',
          discountValue: 50,
          maxDiscountAmount: 500,
          minOrderAmount: 199,
          startDate: new Date('2024-01-01'),
          endDate: new Date('2026-12-31'),
          usageLimit: 10000,
          usedCount: 0,
          perUserLimit: 1,
          isActive: true,
        },
      }),
      prisma.coupon.create({
        data: {
          code: 'SAVE100',
          description: 'Flat ₹100 off on orders above ₹999',
          discountType: 'fixed',
          discountValue: 100,
          minOrderAmount: 999,
          startDate: new Date('2024-01-01'),
          endDate: new Date('2026-12-31'),
          usageLimit: 5000,
          usedCount: 0,
          perUserLimit: 1,
          isActive: true,
        },
      }),
      prisma.coupon.create({
        data: {
          code: 'FESTIVE20',
          description: '20% off on all services this festive season',
          discountType: 'percentage',
          discountValue: 20,
          maxDiscountAmount: 1000,
          minOrderAmount: 499,
          startDate: new Date('2024-10-01'),
          endDate: new Date('2026-12-31'),
          usageLimit: 2000,
          usedCount: 0,
          perUserLimit: 2,
          isActive: true,
        },
      }),
      prisma.coupon.create({
        data: {
          code: 'CLEAN50',
          description: 'Flat 50% off on cleaning services',
          discountType: 'percentage',
          discountValue: 50,
          maxDiscountAmount: 750,
          minOrderAmount: 399,
          startDate: new Date('2024-01-01'),
          endDate: new Date('2026-12-31'),
          usageLimit: 1000,
          usedCount: 0,
          perUserLimit: 1,
          isActive: true,
          applicableCategories: {
            connect: [{ id: categoryMap['Cleaning'].id }],
          },
        },
      }),
      prisma.coupon.create({
        data: {
          code: 'PLUMB50',
          description: '₹50 off on plumbing services',
          discountType: 'fixed',
          discountValue: 50,
          minOrderAmount: 299,
          startDate: new Date('2024-01-01'),
          endDate: new Date('2026-12-31'),
          usageLimit: 500,
          usedCount: 0,
          perUserLimit: 1,
          isActive: true,
          applicableCategories: {
            connect: [{ id: categoryMap['Plumbing'].id }],
          },
        },
      }),
    ]);
    logger.info(`Created ${coupons.length} coupons`);

    logger.info('Creating settings...');
    await prisma.setting.createMany({
      data: [
        { key: 'app_name', value: 'HomeServices Pro', group: 'general', description: 'Application name', isPublic: true },
        { key: 'app_description', value: 'Your trusted home services platform', group: 'general', description: 'Application description', isPublic: true },
        { key: 'contact_email', value: 'support@homepro.com', group: 'contact', description: 'Support email address', isPublic: true },
        { key: 'contact_phone', value: '+91 1800-123-4567', group: 'contact', description: 'Support phone number', isPublic: true },
        { key: 'tax_rate', value: JSON.stringify(5), group: 'billing', description: 'Tax rate percentage', isPublic: false },
        { key: 'currency', value: 'INR', group: 'billing', description: 'Default currency', isPublic: true },
        { key: 'currency_symbol', value: '₹', group: 'billing', description: 'Currency symbol', isPublic: true },
        { key: 'cancellation_policy', value: 'Free cancellation up to 24 hours before the scheduled time.', group: 'policy', description: 'Cancellation policy', isPublic: true },
        { key: 'refund_policy', value: 'Full refund if cancelled 24+ hours before service. 50% refund for same-day cancellation.', group: 'policy', description: 'Refund policy', isPublic: true },
        { key: 'max_booking_days_advance', value: JSON.stringify(30), group: 'booking', description: 'Maximum days in advance for booking', isPublic: false },
        { key: 'min_booking_hours_before', value: JSON.stringify(2), group: 'booking', description: 'Minimum hours before service for booking', isPublic: false },
        { key: 'operating_hours_start', value: '08:00', group: 'operating', description: 'Daily operating start time', isPublic: true },
        { key: 'operating_hours_end', value: '20:00', group: 'operating', description: 'Daily operating end time', isPublic: true },
        { key: 'maintenance_mode', value: JSON.stringify(false), group: 'system', description: 'Enable maintenance mode', isPublic: false },
        { key: 'app_version', value: '1.0.0', group: 'system', description: 'Application version', isPublic: true },
      ],
    });
    const settingsCount = await prisma.setting.count();
    logger.info(`Created ${settingsCount} settings`);

    logger.info('');
    logger.info('===============================================');
    logger.info('  DATABASE SEEDED SUCCESSFULLY!');
    logger.info('===============================================');
    logger.info('  Admin Login: admin@bastin.com / admin123');
    logger.info('  Categories: 8');
    logger.info(`  Services: ${createdServices.length}`);
    logger.info(`  Employees: ${createdEmployees.length}`);
    logger.info(`  Coupons: ${coupons.length}`);
    logger.info(`  Settings: ${settingsCount}`);
    logger.info('===============================================');

    await prisma.$disconnect();
    logger.info('Database connection closed');
    process.exit(0);
  } catch (error: any) {
    logger.error(`Seed failed: ${error.message}`);
    process.exit(1);
  }
};

seed();