function fetchCustomer(): Promise<string> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("Alex Morgan");
    }, 1000);
  });
}

async function displayCustomer() {
  console.log("Fetching customer...");

  const name = await fetchCustomer();

  console.log(name);
}

displayCustomer();
console.log("Application continues running");