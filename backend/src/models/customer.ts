export interface Customer {
  customerNumber: string;
  name: string;
  email: string;
  accountType: "Checking" | "Savings";
  status: "Active" | "Inactive";
}
console.log("Customer model is working");