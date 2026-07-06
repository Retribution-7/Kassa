import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const categories = [
  { name: "Молочные продукты", icon: "🥛" },
  { name: "Хлеб и выпечка", icon: "🍞" },
  { name: "Мясо и птица", icon: "🥩" },
  { name: "Рыба", icon: "🐟" },
  { name: "Овощи", icon: "🥬" },
  { name: "Фрукты", icon: "🍎" },
  { name: "Напитки", icon: "🥤" },
  { name: "Сладости", icon: "🍫" },
  { name: "Бакалея", icon: "🫘" },
  { name: "Замороженные продукты", icon: "🧊" },
];

const products = [
  // Молочные продукты
  { name: "Молоко 2.5% 1л", barcode: "4607001234567", price: 89.9, weightGrams: 1030, unit: "шт", categoryId: 0 },
  { name: "Кефир 2.5% 1л", barcode: "4607001234568", price: 94.9, weightGrams: 1020, unit: "шт", categoryId: 0 },
  { name: "Сметана 15% 200г", barcode: "4607001234569", price: 67.9, weightGrams: 210, unit: "шт", categoryId: 0 },
  { name: "Творог 5% 200г", barcode: "4607001234570", price: 89.9, weightGrams: 200, unit: "шт", categoryId: 0 },
  { name: "Йогурт натуральный 250г", barcode: "4607001234571", price: 59.9, weightGrams: 260, unit: "шт", categoryId: 0 },
  { name: "Сыр Российский 1кг", barcode: "4607001234572", price: 520.0, weightGrams: 1000, unit: "шт", categoryId: 0 },
  { name: "Масло сливочное 82.5% 180г", barcode: "4607001234573", price: 149.9, weightGrams: 180, unit: "шт", categoryId: 0 },
  { name: "Сливки 10% 200мл", barcode: "4607001234574", price: 79.9, weightGrams: 210, unit: "шт", categoryId: 0 },

  // Хлеб и выпечка
  { name: "Хлеб Бородинский 400г", barcode: "4607002234567", price: 54.9, weightGrams: 400, unit: "шт", categoryId: 1 },
  { name: "Хлеб Белый 350г", barcode: "4607002234568", price: 49.9, weightGrams: 350, unit: "шт", categoryId: 1 },
  { name: "Батон Нарезной 300г", barcode: "4607002234569", price: 44.9, weightGrams: 300, unit: "шт", categoryId: 1 },
  { name: "Булочка с маком 80г", barcode: "4607002234570", price: 39.9, weightGrams: 80, unit: "шт", categoryId: 1 },
  { name: "Лаваш тонкий 250г", barcode: "4607002234571", price: 59.9, weightGrams: 250, unit: "шт", categoryId: 1 },

  // Мясо и птица
  { name: "Грудка куриная 1кг", barcode: "4607003234567", price: 299.9, weightGrams: 1000, unit: "шт", categoryId: 2 },
  { name: "Бёдра куриные 1кг", barcode: "4607003234568", price: 219.9, weightGrams: 1000, unit: "шт", categoryId: 2 },
  { name: "Фарш говяжий 500г", barcode: "4607003234569", price: 349.9, weightGrams: 500, unit: "шт", categoryId: 2 },
  { name: "Стейк говяжий 300г", barcode: "4607003234570", price: 599.9, weightGrams: 300, unit: "шт", categoryId: 2 },
  { name: "Сосиски молочные 350г", barcode: "4607003234571", price: 189.9, weightGrams: 360, unit: "шт", categoryId: 2 },
  { name: "Колбаса Докторская 400г", barcode: "4607003234572", price: 249.9, weightGrams: 400, unit: "шт", categoryId: 2 },

  // Рыба
  { name: "Филе трески 400г", barcode: "4607004234567", price: 329.9, weightGrams: 400, unit: "шт", categoryId: 3 },
  { name: "Сёмга стейк 250г", barcode: "4607004234568", price: 699.9, weightGrams: 250, unit: "шт", categoryId: 3 },
  { name: "Килька в томате 250г", barcode: "4607004234569", price: 129.9, weightGrams: 260, unit: "шт", categoryId: 3 },
  { name: "Креветки очищенные 200г", barcode: "4607004234570", price: 449.9, weightGrams: 200, unit: "шт", categoryId: 3 },

  // Овощи
  { name: "Картофель 1кг", barcode: "4607005234567", price: 39.9, weightGrams: 1000, unit: "шт", categoryId: 4 },
  { name: "Морковь 1кг", barcode: "4607005234568", price: 44.9, weightGrams: 1000, unit: "шт", categoryId: 4 },
  { name: "Лук репчатый 1кг", barcode: "4607005234569", price: 34.9, weightGrams: 1000, unit: "шт", categoryId: 4 },
  { name: "Помидоры 1кг", barcode: "4607005234570", price: 149.9, weightGrams: 1000, unit: "шт", categoryId: 4 },
  { name: "Огурцы 1кг", barcode: "4607005234571", price: 129.9, weightGrams: 1000, unit: "шт", categoryId: 4 },
  { name: "Капуста белокочанная 1кг", barcode: "4607005234572", price: 29.9, weightGrams: 1000, unit: "шт", categoryId: 4 },
  { name: "Перец болгарский 1кг", barcode: "4607005234573", price: 199.9, weightGrams: 1000, unit: "шт", categoryId: 4 },

  // Фрукты
  { name: "Яблоки Гала 1кг", barcode: "4607006234567", price: 99.9, weightGrams: 1000, unit: "шт", categoryId: 5 },
  { name: "Бананы 1кг", barcode: "4607006234568", price: 89.9, weightGrams: 1000, unit: "шт", categoryId: 5 },
  { name: "Апельсины 1кг", barcode: "4607006234569", price: 119.9, weightGrams: 1000, unit: "шт", categoryId: 5 },
  { name: "Виноград киш-миш 1кг", barcode: "4607006234570", price: 179.9, weightGrams: 1000, unit: "шт", categoryId: 5 },
  { name: "Лимон 1шт", barcode: "4607006234571", price: 69.9, weightGrams: 120, unit: "шт", categoryId: 5 },

  // Напитки
  { name: "Вода минеральная 1.5л", barcode: "4607007234567", price: 59.9, weightGrams: 1550, unit: "шт", categoryId: 6 },
  { name: "Сок яблочный 1л", barcode: "4607007234568", price: 119.9, weightGrams: 1050, unit: "шт", categoryId: 6 },
  { name: "Кола 0.5л", barcode: "4607007234569", price: 89.9, weightGrams: 520, unit: "шт", categoryId: 6 },
  { name: "Чай чёрный 100пак", barcode: "4607007234570", price: 189.9, weightGrams: 150, unit: "шт", categoryId: 6 },
  { name: "Кофе молотый 250г", barcode: "4607007234571", price: 349.9, weightGrams: 260, unit: "шт", categoryId: 6 },

  // Сладости
  { name: "Шоколад молочный 90г", barcode: "4607008234567", price: 89.9, weightGrams: 95, unit: "шт", categoryId: 7 },
  { name: "Печенье Овсяное 300г", barcode: "4607008234568", price: 79.9, weightGrams: 310, unit: "шт", categoryId: 7 },
  { name: "Конфеты Медовые 200г", barcode: "4607008234569", price: 149.9, weightGrams: 210, unit: "шт", categoryId: 7 },
  { name: "Торт Наполеон 500г", barcode: "4607008234570", price: 399.9, weightGrams: 520, unit: "шт", categoryId: 7 },
  { name: "Мороженое Пломбир 100г", barcode: "4607008234571", price: 79.9, weightGrams: 100, unit: "шт", categoryId: 7 },

  // Бакалея
  { name: "Рис длиннозёрный 1кг", barcode: "4607009234567", price: 89.9, weightGrams: 1000, unit: "шт", categoryId: 8 },
  { name: "Макароны.spaghetti 500г", barcode: "4607009234568", price: 69.9, weightGrams: 510, unit: "шт", categoryId: 8 },
  { name: "Мука пшеничная 1кг", barcode: "4607009234569", price: 59.9, weightGrams: 1000, unit: "шт", categoryId: 8 },
  { name: "Сахар 1кг", barcode: "4607009234570", price: 64.9, weightGrams: 1000, unit: "шт", categoryId: 8 },
  { name: "Подсолнечное масло 1л", barcode: "4607009234571", price: 129.9, weightGrams: 920, unit: "шт", categoryId: 8 },
  { name: "Гречка 800г", barcode: "4607009234572", price: 99.9, weightGrams: 800, unit: "шт", categoryId: 8 },
  { name: "Крупа пшённая 800г", barcode: "4607009234573", price: 69.9, weightGrams: 800, unit: "шт", categoryId: 8 },

  // Замороженные продукты
  { name: "Пельмени 1кг", barcode: "4607010234567", price: 249.9, weightGrams: 1000, unit: "шт", categoryId: 9 },
  { name: "Вареники с картошкой 500г", barcode: "4607010234568", price: 179.9, weightGrams: 500, unit: "шт", categoryId: 9 },
  { name: "Овощная смесь 450г", barcode: "4607010234569", price: 129.9, weightGrams: 460, unit: "шт", categoryId: 9 },
  { name: "Пицца замороженная 350г", barcode: "4607010234570", price: 299.9, weightGrams: 360, unit: "шт", categoryId: 9 },
];

const admins = [
  { login: "admin", name: "Администратор", role: "admin" },
  { login: "superadmin", name: "Главный администратор", role: "superadmin" },
];

async function main() {
  console.log("Seeding database...");

  // Очистка
  await prisma.transactionItem.deleteMany();
  await prisma.transaction.deleteMany();
  await prisma.weightIncident.deleteMany();
  await prisma.loyaltyCard.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.admin.deleteMany();

  // Создание категорий
  const createdCategories = [];
  for (const cat of categories) {
    const created = await prisma.category.create({
      data: { name: cat.name, icon: cat.icon },
    });
    createdCategories.push(created);
  }
  console.log(`Created ${createdCategories.length} categories`);

  // Создание товаров
  let productCount = 0;
  for (const product of products) {
    await prisma.product.create({
      data: {
        name: product.name,
        barcode: product.barcode,
        price: product.price,
        weightGrams: product.weightGrams,
        unit: product.unit,
        categoryId: createdCategories[product.categoryId].id,
      },
    });
    productCount++;
  }
  console.log(`Created ${productCount} products`);

  // Создание администраторов
  const bcrypt = await import("bcryptjs");
  for (const admin of admins) {
    const passwordHash = await bcrypt.hash("admin123", 12);
    const qrSecret = crypto.randomUUID();
    await prisma.admin.create({
      data: {
        login: admin.login,
        name: admin.name,
        role: admin.role,
        passwordHash,
        qrSecret,
      },
    });
  }
  console.log(`Created ${admins.length} admins`);

  // Создание тестовых карт лояльности
  const loyaltyCards = [
    { cardNumber: "LOYALTY-001", name: "Иванов Иван", phone: "+79001234567", bonusBalance: 150, level: "silver", discount: 3 },
    { cardNumber: "LOYALTY-002", name: "Петрова Мария", phone: "+79007654321", bonusBalance: 320, level: "gold", discount: 5 },
    { cardNumber: "LOYALTY-003", name: "Сидоров Алексей", phone: "+79009876543", bonusBalance: 50, level: "basic", discount: 0 },
  ];

  for (const card of loyaltyCards) {
    await prisma.loyaltyCard.create({ data: card });
  }
  console.log(`Created ${loyaltyCards.length} loyalty cards`);

  console.log("Seed completed!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
