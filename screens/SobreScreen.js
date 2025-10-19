import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Linking,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

//  Componente principal da tela "Sobre"
export default function SobreScreen({ navigation }) {
  // Função para abrir links externos
  const openLink = (url) => {
    Linking.openURL(url);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Foto de perfil */}
      <View style={styles.profileSection}>
        <Image
          source={require("../assets/perfil.png")}
          style={styles.profileImage}
        />
        <Text style={styles.name}>Emanuel Pinheiro</Text>
        <Text style={styles.subtitle}>
          Desenvolvedor Front-End | JavaScript | CSS | HTML | React | React
          Native | Angular | Node.js e Java |
        </Text>
      </View>

      {/* Descrição sobre você */}
      <View style={styles.aboutSection}>
        <Text style={styles.title}>Sobre mim</Text>
        <Text style={styles.textsobre}>
          Olá! Sou o Emanuel Pinheiro, um desenvolvedor Front-End em transição
          de carreira... sou um desenvolvedor apaixonado por tecnologia e design
          interativo e responsivo... Meu primeiro contato com a programação foi
          na faculdade de Engenharia Elétrica , onde descobri e me apaixonei
          fazendo cadeiras em lógica de programação com python e algoritmos.
          Desde então, tenho me dedicado ao estudo e à prática do
          desenvolvimento web, com foco em criar experiências visuais
          interativas, responsivas e modernas. Atualmente, estudo e desenvolvo
          projetos utilizando: TypeScript, JavaScript, HTML, CSS, React,React
          Native, Node.js, Angular, versionamento com Git e GitHub e Java com
          Spring Boot e APIS REST FULL para o desenvolvimento e entendimento do
          back-end. Meu objetivo é conquistar minha primeira oportunidade como
          dev Front-End e contribuir com criatividade, disciplina e vontade de
          aprender.
        </Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Voltar</Text>
        </TouchableOpacity>
      </View>

      {/* Links sociais */}
      <View style={styles.socialSection}>
        <Text style={styles.title}>🌐 Conecte-se comigo</Text>

        <View style={styles.socialIcons}>
          <TouchableOpacity
            onPress={() => openLink("https://github.com/Messias-emp")}
          >
            <Ionicons
              name="logo-github"
              size={32}
              color="#00ff88"
              style={styles.icon}
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => openLink("https://www.linkedin.com/in/emppinheiro/")}
          >
            <Ionicons
              name="logo-linkedin"
              size={32}
              color="#00ff88"
              style={styles.icon}
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => openLink("https://emanuelpinheiro.netlify.app")}
          >
            <Ionicons
              name="globe-outline"
              size={32}
              color="#00ff88"
              style={styles.icon}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Botão Portfólio */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => openLink("https://emanuelpinheiro.netlify.app")}
      >
        <Text style={styles.buttonText}>Ver Portfólio Completo</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        © 2025 Emanuel Pinheiro — Matrix Dev Theme
      </Text>
    </ScrollView>
  );
}

//  Estilos Matrix Neon
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  profileSection: {
    alignItems: "center",
    marginBottom: 20,
  },
  profileImage: {
    width: 140,
    height: 140,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: "#00ff88",
    marginBottom: 10,
  },
  name: {
    fontSize: 22,
    color: "#00ff88",
    fontWeight: "bold",
    textShadowColor: "#00ff88",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  subtitle: {
    color: "#9affd3",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 10,
  },
  aboutSection: {
    marginVertical: 15,
  },
  aboutSection: {
    marginVertical: 15,
    padding: 15,
    backgroundColor: "#001a0f",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#00ff88",
    textAlign: "justify",
  },
  title: {
    color: "#00ff88",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  text: {
    color: "#d4ffd8",
    fontSize: 15,
    lineHeight: 22,
  },
  socialSection: {
    marginTop: 20,
    alignItems: "center",
  },
  socialIcons: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
    marginTop: 10,
  },
  icon: {
    textShadowColor: "#00ff88",
    textShadowRadius: 8,
  },
  button: {
    backgroundColor: "#00ff88",
    padding: 12,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 30,
  },
  buttonText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "bold",
  },
  footer: {
    textAlign: "center",
    color: "#009f60",
    marginTop: 30,
    fontSize: 12,
  },
  button: {
    marginTop: 30,
    backgroundColor: "#00ff88",
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 25,
  },
  back: {
    color: "#00ff88",
    marginTop: 20,
    textAlign: "center",
    textShadowColor: "#00ff88",
    textShadowRadius: 8,
  },
  textsobre: {
    color: "#d4ffd8",
    fontSize: 15,
    textAlign: "justify",
    lineHeight: 22,
  },
});
