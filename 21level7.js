//this keyword
const student = {
    name: "Divya",
    age: 20,
    eng: 95,
    maths: 90,
    cs: 88,
    getAvg() {
        let avg = (eng + maths + cs)/3;  //eng is not defined
        console.log(avg);
    }
};

//Instead of we can write

const students = {
    name: "Divya",
    age: 20,
    eng: 95,
    maths: 90,
    cs: 88,
    getAvg() {
        console.log(this);  //student object ki values print hogi
        let avg = (this.eng + this.maths + this.cs)/3;  //so use "this"
        console.log(`${this.name} got avg marks =  ${avg}`);
    }
};

console.log(students);
console.log(students.getAvg()); //avg = 91


// function getAvg() {
//         console.log(this);   //window objcet will print
//     }
// getAvg();   

//try-catch

try {
    console.log(a);
} catch {
    console.log("ERROR: variable a doesnot define!")
}

//also write like this

try {
    console.log(a);
} catch(err) {
    console.log(err);
}

//Arrow function

const sum = (a, b) => {
    console.log(a+b);
}
console.log(sum(4, 4));

//single parameter ko parenthesis() nahi use kiya toh bhi chalega
const cube = n => {
    // console.log(n**3);
    return n*n*n;
}
console.log(cube(3));

const pow = (a, b) => {
    return a ** b;
}
console.log(pow(2, 3));


const greet = () => {
    console.log("Hello");
}
console.log(greet());

//Implicit return

const mul = (a, b) => (
    a * b
)
console.log(mul(9,2));
console.log(mul(1,2));

//Set Timeout

console.log("Hi there");

// setTimeout( () => {
//     console.log("Apna College");   //after 4 sec this will print
//  },4000);

console.log("Bye");


//Set Interval

console.log("Set Interval");
let id = setInterval( () => {
    console.log("1st College");  
 },2000);

console.log(id);   //2
clearInterval(id);  // to stop 

console.log("Set Interval 2nd");
let id2 = setInterval( () => {
    console.log("2nd College");  
 },4000);

console.log(id2);   //3
clearInterval(id2);


//this in arrow function

const student1 = {
     name: "Dee",
     marks: 88,
     prop: this //global scope (window object)
};
console.log(student1);

const a = 5;  //global scope

const student2 = {
     name: "Divya",
     marks: 100,
     prop: this,
     getName: function() {
        console.log(this);
        return this.name;
     }
};
console.log(student2);
console.log(student2.getName());


//Wrong use of this . useless bcz its taking parent scope
const student3 = {
     name: "Om",
     marks: 77,
     prop: this,
     getName: function() {
        console.log(this);
        return this.name;
     },
     getMarks: () => {
         console.log(this);
        return this.name;   //parent's scope

     }
};

console.log(student3.getName());
console.log(student3.getMarks());


//Q
const square = (n) => n * n;

console.log (square(4));

let id1 = setInterval(() => {
    console.log("Hello World");
}, 2000);

setTimeout(() => {
    clearInterval(id1);
    console.log("Clear Interval ran")
}, 10000);