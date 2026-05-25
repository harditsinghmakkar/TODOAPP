const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

/* DISPLAY TASKS */

function displayTasks(){

  taskList.innerHTML = "";

  tasks.forEach((task, index) => {

    const taskDiv = document.createElement("div");
    taskDiv.classList.add("task");

    taskDiv.innerHTML = `

      <div class="task-left">

        <input 
          type="checkbox" 
          ${task.completed ? "checked" : ""}
          onchange="toggleComplete(${index})"
        >

        <span class="task-name ${task.completed ? "completed" : ""}">
          ${task.name}
        </span>

      </div>

      <div class="icons">

        <i class="fa-solid fa-pen"
           onclick="editTask(${index})"></i>

        <i class="fa-solid fa-xmark"
           onclick="deleteTask(${index})"></i>

      </div>
    `;

    taskList.appendChild(taskDiv);

  });

}

/* ADD TASK */

taskInput.addEventListener("keypress", function(e){

  if(e.key === "Enter"){

    e.preventDefault();

    const taskText = taskInput.value.trim();

    if(taskText === ""){
      return;
    }

    tasks.push({
      name: taskText,
      completed:false
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();

    taskInput.value = "";

  }

});

/* COMPLETE TASK */

function toggleComplete(index){

  tasks[index].completed = !tasks[index].completed;

  localStorage.setItem("tasks", JSON.stringify(tasks));

  displayTasks();

}

/* DELETE TASK */

function deleteTask(index){

  tasks.splice(index,1);

  localStorage.setItem("tasks", JSON.stringify(tasks));

  displayTasks();

}

/* EDIT TASK */

function editTask(index){

  const newTask = prompt(
    "Edit your task:",
    tasks[index].name
  );

  if(newTask !== null && newTask.trim() !== ""){

    tasks[index].name = newTask;

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();

  }

}

displayTasks();