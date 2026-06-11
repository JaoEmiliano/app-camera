import * as SQLite from "expo-sqlite";

export const database = SQLite.openDatabaseSync("photos_v2.db");

export async function initializeDatabase() {
  try {
    await database.execAsync(`
      CREATE TABLE IF NOT EXISTS photos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,

        title TEXT NOT NULL,

        image_uri TEXT NOT NULL,

        latitude REAL NOT NULL,

        longitude REAL NOT NULL,

        createdAt TEXT NOT NULL
      );
    `);

    console.log("Banco inicializado");
  } catch (error) {
    console.log(error);
  }
}
