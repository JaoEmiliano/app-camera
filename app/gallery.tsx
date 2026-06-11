import {
  View,
  FlatList,
  Text,
  Image,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from "react-native";

import { useCallback, useState } from "react";

import { useFocusEffect, router } from "expo-router";

import {
  getAllPhotos,
  deletePhoto,
} from "../database/repositories/photosRepository";

import { Photo } from "../types/Photos";

export default function Gallery() {
  const [photos, setPhotos] = useState<Photo[]>([]);

  async function loadPhotos() {
    const result = await getAllPhotos();

    setPhotos(result);
  }

  async function handleDelete(id?: number) {
    if (!id) return;

    Alert.alert("Excluir", "Deseja excluir esta foto?", [
      {
        text: "Cancelar",
        style: "cancel",
      },

      {
        text: "Excluir",

        style: "destructive",

        onPress: async () => {
          try {
            await deletePhoto(id);

            Alert.alert("Sucesso", "Foto excluída com sucesso");

            loadPhotos();
          } catch (error) {
            console.log(error);

            Alert.alert("Erro", "Falha ao excluir foto");
          }
        },
      },
    ]);
  }

  useFocusEffect(
    useCallback(() => {
      loadPhotos();
    }, []),
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => router.push("/add")}
      >
        <Text style={styles.addButtonText}>Adicionar imagem</Text>
      </TouchableOpacity>

      <FlatList
        data={photos}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image_uri }} style={styles.image} />

            <View style={styles.content}>
              <Text style={styles.title}>{item.title}</Text>

              <Text style={styles.text}>Latitude: {item.latitude}</Text>

              <Text style={styles.text}>Longitude: {item.longitude}</Text>

              <Text style={styles.text}>{item.createdAt}</Text>
            </View>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => handleDelete(item.id)}
            >
              <Text style={styles.deleteButtonText}>Excluir</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: "#F5F5F5",

    padding: 16,
  },

  card: {
    backgroundColor: "#FFF",

    borderRadius: 16,

    overflow: "hidden",

    marginBottom: 20,

    elevation: 4,
  },

  image: {
    width: "100%",

    height: 220,
  },

  content: {
    padding: 16,
  },

  title: {
    fontSize: 18,

    fontWeight: "700",

    marginBottom: 12,
  },

  text: {
    color: "#555",

    marginBottom: 6,
  },

  deleteButton: {
    backgroundColor: "#DC2626",

    padding: 16,
  },

  deleteButtonText: {
    color: "#FFF",

    textAlign: "center",

    fontWeight: "700",
  },

  addButton: {
    backgroundColor: "#2563EB",

    padding: 16,

    borderRadius: 12,

    marginBottom: 16,
  },

  addButtonText: {
    color: "#FFF",

    fontWeight: "700",

    textAlign: "center",
  },
});
