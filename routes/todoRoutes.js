const express = require('express');
const router = express.Router();
const todoControllers = require('../controllers/todoController');

// CRUD routes
router.get('/', todoControllers.getTodos);
router.get('/:id', todoControllers.getTodoById);
router.post('/', todoControllers.createTodo);
router.put('/:id', todoControllers.updateTodo);
router.delete('/:id', todoControllers.deleteTodo);

module.exports = router;
