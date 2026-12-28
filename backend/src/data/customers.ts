import type { Customer } from "../models/customer.js";

export const customers: Customer[] = [
  {
    customerNumber: "1001",
    name: "Alex Morgan",
    email: "alex@example.com",
    accountType: "Checking",
    status: "Active"
  },
  {
    customerNumber: "1002",
    name: "Sam Taylor",
    email: "sam@example.com",
    accountType: "Savings",
    status: "Active"
  },
  {
    customerNumber: "1003",
    name: "Jordan Lee",
    email: "jordan@example.com",
    accountType: "Checking",
    status: "Inactive"
  }
];
