// let smallImages = document.getElementsByClassName("oldImg");

// for(let i=0; i<smallImages.length; i++) {
//    smallImages[i].src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSroKr-gFMLy0Sksr4Pq1HfVmNKgkEyQzURoEJDsVRPOC1EEgnjln8D_FFq&s=10";
//    console.log(`value of image no ${i} is changed.`)

// }
// //Query selector

// console.dir(document.querySelector("h1"));

// console.dir(document.querySelectorAll("div a"));

//for changing box  text color 

// let links = document.querySelectorAll(".box a");

// // for(let i=0; i<links.length; i++){
// //    links[i].style.color = "yellow";
// // }

// for(link of links) {
//    link.style.color = "purple";
// }


//exam

let p1 = document.createElement('p');
p1.innerText = "Hey,I'm Dee";
document.querySelector('body').append(p1);

p1.classList.add('red');


let h2 = document.createElement('h2');
h2.innerText = "Hey,I'm Dee";
document.querySelector('body').append(h2);

h2.classList.add('blue');


let div = document.createElement('div');
let h1 = document.createElement('h1');
let p2 = document.createElement('p2');

h1.innerText = "inner div";
p2.innerText = "inner p";

div.append(h1);
div.append(p2);
document.querySelector('body').prepend(div);
// document.querySelector('body').append(div);

div.classList.add('box');