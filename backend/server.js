const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// Criar tarefa
app.post('/tasks', (req, res) => {
    const { title } = req.body;
    if (!title) return res.status(400).send("Título obrigatório");

    db.query('INSERT INTO tasks (title) VALUES (?)', [title], (err, result) => {
        if (err) return res.status(500).send(err);
        res.json({ id: result.insertId, title, completed: 0 });
    });
});

// Listar tarefas
app.get('/tasks', (req, res) => {
    db.query('SELECT * FROM tasks ORDER BY created_at DESC', (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

// Atualizar tarefa (marcar concluída ou editar título)
app.put('/tasks/:id', (req, res) => {
    const { id } = req.params;
    const { title, completed } = req.body;

    db.query('UPDATE tasks SET title = ?, completed = ? WHERE id = ?', [title, completed, id], (err) => {
        if (err) return res.status(500).send(err);
        res.json({ message: "Tarefa atualizada!" });
    });
});

// Deletar tarefa
app.delete('/tasks/:id', (req, res) => {
    const { id } = req.params;

    db.query('DELETE FROM tasks WHERE id = ?', [id], (err) => {
        if (err) return res.status(500).send(err);
        res.json({ message: "Tarefa deletada!" });
    });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
