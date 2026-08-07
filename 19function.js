function hello() {
    console.log("Hello");
}
hello();

function printName() {
    console.log("Divya Patil");
    console.log("I'm Final Year CS Student");
}
printName();

function print1to5() {
    for(let i=0; i<=5; i++){
        console.log(i);
    }
}
print1to5();

function isAdult() {
    let age = 18;
    if(age >= 18){
        console.log("Yes.You are Adult.")
    }else {
        console.log("Nope.You aren't.")
    }
}
isAdult();

function printPoem() {
    console.log("Baby Jonhy");
    console.log("Jonhy");
    console.log("Jonhy Baby");
    console.log("You are my Baby");
    console.log("Baby");
    console.log("Baby Jonhy");
}
printPoem();

function game() {
    let dice = Math.floor(Math.random() * 6 )+ 1;
    console.log(dice);
    switch(dice) {
        case 1:
            console.log("Your dice value is 1");
            break;
        case 2:
            console.log("Your dice value is 2");
            break;
        case 3:
            console.log("Your dice value is 3");
            break;
        case 4:
            console.log("Your dice value is 4");
            break;
        case 5:
            console.log("Your dice value is 5");
            break;
        case 6:
            console.log("Your dice value is 6");
            break; 
        default:
            console.log("Sorry.Try Again")               
    }
}
game();

//Function with Arguments

function printN(name, age) {
    console.log(`${name}'s age is ${age}`);
}
printN("Dee", 20);
printN("Discpline", 26);
printN("Consistency", 27);
printN("Luck");
printN(8);

function sum(a, b){
    console.log(a+b);
}
sum(2,6);
sum(6,8);
sum(656565,778788);

function average(a, b, c) {
    let avg = (a+b+c)/3;
    console.log(avg);
}
average(5, 5, 5);

function table(n) {
    for(let i=n; i<=n*10; i+=n)
    console.log(i);   
}
table(3);
table(98);

//Return

function minus(a, b) {
   return a-b;
}
console.log(minus(5, 2));   //5-2 = 3

//Advance

function minuss(a, b) {
   return a-b;
}

let s = minuss(minuss(5, 2), 1);   //5-2 = 3   3-1 =2
console.log(s);

// When we use return function will STOP there , After return, that function will not work again

function minusss(a, b) {
    console.log("hello");  //hello
    console.log("hello");  //hello
    return a-b;            //3
    console.log("hello2");
    console.log("hello2");
}
console.log(minusss(5, 2));

function isAdultt(age) {
    if(age >= 18){
        return "Yes.You are Adult.";
    } else {
        return "Nope.You aren't.";
    }
    console.log("Bye");
}
console.log(isAdultt(2));
console.log(isAdultt(20));

//Create a function that returns sum of numbers from 1 to n.

function sumN(n) {
    let sum = 0;
    for(let i=1; i<=n; i++){
        sum += i;
    }
    return sum;
}
console.log(sumN(3));
console.log(sumN(8));
console.log(sumN(999));

//Create a function that returns concatenation of all strings in array

let str = ["hi","hello","bye","!"];

function arrayN(str) {
    let result = "";

    for(let i=0; i<str.length; i++){
        result += str[i];
    }
    return result;
}

console.log(str);
console.log(arrayN(str));


//1. Function Scope

function calSum(a, b) {
    let summ = a+b;
}
calSum(1, 2);
// console.log(summ);  //summ is not defined beacause variables defined inside a function are not visible/accessible from outside function


let summm = 40;   //Global Scope 
function calSumm(a, b) {    //Function Scope  
    let summm = a+b;
    console.log(summm);
}
calSumm(3, 2);
console.log(summm);

//2. Block Scope

{
    let a =25;
    // console.log(a);
}
//  console.log(a);  // a is not defined = beacause variables defined inside a block{} are not visible/accessible from outside block

//Before 2015 var is used to define variables. Block is only applicable for let , const (newer version)
{
    var b =50;
}
 console.log(b); 

for(let i=1; i<=5; i++){
    console.log(i);      //block scope
}
// console.log(i);          // i is not defined

let age= 20;

if(age >= 18){
    let strr = "adult";
    console.log(strr);  //yes output print if condition true
}
// console.log(strr);      //strr is not defined


//3. Lexical Scope

function outerF() {
   let x= 5;         //var deined in outside function
   let y= 6;

 function innerF(){
      console.log(x);   //accesible inside another function
   }

   innerF();
}
outerF();

//Below things are possible because of concept hoisting
function outerFunc() {

 function innerFunc(){
      console.log(x); 
   }
      let x= 8;       
      let y= 7;

   innerFunc();
}
outerFunc();

//This is Not possible

function outerFunc() {

 function innerFunc(){
    let a= 10;       
   }
    
//    console.log(a);    //a is not defined  at outerFunc

   innerFunc();   //inner function can call only inside 
}
//  innerFunc();  //innerFunc is not defined
outerFunc();



//Practice Question

let greet = "hello";  //Global Scope

function out(){
    let greet = "bye";  //Function Scope
    console.log(greet);

  function inner(){
    console.log(greet);  //Lexical Scope 
  }
  inner();        //bye    (Lexical Scope will print)
}
  console.log(greet);   //hello   (Global  variable will print)
  out();                //bye     (Function Scope  will print)


//Function Expressions (nameless function & another way to write function)

let d = "Dee";

let multiply = function(a, b){   //here multiply is varible name not function name
  return a*b;
}
console.log(multiply(4, 2));

let helloo = function(){
  console.log("Namskarr");
}
helloo();

//Higher order function

let greett = function() {
   console.log("hello");
}
greett();
greett();

//Instead of this we can write 
//1.takes one or more arguments

function multipleGreet(func, count){    //higher order function
    for(let i=1; i<=count; i++){
        func();
    }
}
let greettt = function() {
   console.log("hey");
}

multipleGreet(greettt, 4);

//Also write likr this

multipleGreet(function() {console.log("namaste")}, 6);

//2. Returns a function

let odd = function(n) {
    console.log(!(n%2 == 0));
}
console.log(odd(3));


let even = function(n) {
    console.log(n%2 == 0);
}
console.log(even(305));

//Instead of this we can write

function oddOrEvenFactory(request){

        if(request == "odd") {
            return odd = function(n) {
                console.log(!(n%2 == 0));
           }
        }else if(request == "even") {
            return even = function(n) {
                console.log(n%2 == 0);
          }
        }else {
            console.log("Wrong request!");
        }
}
//1.Make it odd
// let request = "odd";
// console.log(request);

// let func = oddOrEvenFactory(request);   //now odd will store in factory
// console.log(func);

// func(10);  //false
// func(1);   //true

//2.Make it even

let request = "even";
console.log(request);

let func = oddOrEvenFactory(request);   //now even will store in factory

console.log(func(8));  //true 

//Methods

const calculator = {
     number: 55,    //property

    add: function(a, b){   //functions
        return a+b;
    },

    sub: function(a, b){    //functions
        return a-b;
    },

    mul: function(a, b){    //functions
        return a*b;
    },
};

console.log(calculator);
console.log(calculator.number);
console.log(calculator.add);

console.log(calculator.add(1,2));
console.log(calculator.add(3,3));

console.log(calculator.sub(10,2));

console.log(calculator.mul(4,1));

//Method shorthand

const cal = { 
    add(a, b){
        return a+b;
    },
    sub(a, b){
        return a-b;
    }
};
console.log(cal);
console.log(cal.add(1,2));
console.log(cal.sub(1,2));