// Assignment #3 (Concatenating strings , prompt | comparision operator)

// question 1 //
var userName = prompt("Please enter your name: ");
alert("Hi," +userName );
 
// question 2 //

var num = prompt("Enter a number");

if (num === "" || num === null) {
    num = 5;
}

for (var i = 1; i <= 10; i++) {
    document.write(num + " x " + i + " = " + (num * i) + "<br>");
}

// question 3 //
var city = prompt("Enter your city name: ");
if (city === "Karachi") {
    alert("Welcome to the city of lights");
}

// question 4 //
var gender = prompt("Enter your gender: ");
if (gender == "male") {
    alert("Good Morning Sir");
}
 else if (gender == "female") {
    alert("Good Morning Ma'am");
}
else{
    alert("please enter a valid gender");
}

// question 5 //
var color = prompt("Enter traffic signal color: ");
if (color === "red") {
    alert(" Vehicls Must Stop"); 
}
else if (color === "yellow") {
    alert(" Vehicls Should Get Ready to Move");
}
else if (color === "green") {
    alert(" Vehicls Can Move Now");
}

// question 6 (Maximum age checker) //
  var maxAge = +prompt("Enter your maximum Age");
 var currentAge = prompt("Enter your current Age");

 if (currentAge <= maxAge) {
    alert ("You're Welcome")
 }
else {
    alert("Sorry, you're not allowed");
}

// //--question no 7--//
 var fuel = prompt("Enter remaining fuel (in liters)");

 if (fuel <=0.25) {
     alert("Pleasr refill the fuel in your car");
 }
 else {
     alert("you have enough fuel")
 }
 
 //---- question no 9----//
var subject1 = +prompt("Enter marks obtained in subject 1");
var subject2 = +prompt("Enter marks obtained in subject 2");
var subject3 = +prompt("Enter marks obtained in subjec 3");
var totalMarks = +prompt("Enter total marks");

var marksObtained = subject1 + subject2 + subject3;
var percentage = (marksObtained / totalMarks) * 100;

var grade;
var remarks;

if (percentage >= 80) {
    grade ="A-one";
    remarks ="Excellent";
}
else if (percentage >=70) {
    grade ="A";
    remarks ="Good;"
}
else if (percentage >=60) {
    grade ="B";
    remarks ="You need to improve;"
}
else {
    grade ="Fail";
    remarks ="Sorry";
}
document.write("<h1>Marks Sheet</h1>");
document.write("Total marks:" + totalMarks + "<br>");
document.write("Marks obtained:" + marksObtained + "<br>");
document.write("Percentage:" + percentage + "%<br>" );
document.write("Grade:" + grade + "<br>");
document.write("Remarks:" + remarks + "<br>");

//----question 10----//
var item1 = prompt("Enter name of item 1:");
var item2 = prompt("Enter name of item 2:");

var price1 = Number(prompt("Enter price of item 1:"));
var price2 = Number(prompt("Enter price of item 2:"));

var quantity1 = Number(prompt("Enter quantity of itwm 1:"));
var quantity2 =Number(prompt("Enter quantity of item2:"));

var shipping =Number(prompt("Enter ahipping charges:"));

var total1 = price1 * quantity1;
var total2 = price2 * quantity2
var totalCost = total1 + total2 + shipping;

var discount =0;
var finalPrice = totalCost;

if (totalCost > 2000) {
    discount = totalCost * 10/100;
    finalPrice = totalCost - discount;
}

document.write("<h2>Shopping Cart</h2>");

document.write("Item 1" + item1 + "<br>");
document.write("Price of" + item1 + "is" + price1 + "<br>");
document.write("Quantity of" + item1 + "is" + quantity1 + "<br><br>");
// --part 2 (item2, price2, quantity2)----//
document.write("Items 2" + item2 + "<br>" );
document.write("Price of" + item2 + "is" + price2 + "<br>");
document.write("Quantity of" + item2 + "is" + quantity2 + "<br><br>");

document.write("Shipping Charges:" + shipping + "PKR<br><br>");
document.write("Total cost of your order is" + totalCost + "PKR<br>");
document.write("Discount:" + discount + "PKR<br>");
document.write("Discounted Price is" + finalPrice + "PKR");

// ---question11----//
 var secretNumber = 7;
 var Guess = Number(prompt("Guess the secret number (between 1 and 10): "));

 if (Guess === secretNumber) {
     alert("Bingo! Correct Answer.");
 }
     else if (Guess === secretNumber + 1 || Guess === secretNumber - 1) {
         alert("Close enough to the correct answer.");
   }
//----question 12----//
 var num = Number(prompt("Enter a number: "));
 if (num % 3 === 0) {
     alert("the number is divisible by 3.");
 }
 else{
    alert("the num is not divisible by 3.");
 }
 //----question 13---//
  var teamA =prompt("Enter Team A name: ");
 var scoreA = prompt("Enter the score of Team A: ");

 var teamB = prompt("Enter Team B name: ");
 var scoreB = prompt("Enter the score of Team B: ");

 if (scoreA > scoreB) {
     alert(teamA + " has won the match!");
 }
 else if (scoreB > scoreA) {
     alert(teamB + " has won the match!");
 }
 else {
     alert("The match is a tie!");
 }

 //----question 14----//
var myString = "Pakistan";
var myNumber = 92;
var  myBoolean = true;

alert(myString + "is a" + typeof myString);
alert(myNumber + "is a" + typeof myNumber);
alert(myBoolean + "is a" + typeof myBoolean);

 //----question 15----//
var number =Number(prompt("Enter a number"));

if (number % 2==0 ) {
    alert("The number is even");
}
else {
    alert("This number is odd");
}

//----question 16----//
 var temperature = Number(prompt("Enter the temperature in : "));
 if (temperature > 40) {
     alert("It's too hot outside.");
 }
 else if (temperature >30) {
     alert("The weather is normal.");
 }
 else if (temperature > 20) {
     alert("Today's weather is cool.");
 }
 else if (temperature >10) {
    alert("OMG! Today's weather is so cool.");
 }
 else {
     alert("Temperature is 10 or below.");
 }
 // ----question17----//

var num1 = Number(prompt("Enter first number"));
var num2 = Number(prompt("Enter second number"));
var operator = prompt("Enter operator (+, -, *, /, %)");

if (operator === "+") {
    alert("Result: " + (num1 + num2));
}
else if (operator === "-") {
    alert("Result: " + (num1 - num2));
}
else if (operator === "*") {
    alert("Result: " + (num1 * num2));
}
else if (operator === "/") {
    alert("Result: " + (num1 / num2));
}
else if (operator === "%") {
    alert("Result: " + (num1 % num2));
}
else {
   alert("Invalid Operator");
}

//----question18----//
 var day = prompt("Enter the  week: ");
 if (day === "monday" || day === "tuesday"
     || day === "wednesday" || day === "thursday" || day === "friday") {
     alert("It's a weekday.");
 }
 else if (day === "saturday" || day === "sunday") {
     alert("It's a weekend.");
 }

 //----question 19----//
  var score = Number(prompt("Enter your score: "));
 if (score >= 50) {
     alert("You are passed!");
 }
 else {
     alert("Try again!");
 }
 //question no 20--//
 var num1 = Number(prompt("Enter the first number: "));
 var num2 = Number(prompt("Enter the second number: "));

 if (num1 > num2) {
     alert(num1 + " is greater than " + num2);
 }
 else if (num2 > num1) {
     alert(num2 + " is greater than " + num1);
 }
 else {
     alert("Both numbers are equal.");
 }

 // //question no 21--//
 var language = prompt("Enter a language code (en, es, de): ");

 if (language === "en") {
     alert("Hello world!");
 }
 else if (language === "es") {
     alert("¡Hola mundo!");
 }
 else if (language === "de") {
     alert("Hallo Welt!");
}

//---question 22---//
var num =Number(prompt("Enter your number"));
if(num>0) {
    alert(num + "is a positive number");
}
else if (num<0) {
    alert(num + "is a negative number");
}

// //question no 23--//
 var noun = prompt("Enter a noun: ");
 var num = Number(prompt("Enter a number: "));

 if (num === 1) {
     alert("I have " + num + " " + noun);
 }
 else {
     alert("I have " + num + " " + noun + "s");
 }