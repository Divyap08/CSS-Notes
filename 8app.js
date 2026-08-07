console.log("1");
console.log("2");
console.log("3");
console.log("4");

// so instead of this we use loops

//1. for loop

console.log("Forward");
for (let i=1; i<=5; i++) {
    console.log(i);
}

console.log("Backward");
for (let i=11; i>=8; i--){
    console.log(i);
}

console.log("Even num in backward");
for (let i=10; i>=2; i=i-2){
    console.log(i);
}

console.log("Even num in forward");
for (let i=2; i<=10; i=i+2){
    console.log(i);
}

console.log("Odd num");
for (let i=1; i<=15; i=i+2){
    console.log(i);
}

console.log("Odd num in backward");
for (let i=15; i>=1; i=i-2){
    console.log(i);
}

//Print multiplication Table

console.log("Multiplication Table of 5:");
for(let i=5; i<=50; i=i+5){
   console.log(i);
}

console.log("Multiplication Table of 4:");
for(let i=4; i<=40; i=i+4){
   console.log(i);
}

// Ask user for input

// console.log("Ask user for input: ");
// let n = prompt("Write your number:");
// n = parseInt(n);

// for(let i=n; i<=n*10; i=i+n){
//    console.log(i);
// }


//Nested For Loop

console.log("Nested For Loop");

for(let i=1; i<=3; i++){
    console.log(`Outer loop ${i}`);
    for(let j=1; j<=3; j++){
        console.log(j);
    }
}

//While loop

console.log("While Loop");
let i = 1;

while(i<=5) {
    console.log(i);
    i++;
}
console.log("While Loop in backward");
let j = 5;

while(j>=1) {
    console.log(j);
    j--;
}

console.log("Even");
let k = 2;

while(k<=10) {
    console.log(k);
    k = k+2;
}

//Break

console.log("Without Break");

let d = 1;
while(d<=5) {
    console.log(d);
    d++;
}

console.log("Using Break");
let s = 1;
while(s<=5) {
    if(s == 3){
        break;
}
console.log(s);
s++;
}

//Loops with Array

console.log("Loops with Array");
let fruit = ["mango","apple","banana","litchi","orange"];

for(let i=0; i<fruit.length; i++){
    console.log(i, fruit[i]);
}   

console.log("Loops with Array and push");

let fruits = ["mango","apple","banana","litchi","orange"];
fruits.push("stawberry");
for(let i=0; i<fruits.length; i++){
    console.log(i, fruits[i]);
}   

console.log("Loops with Array using Reverse");
let fruitss = ["mango","apple","banana","litchi","orange"];

for(let i=fruitss.length-1; i>=0; i--){
    console.log(i, fruitss[i]);
}   

//Nested Loops with Nested Array

console.log("Nested Loops with Nested Array");

let fav = [
    ["sitaare","gehrahua","terimerikahani"] ,
    ["barbaad","hamrah","kasam"]
    ];

for(let f=0; f<fav.length; f++){
    // console.log(`List ->${f}`);  //0 se start 
    console.log(`List ->${f+1}`);   //1 se start

    for(let g=0; g<fav[f].length; g++){
        console.log(fav[f][g]);
    }
}

//for of loop

console.log("for of loop");

let colors = ["pink","red","black","purple"]
for(color of colors){
    console.log(color);
}

console.log("Individual elements print");
for(char of "divya"){
    console.log(char);
}

//Nested for of

console.log("Nested for of loop");

let colour = [
    ["pink","red","black"],
    ["yellow","green","violet"]  
]; 
for(colours of colour){
    for(list of colours){
        console.log(list);
    }
  
}