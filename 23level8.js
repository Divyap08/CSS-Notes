//forEach

let arr = [1, 2, 3, 4, 5];

let print = function(el) {
    console.log(el);
};

arr.forEach(print);

// 2

let div = [11,12,13,14];

let print1 = function(ab){
   console.log(ab); 
};

div.forEach(print1);

// OR

let arr1 = [2, 3, 4, 5,6];

arr1.forEach (function (el) {
        console.log(el);
});

//Arrow function

arr1.forEach((el) => {
    console.log(el);
});

//3

let arr2 = [{
    name: "Dee",
    marks: 98
},{
   name: "Divya",
   marks: 90
},{
    name: "Div",
    marks: 88
}]

console.log(arr2);

arr2.forEach((student) => {
    console.log(student);
    console.log(student.marks);
})

//Map

let num = [1,2,3,4];

let double = num.map((el) => {
    return el * el;
});
console.log(double);

 //2 (refer previous 3rd)

let gpa = arr2.map((el)=> {
    return el.marks/10;
 });
console.log(gpa);

//Filter

let nums = [1,2,3,4,5,6,7,8,9,10];

let answer = nums.filter((el) => {
    // return el % 2 == 0;     //return even 
    //  return el % 2 != 0;     //return odd
       return el < 4;              //less than 4
});
 console.log(answer);

 //4. Every

let th=  [2,4,5,6].every( (el => (el % 2 == 0 )));
console.log(th);

let th2=  [2,4,8,6].every( (el => (el % 2 == 0 )));
console.log(th2);

//some

let th3=  [2,4,5,6].some( (el => (el % 2 == 0 )));
console.log(th3);

//Reduce

let nos =  [1,2,3,4];
let final = nos.reduce( (res, el) => {
    console.log(res);
    return res + el;
});
console.log(final);

//
console.log("Finding maximum in an array");
let vip = [1,3,6,88,9];
let max = vip.reduce( (max, el ) => {
    if(max < el ){
        return el;
    }else {
        return max;
    }
});

console.log(max);

//
console.log("Finding multiplies of 10 present in an array or not");

let ab =  [10,20,30,40,50,60,70,80,90,100].every( (el => (el % 10 == 0 )));
console.log(ab);

//

console.log("Finding minimum in an array");

// let vip1 = [3,6,2.2,88,9];
// let min = vip1.reduce( (min, el ) => {
//     if(min < el ){
//         return min;
//     }else {
//         return el;
//     }
// });
// console.log(min);

//making function

function getMin(vip1) {

    let min = vip1.reduce( (min, el ) => {
    if(min < el ){
        return min;
    }else {
        return el;
    }
});

return min;
}
 let vip1 = [1,3,6,88,9];
 console.log(getMin(vip1));

 console.log(getMin([4,3.1,7,6,8]));

 console.log(getMin([4,-1,-7,6,8]));

 //Default Parameter

 console.log("Default Parameter");

 function sum2(a,b=4) {
    return a+b;
 }

 console.log(sum2(4));

 console.log(sum2(1,1));

 console.log(sum2());

 //not valid in JS

  function sum21(a=3,b) {
    return a+b;
 }
  console.log(sum21(1,3));  //a=1  b=3

   console.log(sum21(1));    //a=1 b=undefined

//Spread

let array = [1,2,3,4,6,2,1];

Math.min(...array);
console.log(...array);

console.log(..."DivyaPatil");

//Spread with array literals

let array1 = [1,2,3,4,6,2,1,3,7];

let newArray = [...array1];

newArray.push(308);
console.log(newArray);

console.log(array1);

let name = [..."bye"];
console.log(name);

//togther

let odd = [1,3,5,7,9];
let even = [2,4,6,8,10];

let newOE = [...odd, ...even];  //first odd then even
console.log(newOE);

let newEO = [...even, ...odd];   //first even then odd
console.log(newEO);

//with object literals

const data = {
    email : "abc@gmail.com",
    pass : "gfcf",
};

const dataCopy = { ...data, id:123, country:'uk'};

console.log(dataCopy);

//

let oddN = [1,3,5,7,9]; //value
let obj1 = {...arr};    //obj -> key:value
console.log(obj1);      //index is key 

let obj2 = {..."hello"};
console.log(obj2);

//Rest

function sum1(...args){
    for(let i=0;i<args.length;i++) {
        console.log("you gave us: ", args[i]);
    }
}
console.log(sum1(1));
console.log(sum1(1,8));
console.log(sum1(1,4,6,9));

//

function add(...args){
    return args.reduce((add ,el) => add + el);
}

console.log(add(1));
console.log(add(1,8));
console.log(add(4,4));

console.log("Finding minimum");


function minimum(...args){
    return args.reduce((minimum , el ) => {
        if(minimum > el){
            return el;
        } else{
            return minimum;
        }
    })
}

console.log(minimum(9,3,-2));
console.log(minimum(1,8));

//with new parameter

function minimump(msg, ...args){
    console.log(msg);
    return args.reduce((minimump , el ) => {
        if(minimump > el){
            return el;
        } else{
            return minimump;
        }
    })
}
console.log(minimump("This is minimum",4,5,0));
console.log(minimump(1111,4,5,0));

//this 1111 store in msg

//Destructuring

let names = ["Ab","Bc","Cd","De"];
let [winner, runnerup] = names;
console.log(winner, runnerup);

//using rest concept

let nam = ["Ab","Bc","Cd","De","Ef","Fg","Ghs"];
let [win, run, ...others] = nam;
console.log(winner, runnerup,others);

//Destructuring with objects

const stud = {
    name : "Dee",
    class: 9,
    age: 14,
    sub: ["hindi","eng","sci"],
    username: "dee8",
    password: 1234,
    favdish: "bhel",
    mark: "A+"
};

// let username = stud.username;
// let password = stud.password;

// console.log(username);

//instead we use destructuring 


// let {username, password} = stud;
// console.log(username);

let {username:user, password, city="pune", favdish="samosa",mark:grade = "O"} = stud; //new value bhi de sakte hai
console.log(user);
console.log(city);
console.log(favdish); //old value hi aayegi bcz higher precedence order
console.log(grade);
//console.log(mark);//error