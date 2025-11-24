import mysql from "mysql2/promise";

export const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "123456789",
  database: "student",
  waitForConnections: true,
  connectionLimit: 10,
});
export default pool;