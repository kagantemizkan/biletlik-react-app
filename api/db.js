import mysql from "mysql"
    
export const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    // Set DB_PASSWORD in the environment (e.g. DB_PASSWORD=... npm start).
    password: process.env.DB_PASSWORD ?? "",
    // Write your mySql database name.
    database: "biletlik"
    })
