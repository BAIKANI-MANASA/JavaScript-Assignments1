// ASSIGNMENT 1:
// -------------
// You are building a shopping cart summary for an e-commerce website.

// Test Data : 
const cart = [
  { id: 101, name: "Laptop", price: 60000, quantity: 1, inStock: true },
  { id: 102, name: "Mouse", price: 800, quantity: 2, inStock: true },
  { id: 103, name: "Keyboard", price: 1500, quantity: 1, inStock: false },
  { id: 104, name: "Monitor", price: 12000, quantity: 1, inStock: true }
];

// Tasks:
//     1. Use filter() to get only inStock products

let inStockProducts = cart.filter(product => product.inStock);
console.log("In Stock Products:", inStockProducts);

//     2. Use map() to create a new array with:  { name, totalPrice }

let productsWithTotalPrice = cart.map(product => {
    return {
        name: product.name,
        totalPrice: product.price * product.quantity
    };
});
console.log("Products with Total Price:", productsWithTotalPrice);

//     3. Use reduce() to calculate grand total cart value

let grandTotal = cart.reduce((total, product) => {
    return total + (product.price * product.quantity);
}, 0);
console.log("Grand Total Cart Value:", grandTotal);

//     4. Use find() to get details of "Mouse"

let mouseDetails = cart.find(product => product.name === "Mouse");
console.log("Mouse Details:", mouseDetails);

//     5. Use findIndex() to find the position of "Keyboard"

let keyboardIndex = cart.findIndex(product => product.name === "Keyboard");
console.log("Index of Keyboard:", keyboardIndex);   


// ASSIGNMENT 2:
// -------------
// Student Performance Dashboard

// You are working on a college result analysis system.

// Test Data:

const students = [
  { id: 1, name: "Ravi", marks: 78 },
  { id: 2, name: "Anjali", marks: 92 },
  { id: 3, name: "Kiran", marks: 35 },
  { id: 4, name: "Sneha", marks: 88 },
  { id: 5, name: "Arjun", marks: 40 }
];

// Tasks:
//     1. filter() students who passed (marks ≥ 40)

let passedStudents = students.filter(student => student.marks >= 40);
console.log("Passed Students:", passedStudents);

//     2. map() to add a grade field
//               ≥90 → A
//               ≥75 → B
//               ≥60 → C
//               else → D

let studentsWithGrades = students.map(student => {
    let grade;
    if (student.marks >= 90) {
        grade = 'A';
    } else if (student.marks >= 75) {
        grade = 'B';
    } else if (student.marks >= 60) {
        grade = 'C';
    } else {
        grade = 'D';
    }   
    return { ...student, grade: grade };
});
console.log("Students with Grades:", studentsWithGrades);

//    3. reduce() to calculate average marks

let totalMarks = students.reduce((total, student) => total + student.marks, 0);
let averageMarks = totalMarks / students.length;
console.log("Average Marks:", averageMarks);

//    4. find() the student who scored 92

let studentWith92 = students.find(student => student.marks === 92);
console.log("Student who scored 92:", studentWith92);

//    5. findIndex() of student "Kiran"

let kiranIndex = students.findIndex(student => student.name === "Kiran");
console.log("Index of Kiran:", kiranIndex);     


// ASSIGNMENT 3:
// -------------
// Employee Payroll Processor

// You are building a salary processing module in a company HR app.

// Test data:

const employees = [
  { id: 201, name: "Amit", salary: 45000, department: "IT" },
  { id: 202, name: "Neha", salary: 60000, department: "HR" },
  { id: 203, name: "Rahul", salary: 75000, department: "IT" },
  { id: 204, name: "Pooja", salary: 30000, department: "Sales" }
];

// Tasks:
//     1. filter() employees from IT department

let itEmployees = employees.filter(employee => employee.department === "IT");
console.log("IT Department Employees:", itEmployees);

//     2. map() to add:
//             netSalary = salary + 10% bonus

let employeesWithNetSalary = employees.map(employee => {
    let bonus = employee.salary * 0.1;
    return { ...employee, netSalary: employee.salary + bonus };
});
console.log("Employees with Net Salary:", employeesWithNetSalary);

//     3. reduce() to calculate total salary payout
let totalSalaryPayout = employees.reduce((total, employee) => total + employee.salary, 0);
console.log("Total Salary Payout:", totalSalaryPayout);

//     4. find() employee with salary 30000

let employeeWith30000 = employees.find(employee => employee.salary === 30000);
console.log("Employee with Salary 30000:", employeeWith30000);

//     5. findIndex() of employee "Neha"

let nehaIndex = employees.findIndex(employee => employee.name === "Neha");
console.log("Index of Neha:", nehaIndex);



// ASSIGNMENT 4: 
// ------------
// Movie Streaming Platform

// You are working on a movie recommendation system.

// Test data:

const movies = [
  { id: 1, title: "Inception", genre: "Sci-Fi", rating: 8.8 },
  { id: 2, title: "Joker", genre: "Drama", rating: 8.4 },
  { id: 3, title: "Avengers", genre: "Action", rating: 8.0 },
  { id: 4, title: "Interstellar", genre: "Sci-Fi", rating: 8.6 }
];


// Tasks:
//     1. filter() only "Sci-Fi" movies

let sciFiMovies = movies.filter(movie => movie.genre === "Sci-Fi");
console.log("Sci-Fi Movies:", sciFiMovies);

//     2. map() to return:
//             "Inception (8.8)"

let movieTitlesWithRatings = movies.map(movie => `${movie.title} (${movie.rating})`);
console.log("Movie Titles with Ratings:", movieTitlesWithRatings);

//     3. reduce() to find average movie rating

let totalRating = movies.reduce((total, movie) => total + movie.rating, 0);
let averageRating = totalRating / movies.length;
console.log("Average Movie Rating:", averageRating);

//     4. find() movie "Joker"

let jokerMovie = movies.find(movie => movie.title === "Joker");
console.log("Joker Movie Details:", jokerMovie);

//     5. findIndex() of "Avengers"

let avengersIndex = movies.findIndex(movie => movie.title === "Avengers");
console.log("Index of Avengers:", avengersIndex);   



// ASSIGNMENT 5: 
// -------------
// Bank Transaction Analyzer

// You are building a bank statement summary.

// Test data:

const transactions = [
  { id: 1, type: "credit", amount: 5000 },
  { id: 2, type: "debit", amount: 2000 },
  { id: 3, type: "credit", amount: 10000 },
  { id: 4, type: "debit", amount: 3000 }
];


// Tasks:
//     1. filter() all credit transactions

let creditTransactions = transactions.filter(transaction => transaction.type === "credit");
console.log("Credit Transactions:", creditTransactions);

//     2. map() to extract only transaction amounts

let transactionAmounts = transactions.map(transaction => transaction.amount);
console.log("Transaction Amounts:", transactionAmounts);

//     3. reduce() to calculate final account balance

let finalBalance = transactions.reduce((balance, transaction) => {
    return transaction.type === "credit" ? balance + transaction.amount : balance - transaction.amount;
}, 0);
console.log("Final Account Balance:", finalBalance);

//     4. find() the first debit transaction

let firstDebitTransaction = transactions.find(transaction => transaction.type === "debit");
console.log("First Debit Transaction:", firstDebitTransaction);

//     5. findIndex() of transaction with amount 10000

let transactionWith10000Index = transactions.findIndex(transaction => transaction.amount === 10000);
console.log("Index of Transaction with Amount 10000:", transactionWith10000Index);