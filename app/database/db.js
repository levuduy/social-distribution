import sqlite3 from "sqlite3";

const db = new sqlite3.Database(
  "./social.db",
  (err) => {
    if (err) {
      console.error(err.message);
    } else {
      console.log("SQLite connected");
    }
  }
);

export default db;