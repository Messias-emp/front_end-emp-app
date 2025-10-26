import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import MatrixBackground from "../components/MatrixBackground";
import SocialLinks from "../components/SocialLinks";
import { RootStackParamList } from "../types";

type HomeNavProp = NativeStackNavigationProp<RootStackParamList, "Home">;

export default function HomeScreen() {
  const navigation = useNavigation<HomeNavProp>();

  return (
    <View style={styles.container}>
      {/* Efeito Matrix fica posicionado atrás */}
      <MatrixBackground />

      {/* Conteúdo principal */}
      <View style={styles.content}>
        <Image source={require("../assets/perfil.jpg")} style={styles.avatar} />

        <Text style={styles.name}>Emanuel Pinheiro</Text>
        <Text style={styles.role}>
          Desenvolvedor Front-End em transição de carreira, apaixonado por
          tecnologia e design interativo.{"\n"}
          Experiência com JavaScript, TypeScript, React, React Native, Angular e
          Node.js.{"\n"}
          Busco minha primeira oportunidade na área para aplicar meus
          conhecimentos e crescer com criatividade, disciplina e aprendizado
          contínuo.
        </Text>

        <SocialLinks />

        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => navigation.navigate("Contact")}
        >
          <Text style={styles.primaryBtnText}>Entrar em Contato</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.linkBtn}
          onPress={() => navigation.navigate("Sobre")}
        >
          <Text style={styles.linkBtnText}>Sobre mim</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent", // importante: deixa o fundo do Matrix visível
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "rgba(0,0,0,0.6)", // leve transparência p/ destacar o texto
  },
  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 2,
    borderColor: "#00ff88",
    marginBottom: 18,
  },
  name: {
    color: "#00ff88",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 6,
    textAlign: "center",
  },
  role: {
    color: "#9affd3",
    fontSize: 14,
    marginBottom: 16,
    textAlign: "center",
  },
  primaryBtn: {
    backgroundColor: "#00ff88",
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 24,
    marginTop: 8,
  },
  primaryBtnText: { color: "#000", fontWeight: "700" },
  linkBtn: { marginTop: 12, paddingVertical: 8 },
  linkBtnText: { color: "#00ff88", textDecorationLine: "underline" },
});
