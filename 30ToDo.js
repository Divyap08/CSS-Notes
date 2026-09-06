//learning purpose 1st try

// let inp = document.querySelector("input");
// let btn = document.querySelector("button");
// let ul = document.querySelector("ul");

// btn.addEventListener("click", function() {
//     console.log(inp.value);              //when btn clicked input value will print in console
//     inp.value = "";                      //after enter data will reset
// });

//2nd try

// let inp = document.querySelector("input");
// let btn = document.querySelector("button");
// let ul = document.querySelector("ul");

// btn.addEventListener("click", function() {
//   let item = document.createElement("li");              // for print list in browser        
//   item.innerText = inp.value;
//   ul.appendChild(item);
//   inp.value = ""; 
// });

//3rd try  -> add delete button for all task

// let inp = document.querySelector("input");
// let btn = document.querySelector("button");
// let ul = document.querySelector("ul");

// btn.addEventListener("click", function() {
//   let item = document.createElement("li");
//   item.innerText = inp.value;


//   let btnDel = document.createElement("button");
//   btnDel.innerText = "Delete";
//   btnDel.classList.add("delete");

//   ul.appendChild(item);
//   item.appendChild(btnDel);

//   inp.value = ""; 
// });


 
//  --> For delete item    (yeh new item/task prr apply nahi ho raha so)

// let btnDels =  document.querySelectorAll(".delete");
// for(btnDel of btnDels) {

//     btnDel.addEventListener("click", function(){
        

//     let par = this.parentElement;  
//     console.log(par);
//     par.remove();
    
    
//     });
// }


//4th 

let inp = document.querySelector("input");
let btn = document.querySelector("button");
let ul = document.querySelector("ul");

btn.addEventListener("click", function() {
  let item = document.createElement("li");
  item.innerText = inp.value;


  let btnDel = document.createElement("button");
  btnDel.innerText = "Delete";
  btnDel.classList.add("delete");

  ul.appendChild(item);
  item.appendChild(btnDel);

  inp.value = ""; 
});


// for applying delete funtionality to  new items

ul.addEventListener("click", function(event){
    if (event.target.nodeName == "BUTTON") {
    
    let listItem = event.target.parentElement;
    listItem.remove();
    }
});


