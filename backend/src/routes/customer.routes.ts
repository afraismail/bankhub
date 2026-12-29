import type { FastifyInstance } from "fastify";

import {
  findCustomerByNumber,
  getAllCustomers
} from "../services/customer.service.js";

interface CustomerParams {
  customerNumber: string;
}

export async function customerRoutes(
  app: FastifyInstance
) {

  app.get("/customers", async () => {
    return getAllCustomers();
  });

  app.get<{ Params: CustomerParams }>(
    "/customers/:customerNumber",
    async (request, reply) => {

      const { customerNumber } = request.params;

      const customer = findCustomerByNumber(
        customerNumber
      );

      if (!customer) {
        return reply.code(404).send({
          message: "Customer not found"
        });
      }

      return reply.code(200).send(customer);
    }
  );
}