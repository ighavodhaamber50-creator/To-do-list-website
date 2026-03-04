// script.js
// document.getElementById('addTaskButton').addEventListener('click', addTask);

// function addTask() {
//     const taskInput = document.getElementById('taskInput');
//     const taskText = taskInput.value;

//     if (taskText === "") {
//         alert("Please enter a task.");
//         return;
//     }

//     const li = document.createElement('li');
//     li.textContent = taskText;

//     const deleteButton = document.createElement('button');
//     deleteButton.textContent = 'Delete';
//     deleteButton.addEventListener('click', function() {
//         li.remove();
//     });

//     li.appendChild(deleteButton);
//     document.getElementById('taskList').appendChild(li);
//     taskInput.value = ""; // Clear the input
// }