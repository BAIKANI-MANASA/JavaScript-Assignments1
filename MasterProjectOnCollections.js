// PROJECT: ONLINE LEARNING PLATFORM DATA ENGINE

const users = [
    { id: 1, name: "Ravi", role: "student", active: true },
    { id: 2, name: "Anil", role: "admin", active: true },
    { id: 3, name: "Suman", role: "student", active: false }
];

const courses = [
    { id: 101, title: "JavaScript", price: 999, published: true },
    { id: 102, title: "React", price: 1499, published: false },
    { id: 103, title: "Node", price: 1299, published: true }
];

const cart = [
    { courseId: 101, qty: 1 },
    { courseId: 103, qty: 2 }
];

const roles = {
    admin: ["create", "update", "delete", "view"],
    student: ["view"]
};

//MODULE-1: USER PROCESSING ENGINE 

// Get only active users
const activeUsers = users.filter(user => user.active === true);
console.log("Active Users:", activeUsers);

// Extract names of active users
const activeUserNames = users.filter(u => u.active).map(u => u.name);
console.log("Active User Names:", activeUserNames);

// Check if any admin exists
const adminExists = users.some(user => user.role === "admin");
console.log("Admin Exists:", adminExists);

// Find user by id
const findUserById = (id) => users.find(u => u.id === id);
console.log("User by ID 2:", findUserById(2));

// Deactivate a user immutably
const deactivateUser = (id) => users.map(u => u.id === id ? { ...u, active: false } : u);
console.log("After deactivating user 1:", deactivateUser(1));

// MODULE-2: COURSE CATALOG ENGINE 

// Get published courses
const publishedCourses = courses.filter(c => c.published === true);
console.log("Published Courses:", publishedCourses);

// Sort courses by price (high → low)
const sortedByPrice = [...courses].sort((a, b) => b.price - a.price);
console.log("Sorted by Price:", sortedByPrice);

// Extract { title, price } only
const courseTitlesAndPrices = courses.map(({ title, price }) => ({ title, price }));
console.log("Title & Price:", courseTitlesAndPrices);

// Calculate total value of published courses
const totalPublishedValue = publishedCourses.reduce((sum, c) => sum + c.price, 0);
console.log("Total Published Value:", totalPublishedValue);

// Add a new course immutably
const addCourse = (newCourse) => [...courses, newCourse];
const updatedCourses = addCourse({ id: 104, title: "Python", price: 1199, published: true });
console.log("Courses after adding new:", updatedCourses);

//MODULE-3: SHOPPING CART ENGINE

// Merge cart with courses to get full course info
const cartWithDetails = cart.map(item => ({
    ...item,
    ...courses.find(c => c.id === item.courseId)
}));
console.log("Cart with Details:", cartWithDetails);

// Calculate total cart amount
const totalCartAmount = cart.reduce((sum, item) => {
    const course = courses.find(c => c.id === item.courseId);
    return sum + (course.price * item.qty);
}, 0);
console.log("Total Cart Amount:", totalCartAmount);

// Increase quantity of a course (immutably)
const increaseQty = (courseId) => cart.map(item =>
    item.courseId === courseId ? { ...item, qty: item.qty + 1 } : item
);
console.log("After increasing qty for 101:", increaseQty(101));

// Remove a course from cart
const removeFromCart = (courseId) => cart.filter(item => item.courseId !== courseId);
console.log("After removing 103:", removeFromCart(103));

// Check if all cart items are paid courses
const allItemsPaid = cart.every(item => {
    const course = courses.find(c => c.id === item.courseId);
    return course && course.price > 0;
});
console.log("All items are paid courses:", allItemsPaid);

//MODULE-4: ROLE & PERMISSION ENGINE

// Get all role names
const roleNames = Object.keys(roles);
console.log("All Roles:", roleNames);

// Check if student can delete
const studentCanDelete = roles.student.includes("delete");
console.log("Student can delete:", studentCanDelete);

// Create a flat list of all unique permissions
const allPermissions = [...new Set(Object.values(roles).flat())];
console.log("All Unique Permissions:", allPermissions);

// Add new role moderator immutably
const addRole = (newRole, permissions) => ({ ...roles, [newRole]: permissions });
const updatedRoles = addRole("moderator", ["view", "update"]);
console.log("Roles after adding moderator:", updatedRoles);


