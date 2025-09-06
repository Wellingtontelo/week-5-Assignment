// ============================
// Part 1: Variables & Conditionals
// ============================
let userName = "Student";
let userAge = 20;

if (userAge >= 18) {
  console.log("User is an adult.");
} else {
  console.log("User is a minor.");
}

// ============================
// Part 2: Functions
// ============================

// Function 1: Greeting
function greetUser(name) {
  document.getElementById("message").innerText = "Hello, " + name + "! Welcome to the project.";
}

// Function 2: Check age
function checkAge(age) {
  if (age >= 18) {
    document.getElementById("message").innerText = "You are an adult.";
  } else {
    document.getElementById("message").innerText = "You are a minor.";
  }
}

// ============================
// Part 3: Loops
// ============================

// Loop 1: For loop
function displayNumbers() {
  let list = document.getElementById("list");
  list.innerHTML = ""; // Clear old list

  for (let i = 1; i <= 5; i++) {
    let li = document.createElement("li");
    li.innerText = "Number " + i;
    list.appendChild(li);
  }
}

// Loop 2: While loop
function countDown() {
  let list = document.getElementById("list");
  list.innerHTML = "";

  let i = 5;
  while (i > 0) {
    let li = document.createElement("li");
    li.innerText = "Countdown: " + i;
    list.appendChild(li);
    i--;
  }
}

// ============================
// Part 4: DOM Interactions
// ============================

// Interaction 1: Greeting button
document.getElementById("btnGreet").addEventListener("click", function() {
  greetUser(userName);
});

// Interaction 2: Loop button
document.getElementById("btnLoop").addEventListener("click", function() {
  displayNumbers();
  countDown();
});

// Interaction 3: Condition button
document.getElementById("btnCondition").addEventListener("click", function() {
  checkAge(userAge);
});