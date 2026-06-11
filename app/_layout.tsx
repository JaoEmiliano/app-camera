import { Stack } from "expo-router";

import { useEffect } from "react";

import { initializeDatabase } from "../database/database";

export default function Layout() {
  useEffect(() => {
    initializeDatabase();
  }, []);

  return (
    <Stack
      screenOptions={{
        headerTitleAlign: "center",

        headerBackTitle: "Voltar",
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Home",
        }}
      />

      <Stack.Screen
        name="add"
        options={{
          title: "Nova Foto",
        }}
      />

      <Stack.Screen
        name="gallery"
        options={{
          title: "Galeria",
        }}
      />

      <Stack.Screen
        name="map"
        options={{
          title: "Mapa",
        }}
      />
    </Stack>
  );
}