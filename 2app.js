// console.log("Hello World!");
console.log("Apna College");

let a = 8;
let b = 1;
console.log("sum is = ", a+b);


// Template Literals

let chocolate = 50;
let milk = 70;
let output = "The total price is : " +( chocolate + milk) + " Rupees. "
console.log(output);

// instead of this we can type
let out = `The total Price is: ${ chocolate + milk} rupees`;
console.log(out);

// Assignment Operators
let z = 8;
let y = 2;
console.log(z + y);
console.log(z - y);
console.log(z * y);
console.log(z / y);
console.log(z % y);
console.log(z ** y);

// Unray operators
console.log(z++);  
// console.log(z);
console.log(++z);

// Assignment operators
let j = 3;
let k = 6;
k = j;
console.log(k);  //3

// Comparison
let age = 20;
console.log(age > 18);      //true
console.log(age > 25);      //false
console.log(age < 25);      //true
console.log(age <= 25);     //true
console.log(age != 20);     //false
console.log(age == 20);     //true
console.log(age == "20");   //true bcz == will not compare with type 
console.log(age === "20");  //false bcz === check/compare with type also

let p = 0;
console.log(p == "");             //true
console.log(p === "");            //false
console.log(p == false);          //true
console.log(p === false);         //false
console.log(null == undefined);   //true
console.log(null === undefined);  //false

// Comparison for Non-Numbers

console.log("a" < "A");           //false
console.log("a" < "c");           //true
console.log("*" < "&");           //false


// Condition statements

// 1. if

console.log("Before my if statements");

let year = 20;
if(year <= 23) {
    console.log("You cannot do");
    console.log("Be Happy:)");
}
if(year > 23) {
    console.log("You Can try later")   //this will not print bcz condition is false
}
console.log("After my if statements");


let firstName = "Divya";
if(firstName == "Divya") {
    console.log(`Welcome ${firstName} Mam!`);
}

//Practice Question = To print Traffic light

let signalLight = "green";

if(signalLight === "red") {
    console.log(`Stop! Color is ${signalLight}`);
}

else if(signalLight === "yellow") {
    console.log("Slow Down!");
}

else if(signalLight === "green") {
    console.log("Go!");
}

// 2. else-if

let agee = 16;
if(agee >= 18) {
    console.log("You can vote");
}
else if(agee < 16) {
     console.log("You cannot vote");
}
else if(agee == 16) {
     console.log("You can vote after 2 year");
}


// 3. if-else

let ageee = 16;
if(ageee > 18) {
    console.log("You can vote");
}
else {
     console.log("You cannot vote");  
}    


let signalLightt = "pink";

if(signalLightt === "red") {
    console.log(`Stop! Color is ${signalLight}`);
}

else if(signalLightt === "yellow") {
    console.log("Slow Down!");
}

else if(signalLightt === "green") {
    console.log("Go!");
}
else {
     console.log("Light is broken!");
}

//Practice Q

let size = "k";

if(size === "XL"){
    console.log("Price is Rs.250");
}
else if(size === "L"){
    console.log("Price is Rs.200");
}
else if(size === "M"){
    console.log("Price is Rs.100");
}
else{
    console.log("Price is 50");
}

//4 . Nested if else

let marks = 88;

if(marks >= "35"){
    console.log("Pass");

    if(marks > "80") {
    console.log("Nice, Grade A");
}
}
else {
    console.log("Fail..You are Useless!");
}

//5 . Logical Operators

//1.Logical AND
console.log(true && true);    //true
console.log(true && false);   //false
console.log(false && true);   //false
console.log(false && false);  //false
console.log((5 > 3) && (8 > 4));   //true


//2.Logical OR
console.log(true || true);     //true
console.log(true || false);    //true
console.log(false || true);    //true
console.log(false || false);   //false
console.log((1 > 3) || (8 > 4));   //true


let markss = 58;
if(markss >= 35 && markss >= 88){
    console.log("Pass");
     console.log("A+");
}
else if(markss >= 35 || markss > 50){
    console.log("Pass");
     console.log("B");
}

//2.Logical NOT

console.log(!false);   //true
console.log(!true);    //false
console.log(!(1>9));   //true  Answer is false but due to this ! ans will toggle

let marksss = 75;
if((markss > 35 && markss <= 80) || !false){     // (true || true)
    console.log("Pass");
}


//Practice Set

let string = "apple";

if((string[0] === "a" )&&( string.length > 3)) {
    console.log("String is GOOD");
}
else{
    console.log("String is BAD");
}

// Switch Statement

let color = "yellow";

switch(color) {
    case "red" :
        console.log("Stop");
        break;
    case "yellow" :
        console.log("slow down");
        break;
    case "green" :
        console.log("You can Go");
        break;
    default :
    console.log("Broken Light");        

}


let day = "7";

switch(day) {
    case "1" :
        console.log("Monday");
        break;
    case "2" :
        console.log("Tuesday");
        break;
    case "3" :
        console.log("Wednesday");
        break;
    case "4" :
        console.log("Thursday");
        break;
    case "5" :
        console.log("Friday");
        break;
    case "6" :
        console.log("Saturday");
        break;
    case "7" :
        console.log("Sunday,Funday");
        break;
    default :
    console.log("Invalid");        

}

//Alert

// alert("This is simple alert!");

console.log("This is simple log!");   
console.error("This is simple error!");  //error msg created by me

console.warn("This is simple warn!");    //warn msg created by me


//Prompt

let firstNamee = prompt("Enter your name:");
let lastNamee = prompt("Enter your lastname:");

let msg = "Welcome Dear" + " " + firstNamee + " " + lastNamee + "!";

alert(msg);