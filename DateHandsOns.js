// Assignment 1: Date Creation & Extraction (Beginner)
// ---------------------------------------------------
// Tasks:
//        1. Create a Date object for current date & time.

let currentDate = new Date();
console.log("Current Date and Time:", currentDate);

//        2. Extract and display:
//                     * Year
//                     * Month (human readable)
//                     * Date
//                     * Day of week
//                     * Hours, minutes, seconds

let year = currentDate.getFullYear();
let month = currentDate.getMonth() + 1; // Months are zero-indexed
let date = currentDate.getDate();
let dayOfWeek = currentDate.getDay();

//       3. Display the date in this format:
//                     DD-MM-YYYY HH:mm:ss

console.log(`${date}-${month}-${year} ${currentDate.getHours()}:${currentDate.getMinutes()}:${currentDate.getSeconds()}`);


// Assignment 2: Date Comparison & Validation (Beginner → Intermediate)
// --------------------------------------------------------------------

//  Given:

      let enrollmentDeadline = new Date("2026-01-20");

// Tasks:
//   1.Check if:
//       * Today is before deadline → "Enrollment Open"
//       * Today is after deadline → "Enrollment Closed"

let today = new Date();
if (today < enrollmentDeadline) {
    console.log("Enrollment Open");
} else {
    console.log("Enrollment Closed");
}

//   2. Validate user input date:
//       * Input: "2026-02-30"
//       * Detect whether the date is valid or invalid

let userInputDate = "2026-02-30";
let dateParts = userInputDate.split("-");
let testDate = new Date(dateParts[0], dateParts[1] - 1, dateParts[2]);

if (isNaN(testDate.getTime())) { //isNaN full form is "is Not a Number"
    console.log("valid Date");
} else {
    console.log("InValid Date");

}


// Assignment 3: Age Calculator (Intermediate)
// -------------------------------------------
// Input:

    let dob = "2000-05-15";


// Tasks:
//         1. Calculate exact age in years

let birthDate = new Date(dob);
// let birthYear=birthDate.getFullYear();
// let currentYear=today.getFullYear();
// console.log("Age:",currentYear-birthYear);
let ageDifMs = today.getTime() - birthDate.getTime();
console.log("ageDifMs:", ageDifMs.toString());
let ageDate = new Date(ageDifMs); // miliseconds from epoch
let age = Math.abs(ageDate.getUTCFullYear() - 1970);
console.log("Age in years:", age);

