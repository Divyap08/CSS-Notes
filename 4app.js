//Trim Method  = it doesnot edit string it create new string

let msg = "    Hey   ";
console.log(msg.trim());   //new string is created
console.log(msg);   //old remains same

let msgg = "    He y   ";
msgg.trim();
console.log(msgg.trim());

// let pass = prompt("Enter your password: ");
// console.log(pass.trim());


//Uppercase & Lowercase method

let namee = "IloveCoding";
console.log(namee.toUpperCase()); 
console.log(namee.toLowerCase()); 

//indexof 
console.log(namee.indexOf("o")); 
console.log(namee.indexOf("v"));
console.log(namee.indexOf("d")); 


//method chaining

let namme = "   Deeeva    ";
console.log(namme.toUpperCase().trim()); 
console.log(namme.trim().toLowerCase()); 

//Slice

let nammme = "DivyaPatil";

let newName = nammme.slice(5); 
console.log(newName);

let newNammme = nammme.slice(0,5);
console.log(newNammme);

let newNammmme = nammme.slice(-5);   //length-5 10-5=5 so 5 se sab print hoga
console.log(newNammmme);

//Replace

let love = "IloveCoding";

console.log(love.replace("love","do"));
console.log(love);
console.log(love.replace("d","ok"));

//Repeat
let lovee = "Deeva:)";

console.log(lovee.repeat(4));

//Practice Question

let msggg = "   help!   ";
console.log(msggg.trim().toUpperCase());

let clg = "ApnaCollege";
console.log(clg.slice(4,9));
console.log(clg.indexOf("na"));
console.log(clg.replace("Apna","Our"));
console.log(clg.slice(-7).replace("l","t").replace("o","i"));
console.log(clg.slice(4).replace("C","V"));



