# pg-node

A Node.js PostgreSQL integration project.

## Description

This project provides a simple and efficient way to connect Node.js applications with PostgreSQL databases.

## Installation

```bash
npm install pg-node
```

## Usage

```javascript
const pgNode = require('pg-node');

// Create a connection
const db = pgNode.connect({
  host: 'localhost',
  port: 5432,
  database: 'your_database',
  user: 'your_username',
  password: 'your_password'
});

// Execute queries
db.query('SELECT * FROM users')
  .then(result => console.log(result.rows))
  .catch(err => console.error(err));
```

## Features

- Simple connection management
- Query execution with promises
- Connection pooling
- Transaction support

## License

MIT