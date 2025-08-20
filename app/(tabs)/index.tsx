// Exercise 1.1: Create three variables:
const myName = "Louis";
let myAge = 25;
const likesGoingOut = true;

console.log("Louis");
console.log(25);
console.log(likesGoingOut);





// Exercise 2.1: Create variables for a todo item:
const todoText = "Finish coding project";
let minutesRequired = 45;
const isUrgent = true;

console.log(typeof todoText);     
console.log(typeof minutesRequired);
console.log(typeof isUrgent);    





// Exercise 3.1: Create a simple calculator
// Add 15 + 25
const sum = 15 + 25;
console.log("15 + 25 =", sum);

// Check if 30 is greater than 20
const isGreater = 30 > 20;
console.log("Is 30 greater than 20?", isGreater);

// Check if "hello" equals "hello"
const areEqual = "hello" === "hello";
console.log('Does "hello" equal "hello"?', areEqual);

// Calculate how many seconds are in 5 minutes
const secondsInFiveMinutes = 5 * 60;
console.log("Seconds in 5 minutes:", secondsInFiveMinutes);





// Exercise 4.1: Create a timer status checker
function checkTimerStatus(minutes) {
  if (minutes === 0) {
    console.log("Timer finished!");
  } else if (minutes < 5) {
    console.log("Almost done!");
  } else {
    console.log("Timer running normally");
  }
}

// Test with different minute values
checkTimerStatus(0);  
checkTimerStatus(3);   
checkTimerStatus(10);  
checkTimerStatus(4.5); 
checkTimerStatus(5);   





// Exercise 5.1: Create these functions:
// Function to display app name
function showAppName() {
  console.log("My First App");
}
// Function to convert minutes to seconds
function calculateSeconds(minutes) {
  return minutes * 60;
}
// Function to check if text is longer than 10 characters
function checkTodoLength(text) {
  return text.length > 10;
}
// Test showAppName
showAppName(); // "My First App"
// Test calculateSeconds with different inputs
console.log(calculateSeconds(1));  
console.log(calculateSeconds(5));  
console.log(calculateSeconds(2.5)); 
console.log(calculateSeconds(0)); 
// Test checkTodoLength with different inputs
console.log(checkTodoLength("Hello"));          
console.log(checkTodoLength("Hello World"));     
console.log(checkTodoLength(""));                
console.log(checkTodoLength("JavaScript is fun")); 




// Exercise 6.1: Create and manage a todo list:
//  Start with an empty array
let dailyTasks = [];
// Add 4 tasks
dailyTasks.push("Wake up");
dailyTasks.push("Eat breakfast");
dailyTasks.push("Study code");
dailyTasks.push("Exercise");
// Show each task with its number using a loop
for (let i = 0; i < dailyTasks.length; i++) {
  console.log(`${i + 1}. ${dailyTasks[i]}`);
}
// Show total number of tasks
console.log(`Total tasks: ${dailyTasks.length}`);





// Exercise 6.2: Create timer management functions:
let timers = [];

function addTimer(minutes) {
  timers.push(minutes);
  console.log(`Added timer: ${minutes} minutes`);
}

function showAllTimers() {
  console.log("All timer durations:");
  for (let i = 0; i < timers.length; i++) {
    console.log(`${i + 1}. ${timers[i]} minutes`);
  }
}

function getTimerCount() {
  return timers.length;
}

// Test the functions
addTimer(5);    
addTimer(10);  
addTimer(2.5);  

showAllTimers();
// All timer durations:
// 1. 5 minutes
// 2. 10 minutes
// 3. 2.5 minutes

console.log(`Total timers: ${getTimerCount()}`); 

addTimer(15);   // Added timer: 15 minutes
console.log(`Total timers: ${getTimerCount()}`);





// Exercise 7.1: Create a student object
// Create student object
const student = {
  name: "Alex Johnson",
  age: 16,
  grade: 10,
  favoriteSubject: "Computer Science"
};

// Function to display student information
function showStudent(student) {
  console.log(`Name: ${student.name}`);
  console.log(`Age: ${student.age}`);
  console.log(`Grade: ${student.grade}`);
  console.log(`Favorite Subject: ${student.favoriteSubject}`);
}

// Function to promote student (increase grade by 1)
function promoteStudent(student) {
  student.grade += 1;
  console.log(`${student.name} has been promoted to grade ${student.grade}!`);
}

// Test the functions
console.log("Initial student info:");
showStudent(student);
// Name: Alex Johnson
// Age: 16
// Grade: 10
// Favorite Subject: Computer Science

promoteStudent(student); // Alex Johnson has been promoted to grade 11!

console.log("\nAfter promotion:");
showStudent(student);
// Name: Alex Johnson
// Age: 16
// Grade: 11
// Favorite Subject: Computer Science




// Exercise 7.2: Build a simple app object
// Create the app object
const app = {
    // Properties
    name: "MyApplication",
    version: "1.0.0",
    isRunning: false,
    userCount: 0,

    // Functions
    startApp: function() {
        if (!this.isRunning) {
            this.isRunning = true;
            console.log(` ${this.name} has been started`);
        } else {
            console.log(` ${this.name} is already running`);
        }
        this.showStatus();
    },

    stopApp: function() {
        if (this.isRunning) {
            this.isRunning = false;
            console.log(` ${this.name} has been stopped`);
        } else {
            console.log(`${this.name} is already stopped`);
        }
        this.showStatus();
    },

    addUser: function() {
        this.userCount++;
        console.log(` User added. Total users: ${this.userCount}`);
        this.showStatus();
    },

    showStatus: function() {
        console.log(` App Status: ${this.name} v${this.version} | Running: ${this.isRunning} | Users: ${this.userCount}`);
        console.log('─'.repeat(50));
    }
};

// Test the app functionality
console.log(" Initial App Status:");
app.showStatus();

console.log(" Testing startApp():");
app.startApp();

console.log(" Testing addUser():");
app.addUser();

console.log(" Testing addUser() again:");
app.addUser();

console.log(" Testing stopApp():");
app.stopApp();

console.log(" Testing startApp() when already running:");
app.startApp();

console.log(" Testing stopApp() when already stopped:");
app.stopApp();
