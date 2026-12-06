const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../todos.json');

// Đọc danh sách công việc từ file JSON
function getAllTodos() {
    if (!fs.existsSync(dataPath)) {
        fs.writeFileSync(dataPath, JSON.stringify([]));
    }
    const data = fs.readFileSync(dataPath, 'utf-8');
    return JSON.parse(data);
}

// Lưu danh sách công việc vào file JSON
function saveTodos(todos) {
    fs.writeFileSync(dataPath, JSON.stringify(todos, null, 2));
}

// Thêm công việc mới
function addTodo(title, priority) {
    const todos = getAllTodos();
    const newTodo = {
        id: Date.now().toString(),
        title: title,
        priority: priority || 'Trung bình',
        completed: false
    };
    todos.push(newTodo);
    saveTodos(todos);
}

// Đổi trạng thái hoàn thành hoặc chưa hoàn thành
function toggleTodo(id) {
    const todos = getAllTodos();
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveTodos(todos);
    }
}

// Xóa công việc
function deleteTodo(id) {
    let todos = getAllTodos();
    todos = todos.filter(t => t.id !== id);
    saveTodos(todos);
}

module.exports = { getAllTodos, addTodo, toggleTodo, deleteTodo };