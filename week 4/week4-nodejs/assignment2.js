const fs = require('fs');
const readline = require('readline');

// File to store todos
const TODO_FILE = 'todos.json';

// Helper function to load todos from the JSON file
function loadTodos() {
    if (!fs.existsSync(TODO_FILE)) {
        return [];
    }
    const data = fs.readFileSync(TODO_FILE);
    return JSON.parse(data);
}

// Helper function to save todos to the JSON file
function saveTodos(todos) {
    fs.writeFileSync(TODO_FILE, JSON.stringify(todos, null, 4));
}

// Function to add a new todo
function addTodo() {
    rl.question("Enter the todo: ", (todoTitle) => {
        const todos = loadTodos();
        todos.push({ title: todoTitle, done: false });
        saveTodos(todos);
        console.log(`Added: ${todoTitle}`);
        rl.close();
    });
}

// Function to delete a todo by index
function deleteTodo() {
    const todos = loadTodos();
    listTodos();
    rl.question("Enter the number of the todo to delete: ", (index) => {
        const todoIndex = parseInt(index) - 1;
        if (todoIndex >= 0 && todoIndex < todos.length) {
            const removedTodo = todos.splice(todoIndex, 1);
            saveTodos(todos);
            console.log(`Deleted: ${removedTodo[0].title}`);
        } else {
            console.log("Invalid index.");
        }
        rl.close();
    });
}

// Function to mark a todo as done by index
function markTodoDone() {
    const todos = loadTodos();
    listTodos();
    rl.question("Enter the number of the todo to mark as done: ", (index) => {
        const todoIndex = parseInt(index) - 1;
        if (todoIndex >= 0 && todoIndex < todos.length) {
            todos[todoIndex].done = true;
            saveTodos(todos);
            console.log(`Marked as done: ${todos[todoIndex].title}`);
        } else {
            console.log("Invalid index.");
        }
        rl.close();
    });
}

// Function to list all todos
function listTodos() {
    const todos = loadTodos();
    console.log("\nToDo List:");
    todos.forEach((todo, index) => {
        const status = todo.done ? "[Done]" : "[Not Done]";
        console.log(`${index + 1}. ${todo.title} ${status}`);
    });
}

// Set up readline interface
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Display the menu and handle user input
function displayMenu() {
    console.log("\nToDo CLI");
    console.log("1. Add a todo");
    console.log("2. Delete a todo");
    console.log("3. Mark a todo as done");
    console.log("4. List todos");
    console.log("5. Exit");

    rl.question("\nChoose an option: ", (choice) => {
        switch (choice) {
            case '1':
                addTodo();
                break;
            case '2':
                deleteTodo();
                break;
            case '3':
                markTodoDone();
                break;
            case '4':
                listTodos();
                rl.close();
                break;
            case '5':
                rl.close();
                break;
            default:
                console.log("Invalid option.");
                displayMenu();
        }
    });
}

// Start the CLI
displayMenu();
