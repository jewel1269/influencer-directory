import { PrismaClient } from "@prisma/client";
import { faker } from '@faker-js/faker';

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding users...");
  // Create Admin and Viewer
  await prisma.user.createMany({
    data: [
      { email: "admin@example.com", passwordHash: "Admin123!", role: "admin" },
      { email: "viewer@example.com", passwordHash: "Viewer123!", role: "viewer" },
    ],
  });

  console.log("Seeding 2000 influencers...");
  const platforms = ["instagram", "tiktok", "youtube", "x"];
  const countries = ["US", "BD", "IN", "UK", "CA"];
  const categories = ["tech", "fashion", "food", "travel", "gaming"];

  const influencers = Array.from({ length: 2000 }, () => ({
    name: faker.person.fullName(),
    platform: faker.helpers.arrayElement(platforms),
    username: faker.internet.userName() + faker.string.alphanumeric(3),
    followers: faker.number.int({ min: 1000, max: 1000000 }),
    engagementRate: parseFloat(faker.number.float({ min: 0.1, max: 10, precision: 0.01 }).toFixed(2)),
    country: faker.helpers.arrayElement(countries),
    categories: faker.helpers.arrayElements(categories, { min: 1, max: 3 }),
    email: faker.internet.email(),
  }));

  // Prisma createMany in batches (avoid huge query)
  for (let i = 0; i < influencers.length; i += 500) {
    await prisma.influencer.createMany({
      data: influencers.slice(i, i + 500),
    });
  }

  console.log("Seeding finished!");
}

main()
  .catch((e) => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });
