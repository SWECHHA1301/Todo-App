
let input_text = document.getElementById('input');
let add_to_btn = document.getElementById('add_btn');
let todo_list = document.getElementById('ol-list');
let currentTodoIndex = null;

// Get todos from localStorage
let todos_data = JSON.parse(localStorage.getItem('todos')) || [];

// Add and Edit function
const add_to_fun = () => {

    let input_data = input_text.value.trim();

    if (!input_data) return;

    // Edit todo
    if (currentTodoIndex !== null) {

        todos_data[currentTodoIndex] = input_data;

        localStorage.setItem('todos', JSON.stringify(todos_data));

        currentTodoIndex = null;
        add_to_btn.textContent = 'Add To Do';
        input_text.value = '';

        document.location.reload();
        return;
    }

    // Add new todo
    todos_data.push(input_data);

    localStorage.setItem('todos', JSON.stringify(todos_data));

    input_text.value = '';

    document.location.reload();
};

// Button click
add_to_btn.addEventListener('click', add_to_fun);

// Enter key
input_text.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        add_to_fun();
    }
});

// Display todos
todos_data.forEach((todo, index) => {

    let li = document.createElement('li');
    li.textContent = todo;

    // Button container
    let btn_container = document.createElement('div');
    btn_container.classList.add('btn-container');

    // Edit button
    let edit_btn = document.createElement('button');
    edit_btn.innerHTML = '<i class="fa-solid fa-pen-to-square"></i>';

    btn_container.appendChild(edit_btn);

    edit_btn.addEventListener('click', () => {

        input_text.value = todo;

        add_to_btn.textContent = 'Edit To Do';

        currentTodoIndex = index;
    });

    // Delete button
    let delete_btn = document.createElement('button');
    delete_btn.innerHTML = '<i class="fa-solid fa-trash"></i>';

    btn_container.appendChild(delete_btn);

    li.appendChild(btn_container);
    todo_list.appendChild(li);

    delete_btn.addEventListener('click', () => {

        todos_data.splice(index, 1);

        localStorage.setItem('todos', JSON.stringify(todos_data));

        alert('To do deleted');

        document.location.reload();
    });
});
