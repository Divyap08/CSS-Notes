let todo = [];

let req = prompt("Please enter your request: ");
console.log(req);

while(true) {
    if(req == "quit"){
        console.log("Quitting app");
        break;
    }

    if(req == "list"){
         console.log("-------");

      for(let i=0; i<todo.length; i++){
        console.log(i, todo[i]);
      }
        console.log("-------");
    }
    else if(req == "add"){
        let task = prompt("Please enter your a task you want to add: ");
        todo.push(task);
        console.log("Task Added!");
    }
    else if(req == "delete"){
          let idx = prompt("Please enter task index for delete task : ");
          todo.splice(idx, 1);
          console.log("Task Deleted!");
    }
    else{
        console.log("Wrong request: Please select from 'add','delete','list','quit'. ");
    }
    req = prompt("Please enter your request: ");
}
