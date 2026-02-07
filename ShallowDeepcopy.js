// Hands-On 1: Shallow Copy (Controlled Mutation Use Case)
// -------------------------------------------------------
// 🧪 Given Data:

              const user = {
                id: 101,
                name: "Ravi",
                preferences: {
                  theme: "dark",
                  language: "en"
                }
              };

// 🎯 Task
//     1. Create a shallow copy of user

    const copiedUser = { ...user }; 

//     2. Change:
//           i. name in the copied object
//           ii. preferences.theme in the copied object
//           iii .Log both original and copied objects
//           iv. Observe what changes and what doesn’t

    copiedUser.name = "Anjali";
    copiedUser.preferences.theme = "light";

    console.log("Original User:", user);
    console.log("Copied User:", copiedUser);



// Hands-On 2: Deep Copy (Isolation & Safety Use Case)
// ---------------------------------------------------

// 🧪 Given Data:

                const order = {
                  orderId: "ORD1001",
                  customer: {
                    name: "Anita",
                    address: {
                      city: "Hyderabad",
                      pincode: 500085
                    }
                  },
                  items: [
                    { product: "Laptop", price: 70000 }
                  ]
                };

// 🎯 Task:
//       1. Create a deep copy of order

    const deepCopiedOrder = JSON.parse(JSON.stringify(order));

//       2. Modify in copied object:
//             i. customer.address.city
//             ii. items[0].price
//             iii. Verify original object remains unchanged

    deepCopiedOrder.customer.address.city = "Bangalore";
    deepCopiedOrder.items[0].price = 65000; 
    console.log("Original Order:", order);
    console.log("Deep Copied Order:", deepCopiedOrder);
        