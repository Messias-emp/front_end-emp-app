// components/SocialLinks.tsx
import React from "react";
import { View, TouchableOpacity, Linking, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";



export default function SocialLinks() {
  const links = [
    { name: "logo-github", url: "https://github.com/Messias-emp" },
    { name: "logo-linkedin", url: "https://www.linkedin.com/in/emppinheiro/" },
    { name: "globe-outline", url: "https://emanuelpinheiro.netlify.app" },
  ];

  return (
    <View style={styles.container}>
      {links.map((item, idx) => (
        <TouchableOpacity key={idx} onPress={() => Linking.openURL(item.url)}>
          <Ionicons name={item.name as any} size={34} color="#00ff88" style={styles.icon} />
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: "row", marginVertical: 16, justifyContent: "center" },
  icon: { marginHorizontal: 12 },
});
