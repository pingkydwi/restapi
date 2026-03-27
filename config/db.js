// config/db.js
const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "restapi_db",
  password: "Pingky123",
  port: 5432
});

module.exports = pool;