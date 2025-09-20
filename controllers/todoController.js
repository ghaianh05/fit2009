let todos = [
    { id: 1, text: 'Học Express.js', completed: false },
    { id: 2, text: 'Xây dựng API đầu tiên', completed: true },
    { id: 3, text: 'Hiểu về RESTful', completed: false }
];

// Lấy toàn bộ todos
exports.getTodos = (req, res) => {
    res.json(todos);
};

// Lấy 1 todo theo id
exports.getTodoById = (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find(t => t.id === id);

    if (!todo) {
        return res.status(404).json({ message: 'Không tìm thấy todo!' });
    }
    res.json(todo);
};

// Tạo mới 1 todo
exports.createTodo = (req, res) => {
    const { text, completed } = req.body;

    if (!text) {
        return res.status(400).json({ message: 'Thiếu trường text!' });
    }

    const newTodo = {
        id: todos.length > 0 ? todos[todos.length - 1].id + 1 : 1,
        text,
        completed: completed || false
    };

    todos.push(newTodo);
    res.status(201).json(newTodo);
};

// Cập nhật todo
exports.updateTodo = (req, res) => {
    const id = parseInt(req.params.id);
    const { text, completed } = req.body;
    const todo = todos.find(t => t.id === id);

    if (!todo) {
        return res.status(404).json({ message: 'Không tìm thấy todo!' });
    }

    if (text !== undefined) todo.text = text;
    if (completed !== undefined) todo.completed = completed;

    res.json(todo);
};

// Xóa todo
exports.deleteTodo = (req, res) => {
    const id = parseInt(req.params.id);
    const index = todos.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Không tìm thấy todo!' });
    }

    const deletedTodo = todos.splice(index, 1);
    res.json(deletedTodo[0]);
};
