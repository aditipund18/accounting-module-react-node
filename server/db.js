const { Pool } = require("pg");

const pool = new Pool({
  host: "localhost",
  user: "postgres",
  password: "8421",
  database: "erp_accounting",
  port: 5433
});

module.exports = pool;
