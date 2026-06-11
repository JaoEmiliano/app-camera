import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { router } from "expo-router";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Fotinhas marota</Text>

      <Text style={styles.subtitle}>
        Aplicativo de fotos com geolocalização
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/add")}
      >
        <Text style={styles.buttonText}>Nova Foto</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/gallery")}
      >
        <Text style={styles.buttonText}>Histórico de Fotos</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/map")}
      >
        <Text style={styles.buttonText}>Mapa</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    justifyContent: "center",

    alignItems: "center",

    padding: 24,

    backgroundColor: "#F5F5F5",
  },

  title: {
    fontSize: 32,

    fontWeight: "700",

    marginBottom: 12,
  },

  subtitle: {
    fontSize: 16,

    color: "#666",

    marginBottom: 32,

    textAlign: "center",
  },

  button: {
    width: "100%",

    backgroundColor: "#2563EB",

    padding: 16,

    borderRadius: 12,

    marginBottom: 16,
  },

  buttonText: {
    color: "#FFF",

    fontWeight: "700",

    textAlign: "center",
  },
});
