//  HANDS-ON 1: Smart Login Status Engine
// ----------------------------------------

// Initial data:
    let isLoggedIn = true;
    let isProfileComplete = false;

// Tasks:
//    1. If user is not logged in → show "Please login"

if (!isLoggedIn) {
    console.log("Please login");
} 

//    2. If logged in but profile incomplete → show "Complete your profile"

else if (isLoggedIn && !isProfileComplete) {
    console.log("Complete your profile");
}

//    3. If logged in and profile complete → show "Welcome back!"

else {
    console.log("Welcome back!");
}

//    4. Store the result in message

let message = !isLoggedIn ? "Please login" : (isProfileComplete ? "Welcome back!" : "Complete your profile");

//    5. Print the message

console.log(message);





// HANDS-ON 2: Course Price Tag Labeler
// ------------------------------------
// Initial data:
     let price = 1299;

// Tasks:
//    1. If price < 500 → "Budget Course"

if (price < 500) {
    console.log("Budget Course");
}

//    2. If price between 500–1000 → "Standard Course"

else if (price >= 500 && price <= 1000) {
    console.log("Standard Course");
}

//    3. If price > 1000 → "Premium Course"

else {
    console.log("Premium Course");
}

//    4. Store label in courseTag

let courseTag = price < 500 ? "Budget Course" : (price <= 1000 ? "Standard Course" : "Premium Course");

//    5. Print the label

console.log(courseTag);


// HANDS-ON 3: Enrollment Eligibility Checker
// ------------------------------------------
// Initial data:

    let hasPaid = true;
    let hasCompletedBasics = false;

// Tasks:
//    1. If both conditions are true → "Enroll Now"

if (hasPaid && hasCompletedBasics) {
    console.log("Enroll Now");
}

//    2. Otherwise → "Complete Requirements"
else {
    console.log("Complete Requirements");
}

//    3. Use ternary operator

let enrollMessage = (hasPaid && hasCompletedBasics) ? "Enroll Now" : "Complete Requirements";

//    4. Store result in enrollMessage

console.log(enrollMessage);

//    5. Print message

console.log(enrollMessage);