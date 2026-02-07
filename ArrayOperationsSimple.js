// Assignment 1: Daily Temperature Analyzer
// ----------------------------------------
// Scenario : You are analyzing daily temperatures recorded by a weather app.

// Test data:
const temperatures = [32, 35, 28, 40, 38, 30, 42];

// Tasks:
//     1. filter() temperatures above 35

let hotDays = temperatures.filter(temp => temp > 35);
console.log("Temperatures above 35:", hotDays);

    // 2. map() to convert all temperatures from Celsius → Fahrenheit

let fahrenheitTemps = temperatures.map(temp => (temp * 9/5) + 32);
console.log("Temperatures in Fahrenheit:", fahrenheitTemps);

    // 3. reduce() to calculate average temperature

let totalTemp = temperatures.reduce((total, temp) => total + temp, 0);
let avgTemp = totalTemp / temperatures.length;
console.log("Average Temperature:", avgTemp);

    // 4. find() first temperature above 40

let firstHotDay = temperatures.find(temp => temp > 40);
console.log("First temperature above 40:", firstHotDay);

    // 5. findIndex() of temperature 28

let indexOf28 = temperatures.findIndex(temp => temp === 28);
console.log("Index of temperature 28:", indexOf28);



// Assignment 2: Online Course Name Processor
// ------------------------------------------
// Scenario : You are preparing a course list for display on a website.

// Test data:
const courses = ["javascript", "react", "node", "mongodb", "express"];


// Tasks:
//     1. filter() courses with name length > 5

let longNamedCourses = courses.filter(course => course.length > 5);
console.log("Courses with name length > 5:", longNamedCourses);

//     2. map() to convert course names to uppercase

let upperCaseCourses = courses.map(course => course.toUpperCase());
console.log("Courses in uppercase:", upperCaseCourses);

//     3. reduce() to generate a single string:
//               "JAVASCRIPT | REACT | NODE | MONGODB | EXPRESS"

let courseString = courses.reduce((acc, course, index) => {
    if (index === 0) {
        return course.toUpperCase();
    } else {
        return acc + " | " + course.toUpperCase();
    }
}, "");
console.log("Course string:", courseString);

//     4. find() the course "react"

let reactCourse = courses.find(course => course === "react");
console.log("Found course:", reactCourse);

//     5. findIndex() of "node"

let indexOfNode = courses.findIndex(course => course === "node");
console.log("Index of 'node':", indexOfNode);



// Assignment 3: Student Marks List
// --------------------------------
// Scenario : You receive marks from an exam system.

// Test data:
const marks = [78, 92, 35, 88, 40, 67];

// Tasks:
//     1. filter() marks ≥ 40 (pass marks)

let passingMarks = marks.filter(mark => mark >= 40);
console.log("Passing marks:", passingMarks);

//     2. map() to add 5 grace marks to each student

let marksWithGrace = marks.map(mark => mark + 5);
console.log("Marks with grace:", marksWithGrace);

//     3. reduce() to find highest mark

let highestMark = marks.reduce((max, mark) => (mark > max ? mark : max), marks[0]);
console.log("Highest mark:", highestMark);

//     4. find() first mark below 40

let firstFailingMark = marks.find(mark => mark < 40);
console.log("First failing mark:", firstFailingMark);

//     5. findIndex() of mark 92

let indexOf92 = marks.findIndex(mark => mark === 92);
console.log("Index of mark 92:", indexOf92);
