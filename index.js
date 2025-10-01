import express from 'express';
import pg from 'pg';

const app = express();
const port = 3000;

const { Pool } = pg;
const db = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'Student',
  password: 'admin@123',
  port: 5432,
});
db.connect((err) => {
  if (err) {
    console.error('Connection error', err.stack);
  } else {
    console.log('Connected to the database');
  }
});

app.get('/', (req, res) => {
  db.query('SELECT NOW()', (err, result) => {
    if (err) {
      console.error('Error executing query', err.stack);
      res.status(500).send('Error executing query');
    } else {
      res.send(`Current time: ${result.rows[0].now}`);
    }
  });
});

app.get('/students', (req, res) => {
  const { limit } = req.query;
  if (limit) {
    db.query('SELECT * FROM studentuser LIMIT $1', [limit], (err, result) => {
      if (err) {
        console.error('Error executing query', err.stack);
        res.status(500).send('Error executing query');
      } else {
        res.json(result.rows);
      }
    });
  } else {
    db.query('SELECT * FROM studentuser', (err, result) => {
      if (err) {
        console.error('Error executing query', err.stack);
        res.status(500).send('Error executing query');
      } else {
        res.json(result.rows);
      }
    });
  }
});

app.get('/students/:id', (req, res) => {
  const { id } = req.params;
  db.query('SELECT * FROM studentuser WHERE id = $1', [id], (err, result) => {
    if (err) {
      console.error('Error executing query', err.stack);
      res.status(500).send('Error executing query');
    } else {
      res.json(result.rows);
    }
  });
});

app.listen(port, () => console.log(`app listening on port ${port}!`));
