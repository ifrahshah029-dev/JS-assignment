
//----NEW TASKS----(array DataTypes)---//

//question no 1--//
var studentNames = ["Alice", "Bob", "Charlie", "David"];
console.log(studentNames[0]);

var shoppingList = [];
shoppingList.push("Milk");
shoppingList.push("Bread");
shoppingList.push("Eggs");
console.log(shoppingList);

//question no 2--//
var name = ["Faris","Saim","Azlaan","Orhaan"]
console.log(name[0]);


//question no 3--//
var studentNames = ["Alice", "Bob", "Charlie", "David"];
console.log(studentNames);

//question no 4--//
var marks = [85, 92, 78, 90];
console.log(marks);

//question no 5--//
var attendance = [true, false, true, true];
console.log(attendance);

//question no 6--//
var mixedArray = ["Ifrah", 25, true, "Bob", 30.5, false];
console.log(mixedArray);

//question no 7--//
document.write("<h2>Qualifications</h2>");
var qualifications = ["BS", "BCOM", "MS", "M. Fill", "P.HD", "MBBS"];

//Question no 8--//
var studentNames = ["Michael", "John", "Tony"];
var studentScores = [320, 230, 480];
var totalMarks = 500;

var percentage1 = (scores[0] / totalMarks) * 100
var percentage1 = (scores[1] / totalMarks) * 100
var percentage1 = (scores[2] / totalMarks) * 100

document.write("score of" + studentNames[0] + "is" + scores[0] + ".percentage:" + percentage1 + "%" + "<br>")
document.write("score of" + studentNames[1] + "is" + scores[1] + ".percentage:" + percentage1 + "%" + "<br>")
document.write("score of" + studentNames[2] + "is" + scores[2] + ".percentage:" + percentage1 + "%" + "<br>")

// question no 10--//
var scores = [320, 230, 480, 120];
// sort array ku arange krta ha //
// a-b numbers ko ascending order me sort(arrange) krta ha //
scores.sort()
console.log(scores)


// question no 11--//
document.write("<h3> Cities </h3>")
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
// slice index 0 sai 3 tak kai elements copy krta ha  //
var selectedCities = cities.slice(0, 3);

console.log(selectedCities)
//question no 12--//
var string = ["This", "is", "my", "cat"];
// join array kai sare elements ko aik string bnata ha //
// aur result final string store krta ha //
var result= arr.join(" ");
document.write(result);

// question no 13--//
var devices=[]
devices.push("Keyboard")
devices.push("Mouse")
devices.push("Printer")
devices.push("Moniter")

console.log("Out" + devices.shift())
console.log("Out" + devices.shift())
console.log("Out" + devices.shift())
console.log("Out" + devices.shift())

// question no 14--//
var device2 =[]
devices.push("keyboard")
devices.push("Mouse")
devices.push("Printer")
devices.push("Moniter")

console.log("Out:" + devices.pop())
console.log("Out:" + devices.pop())
console.log("Out:" + devices.pop())
console.log("Out:" + devices.pop())

var mobile=["Apple","Samsung", "Motorola", "Nokia","Sony" ,"Haier"]
document.write("Select your mobile manufacture company");
document.write("<select>");

document.write("<option>" + mobile[0] + "</option>")
document.write("<option>" + mobile[1] + "</option>")
document.write("<option>" + mobile[2] + "</option>")
document.write("<option>" + mobile[3] + "</option>")
document.write("<option>" + mobile[4] + "</option>")
document.write("<option>" + mobile[5] + "</option>")
document.write("</select>")