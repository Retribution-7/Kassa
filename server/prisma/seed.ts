import { PrismaPg } from "@prisma/adapter-pg";
import { LoyaltyLevel, PrismaClient, Unit } from "@prisma/client";
import bcrypt from "bcryptjs";
import "dotenv/config";
import { randomUUID } from "node:crypto";

const url = process.env.DATABASE_URL;
const adapter = new PrismaPg({ connectionString: url });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding database...");

  // Очищаем таблицы в правильном порядке (с учётом FK)
  await prisma.transactionItem.deleteMany();
  await prisma.transaction.deleteMany();
  await prisma.weightIncident.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.loyaltyCard.deleteMany();
  await prisma.admin.deleteMany();

  // ═══════════════════════════════════════════
  // АДМИНЫ
  // ═══════════════════════════════════════════
  const admins = await Promise.all([
    prisma.admin.create({
      data: {
        login: "superadmin",
        passwordHash: await bcrypt.hash("super123", 12),
        name: "Суперадмин",
        role: "superadmin",
        qrSecret: randomUUID(),
      },
    }),
    prisma.admin.create({
      data: {
        login: "admin",
        passwordHash: await bcrypt.hash("admin123", 12),
        name: "Администратор",
        role: "admin",
        qrSecret: randomUUID(),
      },
    }),
  ]);
  console.log(`Created ${admins.length} admins`);

  // ═══════════════════════════════════════════
  // КАТЕГОРИИ
  // ═══════════════════════════════════════════
  const catDairy = await prisma.category.create({
    data: { name: "Молочные", icon: "🥛" },
  });
  const catBread = await prisma.category.create({
    data: { name: "Хлеб", icon: "🥖" },
  });
  const catMeat = await prisma.category.create({
    data: { name: "Мясо", icon: "🥩" },
  });
  const catVeg = await prisma.category.create({
    data: { name: "Овощи и фрукты", icon: "🍎" },
  });
  const catDrinks = await prisma.category.create({
    data: { name: "Напитки", icon: "🥤" },
  });
  const catBakery = await prisma.category.create({
    data: { name: "Бакалея", icon: "🍝" },
  });
  const catSweets = await prisma.category.create({
    data: { name: "Кондитерские", icon: "🍬" },
  });
  const catFrozen = await prisma.category.create({
    data: { name: "Заморозка", icon: "🧊" },
  });

  // Подкатегории
  await prisma.category.create({
    data: { name: "Соки", icon: "🧃", parentId: catDrinks.id },
  });
  await prisma.category.create({
    data: { name: "Сыры", icon: "🧀", parentId: catDairy.id },
  });
  await prisma.category.create({
    data: { name: "Колбасы", icon: "🌭", parentId: catMeat.id },
  });

  const categories = [
    catDairy,
    catBread,
    catMeat,
    catVeg,
    catDrinks,
    catBakery,
    catSweets,
    catFrozen,
  ];
  console.log(`Created ${categories.length} categories + subcategories`);

  // ═══════════════════════════════════════════
  // ТОВАРЫ
  // ═══════════════════════════════════════════
  const products = [
    // Молочные
    {
      barcode: "4607001000001",
      name: "Молоко 3.2% 1л",
      price: 89.9,
      unit: Unit.PCS,
      weightGrams: 1030,
      categoryId: catDairy.id,
    },
    {
      barcode: "4607001000002",
      name: "Кефир 2.5% 1л",
      price: 75.0,
      unit: Unit.PCS,
      weightGrams: 1030,
      categoryId: catDairy.id,
    },
    {
      barcode: "4607001000003",
      name: "Творог 5% 200г",
      price: 120.0,
      unit: Unit.PCS,
      weightGrams: 200,
      categoryId: catDairy.id,
    },
    {
      barcode: "4607001000004",
      name: "Сметана 15% 300г",
      price: 65.0,
      unit: Unit.PCS,
      weightGrams: 300,
      categoryId: catDairy.id,
    },
    {
      barcode: "4607001000005",
      name: "Сыр Российский",
      price: 450.0,
      unit: Unit.KG,
      weightGrams: 0,
      categoryId: catDairy.id,
    },
    {
      barcode: "4607001000006",
      name: "Сыр Маасдам",
      price: 520.0,
      unit: Unit.KG,
      weightGrams: 0,
      categoryId: catDairy.id,
    },
    {
      barcode: "4607001000007",
      name: "Масло сливочное 82.5%",
      price: 180.0,
      unit: Unit.PCS,
      weightGrams: 180,
      categoryId: catDairy.id,
    },
    {
      barcode: "4607001000008",
      name: "Йогурт клубника 250г",
      price: 55.0,
      unit: Unit.PCS,
      weightGrams: 250,
      categoryId: catDairy.id,
    },

    // Хлеб
    {
      barcode: "4607002000001",
      name: "Хлеб Бородинский",
      price: 45.9,
      unit: Unit.PCS,
      weightGrams: 400,
      categoryId: catBread.id,
    },
    {
      barcode: "4607002000002",
      name: "Хлеб Белый",
      price: 38.5,
      unit: Unit.PCS,
      weightGrams: 350,
      categoryId: catBread.id,
    },
    {
      barcode: "4607002000003",
      name: "Батон Нарезной",
      price: 42.0,
      unit: Unit.PCS,
      weightGrams: 300,
      categoryId: catBread.id,
    },
    {
      barcode: "4607002000004",
      name: "Булочка с маком",
      price: 28.0,
      unit: Unit.PCS,
      weightGrams: 80,
      categoryId: catBread.id,
    },

    // Мясо
    {
      barcode: "4607003000001",
      name: "Куриная грудка",
      price: 280.0,
      unit: Unit.KG,
      weightGrams: 0,
      categoryId: catMeat.id,
    },
    {
      barcode: "4607003000002",
      name: "Фарш говяжий",
      price: 350.0,
      unit: Unit.KG,
      weightGrams: 0,
      categoryId: catMeat.id,
    },
    {
      barcode: "4607003000003",
      name: "Сосиски молочные",
      price: 220.0,
      unit: Unit.KG,
      weightGrams: 0,
      categoryId: catMeat.id,
    },
    {
      barcode: "4607003000004",
      name: "Колбаса Докторская",
      price: 310.0,
      unit: Unit.KG,
      weightGrams: 0,
      categoryId: catMeat.id,
    },
    {
      barcode: "4607003000005",
      name: "Бекон",
      price: 380.0,
      unit: Unit.KG,
      weightGrams: 0,
      categoryId: catMeat.id,
    },

    // Овощи и фрукты
    {
      barcode: "4607004000001",
      name: "Яблоки Голден",
      price: 95.0,
      unit: Unit.KG,
      weightGrams: 0,
      categoryId: catVeg.id,
    },
    {
      barcode: "4607004000002",
      name: "Бананы",
      price: 85.0,
      unit: Unit.KG,
      weightGrams: 0,
      categoryId: catVeg.id,
    },
    {
      barcode: "4607004000003",
      name: "Помидоры",
      price: 150.0,
      unit: Unit.KG,
      weightGrams: 0,
      categoryId: catVeg.id,
    },
    {
      barcode: "4607004000004",
      name: "Огурцы",
      price: 120.0,
      unit: Unit.KG,
      weightGrams: 0,
      categoryId: catVeg.id,
    },
    {
      barcode: "4607004000005",
      name: "Морковь",
      price: 55.0,
      unit: Unit.KG,
      weightGrams: 0,
      categoryId: catVeg.id,
    },
    {
      barcode: "4607004000006",
      name: "Картофель",
      price: 40.0,
      unit: Unit.KG,
      weightGrams: 0,
      categoryId: catVeg.id,
    },
    {
      barcode: "4607004000007",
      name: "Лук репчатый",
      price: 35.0,
      unit: Unit.KG,
      weightGrams: 0,
      categoryId: catVeg.id,
    },
    {
      barcode: "4607004000008",
      name: "Капуста белая",
      price: 30.0,
      unit: Unit.KG,
      weightGrams: 0,
      categoryId: catVeg.id,
    },

    // Напитки
    {
      barcode: "4607005000001",
      name: "Сок апельсиновый 1л",
      price: 85.0,
      unit: Unit.PCS,
      weightGrams: 1000,
      categoryId: catDrinks.id,
    },
    {
      barcode: "4607005000002",
      name: "Вода минеральная газ. 0.5л",
      price: 45.0,
      unit: Unit.PCS,
      weightGrams: 500,
      categoryId: catDrinks.id,
    },
    {
      barcode: "4607005000003",
      name: "Кола 0.5л",
      price: 65.0,
      unit: Unit.PCS,
      weightGrams: 500,
      categoryId: catDrinks.id,
    },
    {
      barcode: "4607005000004",
      name: "Чай чёрный 100г",
      price: 120.0,
      unit: Unit.PCS,
      weightGrams: 100,
      categoryId: catDrinks.id,
    },
    {
      barcode: "4607005000005",
      name: "Кофе молотый 200г",
      price: 350.0,
      unit: Unit.PCS,
      weightGrams: 200,
      categoryId: catDrinks.id,
    },

    // Бакалея
    {
      barcode: "4607006000001",
      name: "Рис длиннозёрный 900г",
      price: 95.0,
      unit: Unit.PCS,
      weightGrams: 900,
      categoryId: catBakery.id,
    },
    {
      barcode: "4607006000002",
      name: "Макароны спагетти 500г",
      price: 65.0,
      unit: Unit.PCS,
      weightGrams: 500,
      categoryId: catBakery.id,
    },
    {
      barcode: "4607006000003",
      name: "Гречка 800г",
      price: 85.0,
      unit: Unit.PCS,
      weightGrams: 800,
      categoryId: catBakery.id,
    },
    {
      barcode: "4607006000004",
      name: "Сахар белый 1кг",
      price: 55.0,
      unit: Unit.PCS,
      weightGrams: 1000,
      categoryId: catBakery.id,
    },
    {
      barcode: "4607006000005",
      name: "Мука пшеничная 1кг",
      price: 60.0,
      unit: Unit.PCS,
      weightGrams: 1000,
      categoryId: catBakery.id,
    },
    {
      barcode: "4607006000006",
      name: "Подсолнечное масло 900мл",
      price: 110.0,
      unit: Unit.PCS,
      weightGrams: 900,
      categoryId: catBakery.id,
    },

    // Кондитерские
    {
      barcode: "4607007000001",
      name: "Шоколад молочный 90г",
      price: 85.0,
      unit: Unit.PCS,
      weightGrams: 90,
      categoryId: catSweets.id,
    },
    {
      barcode: "4607007000002",
      name: "Печенье овсяное 300г",
      price: 55.0,
      unit: Unit.PCS,
      weightGrams: 300,
      categoryId: catSweets.id,
    },
    {
      barcode: "4607007000003",
      name: "Конфеты ассорти",
      price: 350.0,
      unit: Unit.KG,
      weightGrams: 0,
      categoryId: catSweets.id,
    },
    {
      barcode: "4607007000004",
      name: "Торт Наполеон 800г",
      price: 450.0,
      unit: Unit.PCS,
      weightGrams: 800,
      categoryId: catSweets.id,
    },
    {
      barcode: "4607007000005",
      name: "Мороженое пломбир 100г",
      price: 120.0,
      unit: Unit.PCS,
      weightGrams: 100,
      categoryId: catSweets.id,
    },

    // Заморозка
    {
      barcode: "4607008000001",
      name: "Пельмени",
      price: 180.0,
      unit: Unit.KG,
      weightGrams: 0,
      categoryId: catFrozen.id,
    },
    {
      barcode: "4607008000002",
      name: "Вареники картофель",
      price: 150.0,
      unit: Unit.KG,
      weightGrams: 0,
      categoryId: catFrozen.id,
    },
    {
      barcode: "4607008000003",
      name: "Овощная смесь",
      price: 120.0,
      unit: Unit.KG,
      weightGrams: 0,
      categoryId: catFrozen.id,
    },
    {
      barcode: "4607008000004",
      name: "Котлеты замороженные",
      price: 200.0,
      unit: Unit.KG,
      weightGrams: 0,
      categoryId: catFrozen.id,
    },
  ];

  for (const p of products) {
    await prisma.product.create({ data: p });
  }
  console.log(`Created ${products.length} products`);

  // ═══════════════════════════════════════════
  // КАРТЫ ЛОЯЛЬНОСТИ
  // ═══════════════════════════════════════════
  const loyaltyCards = [
    {
      cardNumber: "CARD-0001",
      phone: "+79001234567",
      name: "Иванов И.И.",
      bonusBalance: 150,
      totalEarned: 150,
      level: LoyaltyLevel.BASIC,
      discount: 0,
    },
    {
      cardNumber: "CARD-0002",
      phone: "+79001234568",
      name: "Петров П.П.",
      bonusBalance: 2500,
      totalEarned: 2500,
      level: LoyaltyLevel.SILVER,
      discount: 3,
    },
    {
      cardNumber: "CARD-0003",
      phone: "+79001234569",
      name: "Сидоров С.С.",
      bonusBalance: 5500,
      totalEarned: 5500,
      level: LoyaltyLevel.GOLD,
      discount: 5,
    },
    {
      cardNumber: "CARD-0004",
      phone: "+79001234570",
      name: "Козлова А.В.",
      bonusBalance: 80,
      totalEarned: 80,
      level: LoyaltyLevel.BASIC,
      discount: 0,
    },
    {
      cardNumber: "CARD-0005",
      phone: "+79001234571",
      name: "Новиков Д.М.",
      bonusBalance: 500,
      totalEarned: 3200,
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
