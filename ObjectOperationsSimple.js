// Assignment 1: User Profile Manager
// ----------------------------------
// Scenario : You are managing a logged-in user’s profile in a web application.

// Test data:

const user = {
  id: 101,
  name: "Ravi",
  email: "ravi@gmail.com",
  role: "student",
  isActive: true
};

// Tasks:
//     1. Read and print the user’s name and email

console.log("Name:", user.name);
console.log("Email:", user.email);

//     2. Add a new property lastLogin: "2026-01-01"

user.lastLogin = "2026-01-01";
console.log("Last Login:", user.lastLogin);

//     3. Update role from "student" to "admin"

user.role = "admin";
console.log("Updated Role:", user.role);

//     4. Delete the isActive property

delete user.isActive;
console.log("isActive property deleted:", user);

//     5. Use Object.keys() to list all remaining fields

console.log("User Keys:", Object.keys(user));




// Assignment 2: Exam Result Summary
// ---------------------------------
// Scenario : Marks are stored subject-wise for a student.

// Test data:

const marks = {
  maths: 78,
  physics: 65,
  chemistry: 82,
  english: 55
};

// Tasks:
//     1. Calculate total marks

let totalMarks = 0;
for (let subject in marks) {
    totalMarks += marks[subject];
}
console.log("Total Marks:", totalMarks);

//     2. Calculate average marks

let averageMarks = totalMarks / Object.keys(marks).length;
console.log("Average Marks:", averageMarks);

//     3. Find the highest scoring subject

let highestSubject = "";
let highestMark = 0;
for (let subject in marks) {
    if (marks[subject] > highestMark) {
        highestMark = marks[subject];
        highestSubject = subject;
    }
}
console.log("Highest Scoring Subject:", highestSubject, "with marks:", highestMark);

//     4. Add a new subject computer: 90
marks.computer = 90;
console.log("Updated Marks with Computer:", marks);


// Assignment 3: Application Settings Controller
// ---------------------------------------------
// Scenario : A web app stores user preferences as settings.

// Test data:

const settings = {
  theme: "light",
  notifications: true,
  autoSave: false,
  language: "en"
};


// Tasks :
//     1.Toggle theme between "light" and "dark"

settings.theme = settings.theme === "light" ? "dark" : "light";
console.log("Toggled Theme:", settings.theme);

//     2. Turn autoSave to true

settings.autoSave = true;
console.log("AutoSave Enabled:", settings.autoSave);

//     3. Remove the notifications setting

delete settings.notifications;
console.log("Notifications setting removed:", settings);

//     4. Freeze the settings object so it cannot be modified

Object.freeze(settings);

// Attempting modifications (these will not take effect)
settings.language = "fr";
settings.newSetting = "value";
console.log("Settings after attempted modifications (should be unchanged):", settings);