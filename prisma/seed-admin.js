const bcrypt = require("bcryptjs");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  // ─── Founder / Super Admin ─────────────────────────────────
  const founderHash = await bcrypt.hash("Niftech@2024!", 12);
  const founder = await prisma.user.upsert({
    where: { email: "alhassankoroma54@gmail.com" },
    update: { role: "SUPER_ADMIN", password: founderHash },
    create: {
      email: "alhassankoroma54@gmail.com",
      name: "Engr. Alhassan Koroma",
      password: founderHash,
      role: "SUPER_ADMIN",
      company: "NIFTECH",
    },
  });
  console.log("Founder SUPER_ADMIN created:", founder.email);

  // ─── General Admin ─────────────────────────────────────────
  const adminHash = await bcrypt.hash("Admin123!", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@niftech.com" },
    update: {},
    create: {
      email: "admin@niftech.com",
      name: "NIFTECH Admin",
      password: adminHash,
      role: "ADMIN",
      company: "NIFTECH",
    },
  });
  console.log("Admin user created:", admin.email);

  // ─── Demo Client ───────────────────────────────────────────
  const client = await prisma.user.upsert({
    where: { email: "client@example.com" },
    update: {},
    create: {
      email: "client@example.com",
      name: "Demo Client",
      password: await bcrypt.hash("Client123!", 12),
      role: "CLIENT",
      company: "Example Corp",
    },
  });
  console.log("Demo client created:", client.email);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
