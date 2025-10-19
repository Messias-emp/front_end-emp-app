// screens/HomeScreen.js
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Linking,
} from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Imagem de perfil */}

      <Image source={require("../assets/perfil.png")} style={styles.avatar} />

      {/* Texto de apresentação */}
      <Text style={styles.title}>Emanuel Pinheiro</Text>
      <Text style={styles.subtitle}>Desenvolvedor Front-End</Text>
      {/*Sobre mim*/}
      <TouchableOpacity onPress={() => navigation.navigate("Sobre")}>
        <Text style={styles.button}>Sobre mim</Text>
      </TouchableOpacity>

      {/* Links sociais */}
      <TouchableOpacity
        onPress={() => Linking.openURL("https://github.com/Messias-emp")}
      >
        <Text style={styles.link}>🌐 GitHub</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => Linking.openURL("https://emanuelpinheiro.netlify.app")}
      >
        <Text style={styles.link}>💼 Portfólio</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() =>
          Linking.openURL("https://www.linkedin.com/in/emppinheiro/")
        }
      >
        <Text style={styles.link}>🔗 LinkedIn</Text>
      </TouchableOpacity>

      {/* Botão de navegação */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Contact")}
      >
        <Text style={styles.buttonText}>Entrar em Contato</Text>
      </TouchableOpacity>
    </View>
  );
}

// Estilos Matrix
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000", // Fundo preto
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: "#00ff88",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#00ff88",
  },
  subtitle: {
    color: "#0f0",
    marginBottom: 30,
  },
  link: {
    color: "#00ff88",
    fontSize: 16,
    marginVertical: 5,
    textDecorationLine: "underline",
  },
  button: {
    marginTop: 30,
    backgroundColor: "#00ff88",
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 25,
  },
  buttonText: {
    color: "#000",
    fontWeight: "bold",
  },
});
