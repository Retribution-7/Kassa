import { LoyaltyLevel, PrismaClient, Unit } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient({
  datasourceUrl: process.env.DATABASE_URL,
});

async function main() {
  console.log("Seeding database...");

  // Clear existing data
  await prisma.transactionItem.deleteMany();
  await prisma.transaction.deleteMany();
  await prisma.weightIncident.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.loyaltyCard.deleteMany();
  await prisma.admin.deleteMany();

  // Categories
  const categories = await Promise.all([
    prisma.category.create({ data: { name: "Продукты", icon: "🍞" } }),
    prisma.category.create({ data: { name: "Напитки", icon: "🥤" } }),
    prisma.category.create({ data: { name: "Молочные", icon: "🥛" } }),
    prisma.category.create({ data: { name: "Мясо", icon: "🥩" } }),
    prisma.category.create({ data: { name: "Овощи и фрукты", icon: "🍎" } }),
    prisma.category.create({ data: { name: "Бакалея", icon: "🍝" } }),
    prisma.category.create({ data: { name: "Кондитерские", icon: "🍬" } }),
    prisma.category.create({ data: { name: "Заморозка", icon: "🧊" } }),
    prisma.category.create({ data: { name: "Хлеб", icon: "🥖" } }),
    prisma.category.create({
      data: { name: "Алкоголь", icon: "🍷", parentId: undefined },
    }),
  ]);

  const [
    catFood,
    catDrinks,
    catDairy,
    catMeat,
    catVeg,
    catBakery,
    catSweets,
    catFrozen,
    catBread,
    catAlcohol,
  ] = categories;

  // Sub-categories
  const subCategories = await Promise.all([
    prisma.category.create({ data: { name: "Соки", parentId: catDrinks.id } }),
    prisma.category.create({ data: { name: "Вода", parentId: catDrinks.id } }),
    prisma.category.create({ data: { name: "Сыры", parentId: catDairy.id } }),
    prisma.category.create({ data: { name: "Колбасы", parentId: catMeat.id } }),
  ]);

  // Products (50+)
  const products = [
    // Продукты
    {
      barcode: "4607001234567",
      name: "Хлеб Бородинский",
      price: 45.9,
      unit: Unit.PCS,
      weightGrams: 400,
      categoryId: catBread.id,
      inStock: true,
    },
    {
      barcode: "4607001234568",
      name: "Хлеб Белый",
      price: 38.5,
      unit: Unit.PCS,
      weightGrams: 350,
      categoryId: catBread.id,
      inStock: true,
    },
    {
      barcode: "4607001234569",
      name: "Батон Нарезной",
      price: 42.0,
      unit: Unit.PCS,
      weightGrams: 300,
      categoryId: catBread.id,
      inStock: true,
    },
    {
      barcode: "4607001234570",
      name: "Булочка с маком",
      price: 28.0,
      unit: Unit.PCS,
      weightGrams: 80,
      categoryId: catSweets.id,
      inStock: true,
    },

    // Молочные
    {
      barcode: "4607002234567",
      name: "Молоко 3.2%",
      price: 89.9,
      unit: Unit.PCS,
      weightGrams: 930,
      categoryId: catDairy.id,
      inStock: true,
    },
    {
      barcode: "4607002234568",
      name: "Кефир 2.5%",
      price: 75.0,
      unit: Unit.PCS,
      weightGrams: 930,
      categoryId: catDairy.id,
      inStock: true,
    },
    {
      barcode: "4607002234569",
      name: "Творог 5%",
      price: 120.0,
      unit: Unit.PCS,
      weightGrams: 200,
      categoryId: catDairy.id,
      inStock: true,
    },
    {
      barcode: "4607002234570",
      name: "Сметана 15%",
      price: 65.0,
      unit: Unit.PCS,
      weightGrams: 300,
      categoryId: catDairy.id,
      inStock: true,
    },
    {
      barcode: "4607002234571",
      name: "Сыр Российский",
      price: 450.0,
      unit: Unit.KG,
      weightGrams: 1000,
      categoryId: catDairy.id,
      inStock: true,
    },
    {
      barcode: "4607002234572",
      name: "Сыр Маасдам",
      price: 520.0,
      unit: Unit.KG,
      weightGrams: 1000,
      categoryId: catDairy.id,
      inStock: true,
    },
    {
      barcode: "4607002234573",
      name: "Масло сливочное 82.5%",
      price: 180.0,
      unit: Unit.PCS,
      weightGrams: 180,
      categoryId: catDairy.id,
      inStock: true,
    },
    {
      barcode: "4607002234574",
      name: "Йогурт клубника",
      price: 55.0,
      unit: Unit.PCS,
      weightGrams: 250,
      categoryId: catDairy.id,
      inStock: true,
    },

    // Мясо
    {
      barcode: "4607003234567",
      name: "Куриная грудка",
      price: 280.0,
      unit: Unit.KG,
      weightGrams: 1000,
      categoryId: catMeat.id,
      inStock: true,
    },
    {
      barcode: "4607003234568",
      name: "Фарш говяжий",
      price: 350.0,
      unit: Unit.KG,
      weightGrams: 1000,
      categoryId: catMeat.id,
      inStock: true,
    },
    {
      barcode: "4607003234569",
      name: "Сосиски молочные",
      price: 220.0,
      unit: Unit.KG,
      weightGrams: 500,
      categoryId: catMeat.id,
      inStock: true,
    },
    {
      barcode: "4607003234570",
      name: "Колбаса Докторская",
      price: 310.0,
      unit: Unit.KG,
      weightGrams: 500,
      categoryId: catMeat.id,
      inStock: true,
    },
    {
      barcode: "4607003234571",
      name: "Бекон",
      price: 380.0,
      unit: Unit.KG,
      weightGrams: 300,
      categoryId: catMeat.id,
      inStock: true,
    },
    {
      barcode: "4607003234572",
      name: "Котлеты куриные",
      price: 260.0,
      unit: Unit.KG,
      weightGrams: 600,
      categoryId: catMeat.id,
      inStock: true,
    },

    // Напитки
    {
      barcode: "4607004234567",
      name: "Сок апельсиновый",
      price: 85.0,
      unit: Unit.PCS,
      weightGrams: 1000,
      categoryId: catDrinks.id,
      inStock: true,
    },
    {
      barcode: "4607004234568",
      name: "Вода минеральная газ.",
      price: 45.0,
      unit: Unit.PCS,
      weightGrams: 500,
      categoryId: catDrinks.id,
      inStock: true,
    },
    {
      barcode: "4607004234569",
      name: "Кола 0.5л",
      price: 65.0,
      unit: Unit.PCS,
      weightGrams: 500,
      categoryId: catDrinks.id,
      inStock: true,
    },
    {
      barcode: "4607004234570",
      name: "Чай чёрный",
      price: 120.0,
      unit: Unit.PCS,
      weightGrams: 100,
      categoryId: catDrinks.id,
      inStock: true,
    },
    {
      barcode: "4607004234571",
      name: "Кофе молотый",
      price: 350.0,
      unit: Unit.PCS,
      weightGrams: 200,
      categoryId: catDrinks.id,
      inStock: true,
    },
    {
      barcode: "4607004234572",
      name: "Пиво светлое 0.5л",
      price: 75.0,
      unit: Unit.PCS,
      weightGrams: 500,
      categoryId: catAlcohol.id,
      ageRestrict: 18,
      inStock: true,
    },
    {
      barcode: "4607004234573",
      name: "Вино красное",
      price: 450.0,
      unit: Unit.PCS,
      weightGrams: 750,
      categoryId: catAlcohol.id,
      ageRestrict: 18,
      inStock: true,
    },

    // Овощи и фрукты
    {
      barcode: "4607005234567",
      name: "Яблоки Голден",
      price: 95.0,
      unit: Unit.KG,
      weightGrams: 1000,
      categoryId: catVeg.id,
      inStock: true,
    },
    {
      barcode: "4607005234568",
      name: "Бананы",
      price: 85.0,
      unit: Unit.KG,
      weightGrams: 1000,
      categoryId: catVeg.id,
      inStock: true,
    },
    {
      barcode: "4607005234569",
      name: "Помидоры",
      price: 150.0,
      unit: Unit.KG,
      weightGrams: 1000,
      categoryId: catVeg.id,
      inStock: true,
    },
    {
      barcode: "4607005234570",
      name: "Огурцы",
      price: 120.0,
      unit: Unit.KG,
      weightGrams: 1000,
      categoryId: catVeg.id,
      inStock: true,
    },
    {
      barcode: "4607005234571",
      name: "Морковь",
      price: 55.0,
      unit: Unit.KG,
      weightGrams: 1000,
      categoryId: catVeg.id,
      inStock: true,
    },
    {
      barcode: "4607005234572",
      name: "Картофель",
      price: 40.0,
      unit: Unit.KG,
      weightGrams: 1000,
      categoryId: catVeg.id,
      inStock: true,
    },
    {
      barcode: "4607005234573",
      name: "Лук репчатый",
      price: 35.0,
      unit: Unit.KG,
      weightGrams: 1000,
      categoryId: catVeg.id,
      inStock: true,
    },
    {
      barcode: "4607005234574",
      name: "Капуста белая",
      price: 30.0,
      unit: Unit.KG,
      weightGrams: 1000,
      categoryId: catVeg.id,
      inStock: true,
    },

    // Бакалея
    {
      barcode: "4607006234567",
      name: "Рис длиннозёрный",
      price: 95.0,
      unit: Unit.PCS,
      weightGrams: 900,
      categoryId: catBakery.id,
      inStock: true,
    },
    {
      barcode: "4607006234568",
      name: "Макароны спагетти",
      price: 65.0,
      unit: Unit.PCS,
      weightGrams: 500,
      categoryId: catBakery.id,
      inStock: true,
    },
    {
      barcode: "4607006234569",
      name: "Гречка",
      price: 85.0,
      unit: Unit.PCS,
      weightGrams: 800,
      categoryId: catBakery.id,
      inStock: true,
    },
    {
      barcode: "4607006234570",
      name: "Сахар белый",
      price: 55.0,
      unit: Unit.PCS,
      weightGrams: 1000,
      categoryId: catBakery.id,
      inStock: true,
    },
    {
      barcode: "4607006234571",
      name: "Мука пшеничная",
      price: 60.0,
      unit: Unit.PCS,
      weightGrams: 1000,
      categoryId: catBakery.id,
      inStock: true,
    },
    {
      barcode: "4607006234572",
      name: "Подсолнечное масло",
      price: 110.0,
      unit: Unit.PCS,
      weightGrams: 900,
      categoryId: catBakery.id,
      inStock: true,
    },
    {
      barcode: "4607006234573",
      name: "Готовый соус томатный",
      price: 75.0,
      unit: Unit.PCS,
      weightGrams: 340,
      categoryId: catBakery.id,
      inStock: true,
    },

    // Кондитерские
    {
      barcode: "4607007234567",
      name: "Шоколад молочный",
      price: 85.0,
      unit: Unit.PCS,
      weightGrams: 90,
      categoryId: catSweets.id,
      inStock: true,
    },
    {
      barcode: "4607007234568",
      name: "Печенье овсяное",
      price: 55.0,
      unit: Unit.PCS,
      weightGrams: 300,
      categoryId: catSweets.id,
      inStock: true,
    },
    {
      barcode: "4607007234569",
      name: "Конфеты ассорти",
      price: 350.0,
      unit: Unit.KG,
      weightGrams: 500,
      categoryId: catSweets.id,
      inStock: true,
    },
    {
      barcode: "4607007234570",
      name: "Торт Наполеон",
      price: 450.0,
      unit: Unit.PCS,
      weightGrams: 800,
      categoryId: catSweets.id,
      inStock: true,
    },
    {
      barcode: "4607007234571",
      name: "Мороженое пломбир",
      price: 120.0,
      unit: Unit.PCS,
      weightGrams: 100,
      categoryId: catSweets.id,
      inStock: true,
    },

    // Заморозка
    {
      barcode: "4607008234567",
      name: "Пельмени",
      price: 180.0,
      unit: Unit.KG,
      weightGrams: 500,
      categoryId: catFrozen.id,
      inStock: true,
    },
    {
      barcode: "4607008234568",
      name: "Вареники картофель",
      price: 150.0,
      unit: Unit.KG,
      weightGrams: 500,
      categoryId: catFrozen.id,
      inStock: true,
    },
    {
      barcode: "4607008234569",
      name: "Овощная смесь",
      price: 120.0,
      unit: Unit.KG,
      weightGrams: 400,
      categoryId: catFrozen.id,
      inStock: true,
    },
    {
      barcode: "4607008234570",
      name: "Котлеты замороженные",
      price: 200.0,
      unit: Unit.KG,
      weightGrams: 600,
      categoryId: catFrozen.id,
      inStock: true,
    },
  ];

  for (const p of products) {
    await prisma.product.create({ data: p });
  }
  console.log(`Created ${products.length} products`);

  // Admins
  const passwordHash = await bcrypt.hash("admin123", 10);
  const superAdminHash = await bcrypt.hash("super123", 10);

  await prisma.admin.create({
    data: {
      login: "admin",
      passwordHash,
      name: "Администратор",
      qrSecret: "admin-qr-secret-001",
      role: "admin",
    },
  });

  await prisma.admin.create({
    data: {
      login: "superadmin",
      passwordHash: superAdminHash,
      name: "Суперадмин",
      qrSecret: "superadmin-qr-secret-001",
      role: "superadmin",
    },
  });
  console.log("Created 2 admins");

  // Loyalty cards
  const loyaltyCards = [
    {
      cardNumber: "CARD-0001",
      phone: "+79001234567",
      name: "Иванов И.И.",
      bonusBalance: 150,
      level: LoyaltyLevel.BASIC,
      discount: 0,
    },
    {
      cardNumber: "CARD-0002",
      phone: "+79001234568",
      name: "Петров П.П.",
      bonusBalance: 2500,
      level: LoyaltyLevel.SILVER,
      discount: 3,
    },
    {
      cardNumber: "CARD-0003",
      phone: "+79001234569",
      name: "Сидоров С.С.",
      bonusBalance: 5500,
      level: LoyaltyLevel.GOLD,
      discount: 5,
    },
    {
      cardNumber: "CARD-0004",
      phone: "+79001234570",
      name: "Козлова А.В.",
      bonusBalance: 80,
      level: LoyaltyLevel.BASIC,
      discount: 0,
    },
    {
      cardNumber: "CARD-0005",
      phone: "+79001234571",
      name: "Новиков Д.М.",
      bonusBalance: 3200,
      level: LoyaltyLevel.SILVER,
      discount: 3,
    },
  ];

  for (const card of loyaltyCards) {
    await prisma.loyaltyCard.create({ data: card });
  }
  console.log(`Created ${loyaltyCards.length} loyalty cards`);

  console.log("Seeding completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
