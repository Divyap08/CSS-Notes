const student = {
    name: "Dee",
    age: 20,
    marks: 9.7,
    city: "pune"
};
console.log(student);

const item = {
    price: 99.99,
    discount: 18,
    color: ["pink","red"]   //array store in object
};
console.log(item);

//create object literal for the properties of thread/twitter post

const post = {
    username: "@divyapatil",
    content: "This is my #FirstPost",
    likes: 180,
    reposts: 8,
    tags: ["@infinity","@forever"]
};
console.log(post);
console.log(post["content"]);
console.log(post["likes"]);
console.log(post.username);  //frequenly used
console.log(post.tags);

let prop = "reposts";
console.log(post[prop]);  //8
console.log(post.prop);   //error =  undefined

let demo = {
    1: "a",
    2: "b",
    true: "c",
    null: "d",      //here "null" will be treated as string not keyword(null)
    undefined: "e"
};
console.log(demo);
console.log(demo[1]);    //here key 1 is converted into string
console.log(demo[null]);
//console.log(demo.2);    //error

let demos = {
    name: "Divya",
    age: 20,
    marks: 9.7,
    city: "Pune"
};
console.log(demos);
console.log(demos.city);

console.log(demos.city = "Mumbai");   //updating value of existing key
console.log(demos);

console.log(demos.gender = "female");  // adding new key-value pair
console.log(demos);

console.log(demos.marks = "O");   //updating value of key into different datatype is possible
console.log(demos);

console.log(demos.marks = [99,98]);
console.log(demos);

console.log(delete demos.age);
console.log(demos);


//Object of object
console.log("Nested Object");

const classInfo = {
    aman:{
        grade: "O",
        city: "Delhi"
    },
    shradha:{
        grade: "A+",
        city: "Pune"
    },
    karan:{
        grade: "A",
        city: "Mumbai"
    }
}
console.log(classInfo);

console.log(classInfo.karan);
console.log(classInfo.karan.grade);
console.log(classInfo.karan.city = "Katraj");
console.log(classInfo.karan.city);
console.log(classInfo.karan);

//Array of Object

console.log("Array of Object");

const studInfo = [
    {
        name: "Aman",
        grade: "A"
    },
    {
        name: "Dee",
        grade: "A+"
    },
    {
        name: "Vij",
        grade: "B"
    }
];

console.log(studInfo);
console.log(studInfo[1]);
console.log(studInfo[1].name);
console.log(studInfo[0].name = "Werg");
console.log(studInfo[0]);
console.log(studInfo[1].gender = "female");
console.log(studInfo[1]);

//Maths Object

console.log("Maths Methods");
console.log(Math.abs(20));
console.log(Math.abs(-20));
console.log(Math.abs(-20.8));

console.log(Math.pow(2,4));

console.log(Math.floor(7.99));
console.log(Math.floor(-5.5));

console.log(Math.ceil(7.9));
console.log(Math.ceil(4.00001));
console.log(Math.ceil(-5.5));

console.log(Math.random());
console.log(Math.random());

// Random no generate 0 to 9
console.log("Generate Random");

let step1 = Math.random();
console.log(step1);

let step2 = step1*10;
console.log(step2);

let step3 = Math.floor(step2) ;
console.log(step3);

//to generate 1 to 10 (this never give 0)
console.log(Math.floor(Math.random() * 10) + 1);

//to generate 1 to 100 
console.log(Math.floor(Math.random() * 100) + 1);

//to generate 1 to 5
console.log(Math.floor(Math.random() * 5) + 1);
console.log(Math.floor(Math.random() * 5) + 1);
console.log(Math.floor(Math.random() * 5) + 1);
console.log(Math.floor(Math.random() * 5) + 1);
console.log(Math.floor(Math.random() * 5) + 1);

//to generate 0 to 5
console.log(Math.floor(Math.random() * 5));
console.log(Math.floor(Math.random() * 5));
console.log(Math.floor(Math.random() * 5));
console.log(Math.floor(Math.random() * 5));
console.log(Math.floor(Math.random() * 5));  //check thiss

//to generate 21 to 25
console.log(Math.floor(Math.random() * 5) + 20 );