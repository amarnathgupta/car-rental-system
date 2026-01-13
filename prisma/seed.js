import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.js";

const connectionString = `${process.env.DATABASE_URL}`;

const adapter = new PrismaPg({
  connectionString,
  ssl: {
    rejectUnauthorized: false,
  },
});
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.car.createMany({
    data: [
      {
        name: "Honda City",
        type: "SEDAN",
        pricePerDay: 2500,
        vehicleNumber: "MH12AB1234",
      },
      {
        name: "Hyundai Creta",
        type: "SUV",
        pricePerDay: 3500,
        vehicleNumber: "DL01CD5678",
      },
      {
        name: "Maruti Swift",
        type: "HATCHBACK",
        pricePerDay: 1800,
        vehicleNumber: "KA05EF9012",
      },
    ],
    skipDuplicates: true,
  });

  console.log("✅ Cars seeded successfully");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
