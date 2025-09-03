//Get form and input elements for easier access
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

//Load tasks from local storage on initial page load
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

//Function to save the current tasks array to local storage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

//Function to dynamically render all tasks from our array to the page
function renderTasks() {
    todoList.innerHTML = '';
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.dataset.id = task.id;
        li.classList.toggle('completed', task.completed);
        li.innerHTML = `
            <span class="todo-text">${task.text}</span>
            <input type="text" class="edit-input" value="${task.text}">
            <div class="todo-actions">
                <button class="complete-btn" title="Mark as complete">✔️</button>
                <button class="edit-btn" title="Edit task">✏️</button>
                <button class="delete-btn" title="Delete task">❌</button>
            </div>
        `;
        todoList.appendChild(li);
    });
}

//Event listener for form submission to add new tasks
todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const taskText = todoInput.value.trim();
    if (taskText === '') return;

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();
    todoInput.value = '';
});

//Use event delegation on the to-do list to handle clicks on buttons
todoList.addEventListener('click', (e) => {
    const target = e.target;
    const listItem = target.closest('li');
    if (!listItem) return;

    const taskId = parseInt(listItem.dataset.id);

    if (target.classList.contains('delete-btn')) {
        tasks = tasks.filter(task => task.id !== taskId);
        saveTasks();
        renderTasks();
    } else if (target.classList.contains('complete-btn')) {
        tasks = tasks.map(task => {
            if (task.id === taskId) {
                task.completed = !task.completed;
            }
            return task;
        });
        saveTasks();
        renderTasks();
    } else if (target.classList.contains('edit-btn')) {
        const span = listItem.querySelector('.todo-text');
        const input = listItem.querySelector('.edit-input');

        // Toggle the 'editing' class
        listItem.classList.toggle('editing');

        // Focus the input field if it's visible
        if (listItem.classList.contains('editing')) {
            input.focus();
        }

        // Save the edited task when the user presses Enter or clicks outside
        input.addEventListener('blur', () => {
            const newText = input.value.trim();
            if (newText !== '') {
                tasks = tasks.map(task => {
                    if (task.id === taskId) {
                        task.text = newText;
                    }
                    return task;
                });
                saveTasks();
                renderTasks();
            } else {
                // If input is empty, revert to original text
                renderTasks();
            }
        });
    }
});

// Initial render of tasks when the page loads
document.addEventListener('DOMContentLoaded', renderTasks);