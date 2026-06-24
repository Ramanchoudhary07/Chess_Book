import app from "./app.js";
import { prisma } from "./config/db.js";
import { config } from "dotenv";

config();

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await prisma.$connect();
    console.log("📦 Successfully connected to PostgreSQL via Prisma");

    const server = app.listen(PORT, () => {
      console.log(`🚀 Server is up and running on port ${PORT}`);
    });

    // Graceful shutdown handling
    process.on("SIGTERM", () => {
      console.log("SIGTERM signal received: closing HTTP server");
      server.close(async () => {
        await prisma.$disconnect();
        console.log("HTTP server closed and database disconnected");
      });
    });
  } catch (error) {
    console.error(
      "❌ Fatal Error: Failed to start server or connect to database",
    );
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  }
}

startServer();
