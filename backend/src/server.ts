import Fastify from "fastify";

const app = Fastify({
  logger: true
});

app.get("/health", async () => {
  return {
    status: "UP",
    application: "BankHub"
  };
});

app.get("/welcome", async () => {
  return {
    message: "Welcome to BankHub"
  };
});

app.get("/version", async () => {
  return {
    application: "BankHub",
    version: "1.0.0"
  };
});

async function start() {
  try {
    await app.listen({
      port: 3000,
      host: "127.0.0.1"
    });
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
}
import { customerRoutes } from "./routes/customer.routes.js";

// After creating app and before start()
app.register(customerRoutes);



start();