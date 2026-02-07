// HANDS-ON 1
// ----------
// Test data:
const users = [
  { id: 1, name: "Ravi", role: "student", active: true },
  { id: 2, name: "Anil", role: "admin", active: false },
  { id: 3, name: "Suman", role: "student", active: true }
];

// Operations:
// 1. Get only active users
let activeUsers = users.filter(user => user.active);
console.log("Active Users:", activeUsers);

// 2. Extract only names of active users
let activeUserNames = activeUsers.map(user => user.name);
console.log("Names of Active Users:", activeUserNames);

// 3. Check if any admin exists
let hasAdmin = users.some(user => user.role === "admin");
console.log("Has Admin:", hasAdmin);

// 4. Find user with id = 2
let userWithId2 = users.find(user => user.id === 2);
console.log("User with ID 2:", userWithId2);

// 5. Create a new array where Ravi becomes inactive (do NOT mutate)
let updatedUsers = users.map(user => {
  if (user.name === "Ravi") {
    return { ...user, active: false };
  } else {
    return user;
  }     
});
console.log("Updated Users:", updatedUsers);


// HANDS-ON 2
// ----------
//   Test data:
  const cart = [
  { id: 101, product: "Laptop", price: 50000, qty: 1 },
  { id: 102, product: "Mouse", price: 500, qty: 2 }
];

// Operations:
//  1. Calculate total cart value
let totalCartValue = cart.reduce((total, item) => total + (item.price * item.qty), 0);
console.log("Total Cart Value:", totalCartValue);

//  2. Increase quantity of Mouse to 3 (immutably)
let updatedCart = cart.map(item => {
  if (item.product === "Mouse") {
    return { ...item, qty: 3 }; 
    } else {
    return item;
    }
});
console.log("Updated Cart:", updatedCart);

//  3. Remove Laptop from cart
let cartWithoutLaptop = cart.filter(item => item.product !== "Laptop");
console.log("Cart without Laptop:", cartWithoutLaptop);

//  4. Extract only { product, totalPrice } per item
let cartItemsWithTotalPrice = cart.map(item => ({
  product: item.product,
  totalPrice: item.price * item.qty
}));
console.log("Cart Items with Total Price:", cartItemsWithTotalPrice);

//  5. Check if all items cost more than ₹300
let allItemsCostMoreThan300 = cart.every(item => item.price > 300);
console.log("All items cost more than ₹300:", allItemsCostMoreThan300);


// HANDS-ON 3
// ----------
//   Test data:
 const students = [
  { name: "Asha", marks: [80, 75, 90] },
  { name: "Kiran", marks: [60, 55, 70] },
  { name: "Meena", marks: [95, 92, 88] }
];

// Operations:
//  1. Calculate average marks per student
let studentsWithAverage = students.map(student => {
  let total = student.marks.reduce((sum, mark) => sum + mark, 0);
  let average = total / student.marks.length;
  return { name: student.name, average: average };
});
console.log("Students with Average Marks:", studentsWithAverage);

//  2. Create a new array with { name, average }
let studentAverages = students.map(student => {     
    let total = student.marks.reduce((sum, mark) => sum + mark, 0);
    let average = total / student.marks.length;
    return { name: student.name, average: average };
});
console.log("Student Averages:", studentAverages);

//  3. Find students with average > 80
let studentsWithHighAverage = studentAverages.filter(student => student.average > 80);
console.log("Students with Average > 80:", studentsWithHighAverage);

//  4. Check if any student failed (average < 40)
let anyStudentFailed = studentAverages.some(student => student.average < 40);
console.log("Any Student Failed:", anyStudentFailed);                                                               

//  5. Extract only student names who passed
let passedStudentNames = studentAverages
  .filter(student => student.average >= 40)
  .map(student => student.name);
console.log("Passed Student Names:", passedStudentNames);


// HANDS-ON 4
// ----------
// Test data:
const roles = {
  admin: ["create", "update", "delete", "view"],
  editor: ["update", "view"],
  viewer: ["view"]
};

// Operations:
//  1. Get all role names
let roleNames = Object.keys(roles);
console.log("Role Names:", roleNames);

//  2. Check if editor can delete
let editorCanDelete = roles.editor.includes("delete");
console.log("Editor can delete:", editorCanDelete);

//  3. Create a flat array of all unique permissions
let allPermissions = new Set();
Object.values(roles).forEach(perms => {
  perms.forEach(perm => allPermissions.add(perm));
}); 
console.log("All Unique Permissions:", Array.from(allPermissions));

//  4. Add a new role moderator with permissions (immutably)
let updatedRoles = { ...roles, moderator: ["view", "update"] };
console.log("Updated Roles:", updatedRoles);

//  5. Convert roles object into array of { role, permissionsCount }
let rolesWithPermissionCounts = Object.entries(roles).map(([role, permissions]) => ({
  role: role,
  permissionsCount: permissions.length
}));
console.log("Roles with Permission Counts:", rolesWithPermissionCounts);


// HANDS-ON 5
// ----------
// Test data:
const apiResponse = {
  status: "success",
  data: [
    { id: 1, title: "JS Basics", price: 999, published: true },
    { id: 2, title: "React", price: 1499, published: false },
    { id: 3, title: "Node", price: 1299, published: true }
  ]
};


// Operations:
//  1. Extract only the data array (destructuring)
const { data } = apiResponse;
console.log("Data Array:", data);

//  2. Get only published courses
let publishedCourses = data.filter(course => course.published);
console.log("Published Courses:", publishedCourses);

//  3. Sort courses by price (high → low)
let sortedCourses = data.sort((a, b) => b.price - a.price);
console.log("Sorted Courses by Price:", sortedCourses);

//  4. Create a list of course titles
let courseTitles = data.map(course => course.title);
console.log("Course Titles:", courseTitles);

//  5. Calculate total price of published courses
let totalPrice = publishedCourses.reduce((sum, course) => sum + course.price, 0);
console.log("Total Price of Published Courses:", totalPrice);