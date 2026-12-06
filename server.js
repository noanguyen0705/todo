const express = require('express');
const path = require('path');
const todoModel = require('./models/todoModel');

const app = express();
const PORT = 3000;

// Cấu hình EJS làm giao diện và đọc dữ liệu từ Form
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));

// 1. Trang chủ: Hiển thị danh sách và thống kê
app.get('/', (req, res) => {
    const todos = todoModel.getAllTodos();
    const total = todos.length;
    const completed = todos.filter(t => t.completed).length;
    const remaining = total - completed;

    res.render('index', { todos, total, completed, remaining });
});

// 2. Thêm công việc mới
app.post('/add', (req, res) => {
    const { title, priority } = req.body;
    if (title && title.trim() !== '') {
        todoModel.addTodo(title.trim(), priority);
    }
    res.redirect('/');
});

// 3. Đánh dấu hoàn thành
app.post('/toggle/:id', (req, res) => {
    todoModel.toggleTodo(req.params.id);
    res.redirect('/');
});

// 4. Xóa công việc
app.post('/delete/:id', (req, res) => {
    todoModel.deleteTodo(req.params.id);
    res.redirect('/');
});

app.listen(PORT, () => {
    console.log(`Server đang chạy tại: http://localhost:${PORT}`);
});