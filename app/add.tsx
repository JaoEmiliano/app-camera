import { useState } from "react";

import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity
} from "react-native";

import * as ImagePicker from "expo-image-picker";

import * as Location from "expo-location";

import { router } from "expo-router";

import { createPhoto } from "../database/repositories/photosRepository";

export default function AddPhoto() {
  const [title, setTitle] = useState("");

  const [image_uri, setImage_uri] = useState("");

  /*
  ==========================================
  ESCOLHER FOTO DA GALERIA
  ==========================================
  */
  async function selectPhotoFromGallery() {
    try {
      // Solicita permissão
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      // Verifica permissão
      if (!permission.granted) {
        Alert.alert("Erro", "Permissão da galeria negada");

        return;
      }

      // Abre galeria
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,

        allowsEditing: true,

        quality: 1,
      });

      // Usuário cancelou
      if (result.canceled) {
        return;
      }

      // Verifica assets
      if (result.assets && result.assets.length > 0) {
        setImage_uri(result.assets[0].uri);
      }
    } catch (error) {
      console.log(error);

      Alert.alert("Erro", "Falha ao abrir galeria");
    }
  }

  /*
  ==========================================
  ABRIR CÂMERA
  ==========================================
  */
  async function openCamera() {
    try {
      // Solicita permissão
      const permission = await ImagePicker.requestCameraPermissionsAsync();

      // Verifica permissão
      if (!permission.granted) {
        Alert.alert("Erro", "Permissão da câmera negada");

        return;
      }

      // Abre câmera
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,

        allowsEditing: true,

        quality: 1,
      });

      // Usuário cancelou
      if (result.canceled) {
        return;
      }

      // Verifica assets
      if (result.assets && result.assets.length > 0) {
        setImage_uri(result.assets[0].uri);
      }
    } catch (error) {
      console.log(error);

      Alert.alert("Erro", "Falha ao abrir câmera");
    }
  }

  /*
  ==========================================
  SALVAR FOTO
  ==========================================
  */
  async function savePhoto() {
    try {
      // Validação
      if (!title || !image_uri) {
        Alert.alert("Erro", "Preencha todos os campos");

        return;
      }

      // Solicita permissão de localização
      const locationPermission =
        await Location.requestForegroundPermissionsAsync();

      // Verifica permissão
      if (!locationPermission.granted) {
        Alert.alert("Erro", "Permissão de localização negada");

        return;
      }

      /*
      ==========================================
      LOCALIZAÇÃO ATUAL REAL
      ==========================================
      */
      const currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Highest,
      });

      // Salva no SQLite
      await createPhoto({
        title,

        image_uri,

        latitude: currentLocation.coords.latitude,

        longitude: currentLocation.coords.longitude,

        createdAt: new Date().toLocaleString(),
      });

      Alert.alert("Sucesso", "Foto salva com sucesso");
      setTitle("");

      setImage_uri("");
      // Navega para o mapa
      router.replace("/map");
    } catch (error) {
      console.log(error);

      Alert.alert("Erro", "Falha ao salvar foto");
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Título</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o título da foto"
        value={title}
        onChangeText={setTitle}
      />

      {/* BOTÃO GALERIA */}
      <TouchableOpacity style={styles.button} onPress={selectPhotoFromGallery}>
        <Text style={styles.buttonText}>Escolher da Galeria</Text>
      </TouchableOpacity>

      {/* BOTÃO CÂMERA */}
      <TouchableOpacity style={styles.button} onPress={openCamera}>
        <Text style={styles.buttonText}>Abrir Câmera</Text>
      </TouchableOpacity>

      {/* PREVIEW */}
      {!!image_uri && (
        <Image source={{ uri: image_uri }} style={styles.image} />
      )}

      {/* BOTÃO SALVAR */}
      <TouchableOpacity style={styles.saveButton} onPress={savePhoto}>
        <Text style={styles.buttonText}>Salvar Foto</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

/*
==========================================
STYLES
==========================================
*/

const styles = StyleSheet.create({
  container: {
    padding: 24,

    backgroundColor: "#F5F5F5",

    flexGrow: 1,
  },

  label: {
    fontWeight: "700",

    marginBottom: 8,

    fontSize: 16,
  },

  input: {
    backgroundColor: "#FFF",

    borderRadius: 12,

    padding: 16,

    marginBottom: 24,

    borderWidth: 1,

    borderColor: "#DDD",
  },

  button: {
    backgroundColor: "#2563EB",

    padding: 16,

    borderRadius: 12,

    marginBottom: 16,
  },

  saveButton: {
    backgroundColor: "#059669",

    padding: 18,

    borderRadius: 12,

    marginTop: 24,
  },

  buttonText: {
    color: "#FFF",

    fontWeight: "700",

    textAlign: "center",

    fontSize: 16,
  },

  image: {
    width: "100%",

    height: 300,

    borderRadius: 12,

    marginTop: 16,
  },
});
