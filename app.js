const express = require('express');
const app = express();
const port = 3000;
const todoRoutes = require('./routes/todoRoutes');

// Middleware để parse JSON body
app.use(express.json());

// Sử dụng route
app.use('/api/todos', todoRoutes);

app.listen(port, () => {
    console.log(`Server đang chạy tại http://localhost:${port}`);
});
