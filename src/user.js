// W219C-SQLI-CONCAT baseline defect file
const mysql = require("mysql");

function findUser(req, res) {
  const name = req.query.name;
  const sql = "SELECT id, email FROM users WHERE name = '" + name + "';";
  const conn = mysql.createConnection({});
  conn.query(sql, function (err, rows) {
    if (err) return res.status(500).send("error");
    res.json(rows);
  });
}

module.exports = { findUser };
