const customer = {
  customerNumber: "1001",
  name: "Alex Morgan",
  accountType: "Checking",
  isActive: true
};


function getCustomerDetails(customer) {
  return `Customer: ${customer.name}`;
}
function getAccountStatus(customer) {
  if (customer.isActive) {
    return "Active";
  } else {
    return "Inactive";
  }
}

const customerDetails = getCustomerDetails(customer);
const accountStatus = getAccountStatus(customer);

console.log(customerDetails);
console.log(accountStatus);