interface Customer {
  customerNumber: string;
  name: string;
  isActive: boolean;
}

const customer: Customer = {
  customerNumber: "1001",
  name: "Alex Morgan",
  isActive: true
};

function getCustomerName(
  customer: Customer
): string {
  return customer.name;
}

console.log(getCustomerName(customer));