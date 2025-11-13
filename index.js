const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
const port = 3000;

async function startServer() {
  try {

    const db = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '',
      database: 'testdb'
    });

    console.log('Połączono z MySQL!');


    app.get('/', async (req, res) => {
      try {
        const [results] = await db.query('SELECT * FROM students');

        if (results.length === 0) {
          return res.status(404).json({ message: 'Brak danych w tabeli users' });
        }

        res.json(results);
      } catch (err) {
        console.error('Błąd zapytania:', err);
        res.status(500).json({ error: 'Błąd zapytania do bazy danych' });
      }
    });


    app.listen(port, () => {
      console.log(`Serwer działa na http://localhost:${port}`);
    });
  } catch (err) {
    console.error('Błąd połączenia z bazą:', err);
  }
}

startServer();