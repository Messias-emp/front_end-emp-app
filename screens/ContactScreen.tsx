// screens/ContactScreen.tsx
import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Linking } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import MatrixBackground from "../components/MatrixBackground";
import { RootStackParamList } from "../types";
import { FontAwesome } from "@expo/vector-icons";

// altere para a URL correta do seu backend
const BACKEND_URL = "https://back-end-emp-app.onrender.com/api/contato"; // EXEMPLO

type ContactNavProp = NativeStackNavigationProp<RootStackParamList, "Contact">;

export default function ContactScreen() {
  const navigation = useNavigation<ContactNavProp>();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function sendMessage() {
    if (!name || !email || !message) {
      Alert.alert("Preencha todos os campos");
      return;
    }

    try {
      const res = await fetch(`${BACKEND_URL}/send`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const json = await res.json();
      if (res.ok) {
        Alert.alert("Mensagem enviada com sucesso");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        Alert.alert("Erro", json?.error || "Erro no servidor");
      }
    } catch (err) {
      console.error(err);
      Alert.alert("Erro de conexão", "Verifique a rede ou o backend");
    }
  }

  return (
    <View style={styles.container}>
      <MatrixBackground />
      <Text style={styles.title}>📩 Fale Comigo</Text>

      <TouchableOpacity style={styles.whatsapp} onPress={() => Linking.openURL("https://wa.me/5598985296911")}>
        <FontAwesome name="whatsapp" size={26} color="#00ff88" />
        <Text style={styles.whatsappText}>+55 (98) 98529-6911</Text>
      </TouchableOpacity>

      <TextInput style={styles.input} placeholder="Seu nome" placeholderTextColor="#00ff88" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Seu e-mail" placeholderTextColor="#00ff88" value={email} onChangeText={setEmail} keyboardType="email-address" />
      <TextInput style={[styles.input, { height: 110 }]} placeholder="Sua mensagem" placeholderTextColor="#00ff88" value={message} onChangeText={setMessage} multiline />

      <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
        <Text style={styles.sendText}>Enviar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 12 }}>
        <Text style={{ color: "#00ff88" }}>← Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1,
     backgroundColor: "rgba(0,0,0,0.6)", // leve transparência p/ destacar o texto
     alignItems: "center",
     padding: 20, 
     paddingTop: 36, 
     justifyContent: "center"
},
  title: { color: "#00ff88",
     fontSize: 22,
      fontWeight: "700",
       marginBottom: 12 },

  whatsapp: { flexDirection: "row",
     alignItems: "center",
      marginBottom: 18 },

  whatsappText: { color: "#00ff88",
     marginLeft: 10 },

  input: { width: "100%",
     borderWidth: 1, 
     borderColor: "#00ff88",
      borderRadius: 10,
       padding: 10, 
       color: "#d4ffd8",
        marginBottom: 12,
         backgroundColor: "#050805" },

  sendBtn: { backgroundColor: "#00ff88",
     paddingVertical: 12,
      paddingHorizontal: 30,
       borderRadius: 24,
        marginTop: 8 },

  sendText: { color: "#000",
     fontWeight: "700" },
});
