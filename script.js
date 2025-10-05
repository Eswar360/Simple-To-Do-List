let taskInput = document.getElementById("taskInput");
let addTask = document.getElementById("addTask");
let taskList = document.getElementById("taskList");

function showTasks() {
    taskList.innerHTML = "";
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach((task, index) => {
        let li = document.createElement("li");
        li.innerText = task.text;
        if (task.completed) li.classList.add("completed");

        li.addEventListener("click", () => {
            tasks[index].completed = !tasks[index].completed;
            localStorage.setItem("tasks", JSON.stringify(tasks));
            showTasks();
        });

        let del = document.createElement("button");
        del.innerText = "Delete";
        del.className = "delete-btn";
        del.addEventListener("click", () => {
            tasks.splice(index, 1);
            localStorage.setItem("tasks", JSON.stringify(tasks));
            showTasks();
        });

        li.appendChild(del);
        taskList.appendChild(li);
    });
}

addTask.addEventListener("click", () => {
    let task = taskInput.value.trim();
    if (task === "") return;
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push({ text: task, completed: false });
    localStorage.setItem("tasks", JSON.stringify(tasks));
    taskInput.value = "";
    showTasks();
});

showTasks();
