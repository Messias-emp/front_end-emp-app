// screens/SobreScreen.tsx
import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import MatrixBackground from "../components/MatrixBackground";
import { RootStackParamList } from "../types";

type SobreNavProp = NativeStackNavigationProp<RootStackParamList, "Sobre">;

export default function SobreScreen() {
  const navigation = useNavigation<SobreNavProp>();

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <View style={styles.container}>
        <MatrixBackground />

        <Image source={require("../assets/perfil.jpg")} style={styles.profileImage} />
        <Text style={styles.name}>Emanuel Pinheiro</Text>

        <View style={styles.card}>
          <Text style={styles.title}>Sobre mim</Text>
          <Text style={styles.text}>
         
          Olá! Sou Emanuel Pinheiro, desenvolvedor Front-End em transição de carreira e apaixonado por tecnologia, 
          design interativo e experiências digitais que inspiram.

          Meu primeiro contato com a programação aconteceu na faculdade de Engenharia Elétrica, onde descobri o poder
           da lógica e dos algoritmos para transformar ideias em soluções reais. Desde então, venho me dedicando ao 
           desenvolvimento web, combinando criatividade e código para construir interfaces responsivas, acessíveis e 
           de alto desempenho.

          Atualmente, estudo e desenvolvo projetos com JavaScript, TypeScript, HTML, CSS, React, React Native, Node.js e Angular.
           Também possuo conhecimento em versionamento com Git/GitHub, e back-end com Java (Spring Boot) e APIs RESTful.

          Meu objetivo é conquistar minha primeira oportunidade como desenvolvedor Front-End e contribuir para equipes que valorizem
           inovação, qualidade e aprendizado contínuo. Busco sempre evoluir, compartilhando ideias e criando soluções que conectam pessoas
            à tecnologia.
                  
         </Text>

          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backText}>← Voltar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, 
    backgroundColor: "rgba(0,0,0,0.6)", // leve transparência p/ destacar o texto
     alignItems: "center",
      padding: 20,
       paddingTop: 40, 
       justifyContent: "center"},

  profileImage: { width: 130, height: 130, borderRadius: 65, borderWidth: 2, borderColor: "#00ff88", marginBottom: 12 },
  name: { color: "#00ff88", fontSize: 20, fontWeight: "700", marginBottom: 8 },
  card: { width: "100%", backgroundColor: "#001a0f", borderRadius: 12, padding: 16, borderWidth: 1, borderColor: "#00ff88"},
  title: { color: "#00ff88", fontSize: 18, fontWeight: "700", marginBottom: 8},
  text: { color: "#d4ffd8", fontSize: 14, lineHeight: 20, alignItems: "center"},
  backBtn: { marginTop: 16, alignItems: "center" },
  backText: { color: "#00ff88" },
});
