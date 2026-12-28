import { customers } from "../data/customers.js";
import type { Customer } from "../models/customer.js";

export function findCustomerByNumber(
  customerNumber: string
): Customer | undefined {

  return customers.find(
    customer => customer.customerNumber === customerNumber
  );
}

export function getAllCustomers(): Customer[] {
  return customers;
}

export function getActiveCustomers(): Customer[] {
  return customers.filter(
    customer => customer.status === "Active"
  );
}

export function getCustomerCount(): number {
  return customers.length;
}

export function getCustomerNames(): string[] {
  return customers.map(
    customer => customer.name
  );
}
