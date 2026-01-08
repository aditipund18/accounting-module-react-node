const express = require("express");
const router = express.Router();
const pool = require("../db");

// GET all accounts
router.get("/", async (req, res) => {
  const result = await pool.query("SELECT * FROM chart_of_accounts");
  res.json(result.rows);
});

// POST new account
router.post("/", async (req, res) => {
  const { account_name, account_type } = req.body;

  const result = await pool.query(
    "INSERT INTO chart_of_accounts (account_name, account_type) VALUES ($1,$2) RETURNING *",
    [account_name, account_type]
  );

  res.json(result.rows[0]);
});

module.exports = router;
