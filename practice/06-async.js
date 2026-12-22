function retrieveCustomer() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        customerNumber: "1001",
        name: "Alex Morgan"
      });
    }, 1000);
  });
}

async function main() {
  try {
    console.log("Retrieving customer...");

    const customer = await retrieveCustomer();

    console.log(customer);

  } catch (error) {
    console.log("An error occurred");
  }
}

main();

console.log("Application is running");