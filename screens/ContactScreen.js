// screens/ContactScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Linking,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";

export default function ContactScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // Função para enviar mensagem
  const sendMessage = async () => {
    // Validação simples dos campos
    if (!name || !email || !message) {
      Alert.alert("Preencha todos os campos!");
      return;
    }

    // Log para debug
    console.log("Enviando mensagem:", { nome: name, email, mensagem: message });

    try {
      // Fazendo requisição para o servidor backend (Render)
      const response = await fetch(
        "https://back-end-emp-app.onrender.com/api/contato",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ nome: name, email, mensagem: message }),
        }
      );

      const data = await response.json(); // Pega resposta JSON do backend
      console.log("Resposta do servidor:", data);

      if (response.ok) {
        Alert.alert("Mensagem enviada com sucesso!");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        // Mostra o erro retornado pelo backend
        Alert.alert(
          "Erro ao enviar mensagem:",
          data.error || "Tente novamente!"
        );
      }
    } catch (error) {
      console.error("Erro de conexão:", error);
      Alert.alert("Erro de conexão com o servidor!");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💬 Fale Comigo</Text>

      <Text style={styles.subtitle}>
        Se quiser conversar sobre projetos ou tirar dúvidas, envie uma mensagem
        ou fale comigo pelo WhatsApp:
      </Text>

      {/* Botão do WhatsApp */}
      <TouchableOpacity
        style={styles.whatsappButton}
        onPress={() => Linking.openURL("https://wa.me/5598985296911")}
      >
        <FontAwesome name="whatsapp" size={30} color="#00ff88" />
        <Text style={styles.whatsappText}>+55 (98) 98529-6911</Text>
      </TouchableOpacity>

      {/* Campos do formulário */}
      <TextInput
        style={styles.input}
        placeholder="Seu nome"
        placeholderTextColor="#00ff88"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Seu e-mail"
        placeholderTextColor="#00ff88"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Sua mensagem"
        placeholderTextColor="#00ff88"
        value={message}
        onChangeText={setMessage}
        multiline
      />

      {/* Botão de envio */}
      <TouchableOpacity style={styles.button} onPress={sendMessage}>
        <Text style={styles.buttonText}>Enviar</Text>
      </TouchableOpacity>

      {/* Voltar */}
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

// Estilos Matrix
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    color: "#00ff88",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  subtitle: {
    color: "#0f0",
    fontSize: 15,
    textAlign: "center",
    marginBottom: 25,
  },
  input: {
    width: "90%",
    borderWidth: 1,
    borderColor: "#00ff88",
    borderRadius: 10,
    color: "#0f0",
    padding: 10,
    marginBottom: 15,
  },
  button: {
    backgroundColor: "#00ff88",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    marginTop: 10,
  },
  buttonText: {
    color: "#000",
    fontWeight: "bold",
  },
  back: {
    color: "#00ff88",
    marginTop: 25,
  },
  whatsappButton: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },
  whatsappText: {
    color: "#00ff88",
    marginLeft: 10,
    fontWeight: "bold",
  },
});
