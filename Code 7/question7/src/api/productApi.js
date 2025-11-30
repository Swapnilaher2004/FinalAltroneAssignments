export async function fetchProducts() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Randomly throw error to simulate real network instability
      const shouldFail = Math.random() < 0.2;

      if (shouldFail) {
        reject(new Error("Network error: Unable to fetch products"));
        return;
      }

      const products = [
        { id: 1, name: "Laptop", price: 59900 },
        { id: 2, name: "Smartphone", price: 24999 },
        { id: 3, name: "Bluetooth Speaker", price: 4999 },
        { id: 4, name: "Mechanical Keyboard", price: 6999 },
      ];

      resolve(products);
    }, 1200); // slow network simulation
  });
}
