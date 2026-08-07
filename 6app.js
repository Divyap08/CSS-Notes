// let student1 = "aman";
// let student2 = "shradha";
// let student3 = "divya";
// instaed of this we create Array

let students = ["aman","shradha","divya"];
console.log(students);

let numm = [2,4,6,8];
console.log(numm);
console.log(numm[2]);    //6

//Creating Array

let m = [11,22,33];
console.log(m);

let n = ["rm","ud","hl"];
console.log(n);

let j = ["Dee",20,5.8];
console.log(j);
console.log(n.length);    //3
console.log(j[0][0]);     //D

let w = [];   //empty array
console.log(w);

console.log(typeof(n));   //object

//Array are Mutable

let fruit = ["mango","apple","litchi"];
console.log(fruit);                     //  ['mango', 'apple', 'litchi']

fruit[0] = "guava";
console.log(fruit);                     //  ['guava', 'apple', 'litchi']

fruit[1] = "stawberry";
console.log(fruit);                     //  ['guava', 'stawberry', 'litchi']

fruit[10] = "papaya";
console.log(fruit);                      //  ['guava', 'stawberry', 'litchi', empty × 7, 'papaya']

//Array Methods

//1.Push = add to end

let cars = ["audi","bmw","xuv","toyoto"];
console.log(cars);

cars.push("purshe");
console.log(cars);


//2. Pop = delete from end & return it

cars.pop();
console.log(cars);

//3. Unshift = add to start

cars.unshift("GT5RS");
console.log(cars);

//4. Shift = delete from start & return it

cars.shift();
console.log(cars);

//Practice Q

let start = ["january","july","march","august"];
console.log(start);

start.shift();
start.shift();
console.log(start);

start.unshift("june");
console.log(start);

start.unshift("july");
console.log(start);


//Indexof

let color = ["red","pink","black"];
console.log(color);
console.log(color.indexOf("pink"));
console.log(color.indexOf("black"));
console.log(color.indexOf("green"));

//Includes = search for value

console.log(color.includes("black"));
console.log(color.includes("green"));

//Concat = merge

let color2 = ["orange","white"];

console.log(color.concat(color2));   //NEW array will create   ['red', 'pink', 'black', 'orange', 'white']

console.log(color2.concat(color));   //   ['orange', 'white', 'red', 'pink', 'black']

//Reverse

//original  color = ["red","pink","black"];
console.log(color.reverse());   //['black', 'pink', 'red']


//Slice = gives copies of portion    copy return krega

let food = ["Pizza","Burger","Coffee","Tea","Mojito"];
console.log(food.slice());       // ['Pizza', 'Burger', 'Coffee', 'Tea', 'Mojito']
console.log(food.slice(2));      // ['Coffee', 'Tea', 'Mojito']
console.log(food.slice(1,4));    // ['Burger', 'Coffee', 'Tea']
console.log(food.slice(-3));     // ['Coffee', 'Tea', 'Mojito']

//Splice = start,deleteCount,item0...itemN      original array change krega

console.log(food);                                // ['Pizza', 'Burger', 'Coffee', 'Tea', 'Mojito']
console.log(food.splice(3));                      // ['Tea', 'Mojito']
console.log(food);                                // ['Pizza', 'Burger', 'Coffee']

console.log(food.splice(0,1));                    // ['Pizza']
console.log(food);                                // ['Burger', 'Coffee']

console.log(food.splice(0,1,"juice","milk"));     // ['Burger']
console.log(food);                                // ['juice', 'milk', 'Coffee']

console.log(food.splice(0,0,"Water","Veggies"));  // []
console.log(food);                                // ['Water', 'Veggies', 'juice', 'milk', 'Coffee']

console.log(food.splice(1,0,"Drink"));           //[]
console.log(food);                               // ['Water', 'Drink', 'Veggies', 'juice', 'milk', 'Coffee']

console.log(food.splice(1,1,"RICE"));            //['Drink']
console.log(food);                               // ['Water', 'RICE', 'Veggies', 'juice', 'milk', 'Coffee']

//sort

let ok = ["d","c","a","b"];
console.log(ok.sort());

let man = [30,40,10,4];    //Number will not sort bcz number will convert into string and string will sort 
console.log(man.sort());

//Practice Q

let p = ["jan","jul","mar","aug"];
console.log(p);

console.log(p.splice(0,2,"jul","june"));
console.log(p);


let lang = ["c","c++","html","js","python","java","c#","sql"];
console.log(lang);
console.log(lang.reverse().indexOf("js"));

//Array Refernce

let key = [1];
let val = [1];

console.log(key == val);   //false

let arr = ["a","b","c"];
console.log(arr);

let arrCopy = arr;
console.log(arrCopy);

console.log(arr == arrCopy);   //true

arr.push("e");

console.log(arr);         // ['a', 'b', 'c', 'e']
console.log(arrCopy);     // ['a', 'b', 'c', 'e']

arrCopy.pop();

console.log(arrCopy);      //['a', 'b', 'c']
console.log(arr);          //['a', 'b', 'c']

//value same hoga but address nahi so
arrCopy = ["a","b","c"];
arrCopy.pop();
console.log(arrCopy);       // ['a', 'b']
console.log(arr);           //['a', 'b', 'c']


//Constant Array

const g = 10;
console.log(g);

// g = 8;            //Assignment to constant variable is not possible
// console.log(g);

const array = [1,2,3];
console.log(array);

array.push(4);
console.log(array);   //[1, 2, 3, 4]

// array = [1,2,5];      //Assignment to constant variable is not possible
// console.log(array);  

//Nested Array

let nest = [ [2, 4], [3, 6], [4, 8] ];
console.log(nest); 
console.log(nest[0].length);      //2
console.log(nest[0][1]);          //4
console.log(nest[1][1]);          //6
console.log(nest[2][0]);          //4

//Practice Q

let tictoctoe = [ ["X",null,"1"], [null,"X",null], ["1",null,"X"] ];
console.log(tictoctoe);
console.log(tictoctoe[0][1] = "D");  // changing [0][1] null to o

console.log(tictoctoe[1][2] = "8");







              
