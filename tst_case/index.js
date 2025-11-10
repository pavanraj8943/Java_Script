// let tasks = [];

// document.getElementById("add").addEventListener("click",()=>{
//   const taskInput = document.getElementById('taskInput');
//   const taskText = taskInput.value.trim();
//   if (taskText === "") {
//     alert("Please enter a task");
//     return;
//   }

//   tasks.push({ text: taskText, completed: false });
//   taskInput.value = "";
//   displayTasks();
// }) 

// function displayTasks() {
//   const tbody = document.querySelector('#taskTable tbody');
//   tbody.innerHTML = "";

//   tasks.forEach((task, index) => {
//     const row = document.createElement('tr');

//     row.innerHTML = `
//       <td>${index + 1}</td>
//       <td class="${task.completed ? 'completed' : ''}">${task.text}</td>
//       <td><input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleStatus(${index})"></td>
//       <td><button onclick="editTask(${index})">Edit</button></td>
//       <td><button onclick="deleteTask(${index})">Delete</button></td>
//     `;
//     tbody.appendChild(row);
//   });
// }

// function toggleStatus(index) {
//   tasks[index].completed = !tasks[index].completed;
//   displayTasks();
// }

// function editTask(index) {
//   const newTask = prompt("Edit your task:", tasks[index].text);
//   if (newTask !== null && newTask.trim() !== "") {
//     tasks[index].text = newTask.trim();
//     displayTasks();
//   }
// }

// function deleteTask(index) {
//   if (confirm("Are you sure you want to delete this task?")) {
//     tasks.splice(index, 1);
//     displayTasks();
//   }
// }

// const person = {
//     firstName: "John",
//     lastName: "Doe",

//     get fullName() {
//       return `${this.firstName} ${this.lastName}`;
//     }
//   };

//   console.log(person.fullName); 


const bankAccount = {
    _balance: 1000,  


    get balance() {
      return `Your current balance is $${this._balance}`;
    },


    set balance(amount) {
   
        this._balance = amount;
        console.log(`✅ Balance updated to $${this._balance}`);
      
    }
  };


  console.log(bankAccount.balance);  

  bankAccount.balance = 1500;        




const person = {
    firstName: "John",
    lastName: "Doe",

    set fullName(name) {
        const parts = name.split(" ");
        this.firstName = parts[0];
        this.lastName = parts[1];
    }
};

person.fullName = "Alice Smith";

console.log(person.firstName);
console.log(person.lastName);  