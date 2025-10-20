// Select elements
const taskNameInput = document.getElementById('taskName');
const taskDateInput = document.getElementById('taskDate');
const taskTimeInput = document.getElementById('taskTime');
const taskListSelect = document.getElementById('taskList');
const addTaskBtn = document.getElementById('addTaskBtn');
const listsContainer = document.getElementById('listsContainer');

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Add task
addTaskBtn.addEventListener('click', () => {
    const name = taskNameInput.value.trim();
    const date = taskDateInput.value;
    const time = taskTimeInput.value;
    const list = taskListSelect.value;

    if (!name) return alert("Please enter a task name.");

    const newTask = {
        id: Date.now(),
        name,
        date,
        time,
        list,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();
    taskNameInput.value = '';
    taskDateInput.value = '';
    taskTimeInput.value = '';
});

// Save tasks to localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Render tasks grouped by lists
function renderTasks() {
    const lists = [...new Set(tasks.map(task => task.list))];
    listsContainer.innerHTML = '';

    lists.forEach(listName => {
        const listDiv = document.createElement('div');
        listDiv.className = 'list';

        const title = document.createElement('h2');
        title.textContent = listName;
        listDiv.appendChild(title);

        const listTasks = tasks.filter(task => task.list === listName);

        listTasks.forEach(task => {
            const taskDiv = document.createElement('div');
            taskDiv.className = 'task-item';
            if (task.completed) taskDiv.classList.add('completed');

            const taskInfo = document.createElement('div');
            taskInfo.textContent = `${task.name} ${task.date ? ' | ' + task.date : ''} ${task.time ? ' ' + task.time : ''}`;

            const actionsDiv = document.createElement('div');
            actionsDiv.className = 'task-actions';

            // Complete button
            const completeBtn = document.createElement('button');
            completeBtn.textContent = task.completed ? 'Undo' : 'Complete';
            completeBtn.addEventListener('click', () => {
                task.completed = !task.completed;
                saveTasks();
                renderTasks();
            });

            // Edit button
            const editBtn = document.createElement('button');
            editBtn.textContent = 'Edit';
            editBtn.addEventListener('click', () => {
                const newName = prompt('Edit task name:', task.name);
                if (newName !== null) task.name = newName;
                const newDate = prompt('Edit date (YYYY-MM-DD):', task.date);
                if (newDate !== null) task.date = newDate;
                const newTime = prompt('Edit time (HH:MM):', task.time);
                if (newTime !== null) task.time = newTime;
                saveTasks();
                renderTasks();
            });

            // Delete button
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Delete';
            deleteBtn.addEventListener('click', () => {
                tasks = tasks.filter(t => t.id !== task.id);
                saveTasks();
                renderTasks();
            });

            actionsDiv.appendChild(completeBtn);
            actionsDiv.appendChild(editBtn);
            actionsDiv.appendChild(deleteBtn);

            taskDiv.appendChild(taskInfo);
            taskDiv.appendChild(actionsDiv);

            listDiv.appendChild(taskDiv);
        });

        listsContainer.appendChild(listDiv);
    });
}

// Initial render
renderTasks();
