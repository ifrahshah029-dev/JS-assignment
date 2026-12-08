 //======Assignment no5 (12-13_if-else statements also set of conditions & switch)=======//

 // question no 1--//
 var num = Number(prompt("Enter a number: "));
switch (num % 3) {
    case 0:
        alert(num + " is divisible by 3.");
        break;
    default:
        alert(num + " is not divisible by 3.");
        break;
}

//question no 2--//
var num = Number(prompt("Enter a number: "));
switch (num % 2 ) {
    case 0:
        alert(num + " is an even number.");
        break;
    default:
        alert(num + " is an odd number.");
        break;
}

// OR //
var age = 20;
if (age > 18) {
    alert("Old enough");
}
else {
    alert("Too young");
}

// question no 4--//
var name = prompt("Enter your name: ");
if (name === "ifrah") {
    alert("Hello ifrah! Welcome ");
}
else {
    alert("Sorry, I don't recognize you."); 
}

// question no 5--//
var num = Number(prompt("Enter a number: "));
switch (num % 3) {
    case 0:
        alert ("Number is divisible by 3");
        break;
        default:
        alert("Number is not divisible by 3");
        break;
}

// question no 6--//
var input = prompt("Enter a character: ");
// input.charCodeAt(0) phele char ka ASCII code return krta ha //
var code = input.charCodeAt(0);
if (code >= 48 && code <= 57) {
    alert("Its a number");
}
else if (code >= 65 && code <= 90) {
    alert("Its an uppercase letter");
}
else if (code >= 97 && code <= 122) {
    alert("Its a lowercase letter");
}
else {
    alert("Its a special character");
}

// question no 7--//
var num1 = Number(prompt("Enter the first number: "));
var num2 = Number(prompt("Enter the second number: "));

var operator = prompt("Enter an operation (+, -, *, /, %): ");

switch (operator) {
    case "+":
        alert( "Result: " + (num1 + num2) );
        break;
    case "-":
        alert( "Result: " + (num1 - num2) );
        break;
    case "*":
        alert( "Result: " + (num1 * num2) );
        break;
    case "/":
        alert( "Result: " + (num1 / num2) );
        break;
    case "%":
        alert( "Result: " + (num1 % num2) );
        break;
    default:
        alert("Invalid operator");
}
// question no 8--//
var time = Number(prompt("Enter time in 24-hour format"));

if (time >= 0 && time < 1200) {
    document.write("Good Morning (AM)");
}
else if (time >= 1200 && time < 2400) {
    document.write("Good Evening (PM)");
}
else {
    document.write("Invalid time");
}

// question no 9--//
var year = Number(prompt("Enter a year: "));
// check krega 400 sai divide hoga ya nh
if (year % 400 === 0) {
    alert("Leap year");
}
// check krega 100 sai divide hoga ya nh
else if (year % 100 === 0) {
    alert("Not a leap year");
}
// check krega 4 sai divide hoga ya nh
else if (year % 4 === 0) {
    alert("Leap year");
}   
else {
    alert("Not a leap year");
}
   // question no 10--//
   var originalPassword = "myPassword123";
   var userPassword = prompt("Enter your password: ");

// user ka enter kya huwa pass word empty ha ya nh check krta ha //
   if (userPassword === "") {
       alert("Please enter your password");
   }
    else if (userPassword === originalPassword) {
        alert("Correct! The password you entered matches the original password.");
    }
    else {
        alert("Incorrect password");
    }

    // question no 11--//
var firstName ="Ali";
if (firstName === "Fahad") {
   document.write("Hello Fahad!");
}
else {
    document.write("You are not Fahad.");
}

// question no 12--//
var greeting;
var hour = 13;
if (hour < 18) {
    greeting = "Good day";
}
else {
    greeting = "Good evening";
}

// question no 13--//
var num1 = Number(prompt("Enter the first integer: "));
var num2 = Number(prompt("Enter the second integer: "));

if (num1 > num2) {
    alert(num1 + " is greater than " + num2);
}
else if (num2 > num1) {
    alert(num2 + " is greater than " + num1);
}
else {
    alert("Both numbers are equal.");
}

// question no 14--//
var num = Number(prompt("Enter a number: "));
if (num > 0) {
    alert("The number is positive.");
}
else if (num < 0) {
    alert("The number is negative.");
}
else {
    alert("The number is zero.");
}

// question no 15--//
var hour = Number(prompt("Enter the current hour (0-24): "));
if (hour >= 6 && hour <= 9) {
    alert("Breakfast is served");
}
else if (hour >= 11 && hour <= 13) {
    alert("Time for lunch");
}
else if (hour >= 17 && hour <= 20) {
    alert("It;s dinner time");
}
else {
    alert("Sorry, you'll have to wait, or go get a snack.");
}
// question no 16--//
var value = prompt("Enter any datatype value ");

if (value =="number") {
    alert("The value is a number.");
}
else if (value =="string") {
    alert("The value is a string.");
}
else if (value =="boolean") {
    alert("The value is a boolean.");
}
else if (value =="undefined") {
    alert("The value is undefined.");
}

// question no 17--//
var vowel = prompt("Enter the vowel");
if (vowel === "a" || vowel === "e" || vowel === "i" || vowel === "o" || vowel === "u") {
    alert("TRUE");
}
else {
    alert("FALSE");
}
// question no 18--//
var num = 10
if (num!=8) {console.log("True");}

// question no 19--//
var month = Number(prompt("Enter a month number (1-12): "));
switch (month) {
    case 1:
       alert ("January");
        break;  
    case 2:
        alert ("February");
        break;
    case 3:
        alert("March");
        break;  
    case 4:
       alert("April");
        break;
    case 5:
       alert("May");
        break;  
    case 6:     
       alert("June");
        break;
    case 7:
        alert("July");
        break;
    case 8:
        alert("August");
        break;
    case 9:
       alert("September");
        break;
    case 10:
        alert("October");
        break;
    case 11:
        alert("November");
        break;
    case 12:
        alert("December");
        break;
        default:
        alert("Invalid month number");
}
// question no 20--//
// ternary operator ka use kr k age check krna ha ki vote k lye eligible ha ya nh //
var age =prompt("Enter your age: ");
var voteable = (age < 18) ? "Too young to vote" : "Old enough to vote";
alert(voteable);