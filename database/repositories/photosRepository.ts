import { database } from "../database";

import { Photo } from "../../types/Photos";

export async function createPhoto(
  photo: Photo
) {
  try {
    await database.runAsync(
      `
      INSERT INTO photos
      (
        title,
        image_uri,
        latitude,
        longitude,
        createdAt
      )
      VALUES (?, ?, ?, ?, ?)
      `,
      [
        photo.title,

        photo.image_uri,

        photo.latitude,

        photo.longitude,

        photo.createdAt,
      ]
    );

    console.log("Foto salva");
  } catch (error) {
    console.log(
      "ERRO REPOSITORY:",
      error
    );

    throw error;
  }
}

export async function getAllPhotos(): Promise<
  Photo[]
> {
  try {
    const result =
      await database.getAllAsync<Photo>(`
        SELECT * FROM photos
        ORDER BY id DESC
      `);

    return result;
  } catch (error) {
    console.log(error);

    return [];
  }
}

export async function deletePhoto(
  id: number
) {
  try {
    await database.runAsync(
      `
      DELETE FROM photos
      WHERE id = ?
      `,
      [id]
    );
  } catch (error) {
    console.log(error);
  }
}