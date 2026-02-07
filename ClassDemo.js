// Problem Statement: Library Book Management System
// -------------------------------------------------
// Objective : Create a Book class and use it to manage a collection of books in a library.

// Requirements:
//   Create a Book class with the following:

//   Properties:
//       title (string)
//       author (string)
//       pages (number)
//       isAvailable (boolean, default: true)



//   1. Create at least 5 book objects using the class:
//       Example: "Harry Potter", "1984", "The Hobbit", etc.

class Book {
    constructor(title, author, pages) {
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.isAvailable = true;
    }

    //   Methods:
    //       borrow() - Marks the book as not available
    borrow() {
        this.isAvailable = false;
    }

    //       returnBook() - Marks the book as available
    returnBook() {
        this.isAvailable = true;
    }

    //       getInfo() - Returns a string with book details (e.g., "The Hobbit by J.R.R. Tolkien (310 pages)")
    getInfo() {
        return `${this.title} by ${this.author} (${this.pages} pages)`;
    }

    //       isLongBook() - Returns true if pages > 300, false otherwise
    isLongBook() {
        return this.pages > 300;
    }
}

//   2. Perform the following operations:



const book1 = new Book("Harry Potter and the Sorcerer's Stone", "J.K. Rowling", 309);
const book2 = new Book("1984", "George Orwell", 328);
const book3 = new Book("The Hobbit", "J.R.R. Tolkien", 310);
const book4 = new Book("To Kill a Mockingbird", "Harper Lee", 281);
const book5 = new Book("The Great Gatsby", "F. Scott Fitzgerald", 180);
const library = [book1, book2, book3, book4, book5];

// i. Display info of all books
console.log("Book Info:");
library.forEach(book => {
    console.log(book.getInfo());
});

// ii. Borrow 2 books and show their availability status
book1.borrow();
book3.borrow();
console.log("\nAfter borrowing 2 books:");
library.forEach(book => {
    console.log(`${book.title} is ${book.isAvailable ? "available" : "not available"}`);
});

// iii. Return 1 book and show updated status
book1.returnBook();
console.log("\nAfter returning 1 book:");
library.forEach(book => {
    console.log(`${book.title} is ${book.isAvailable ? "available" : "not available"}`);
});

// iv. Count how many books are "long books" (more than 300 pages)
let longBookCount = library.filter(book => book.isLongBook()).length;
console.log(`\nNumber of long books (>300 pages): ${longBookCount}`);

// v. List all available books
console.log("\nAvailable Books:");
library.forEach(book => {
    if (book.isAvailable) {
        console.log(book.getInfo());
    }
});
