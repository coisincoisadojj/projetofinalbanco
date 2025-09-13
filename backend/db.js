const mysql = require('mysql2');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',   // coloque sua senha se tiver
    database: 'todolist'
});

// Teste de conexão
pool.getConnection((err, connection) => {
    if (err) {
        console.error('Erro ao conectar ao MySQL:', err);
    } else {
        console.log('Conexão com MySQL OK!');
        connection.release(); // libera a conexão
    }
});

module.exports = pool;
