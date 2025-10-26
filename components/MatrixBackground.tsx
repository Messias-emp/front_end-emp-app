// components/MatrixBackground.tsx
import React, { useEffect, useRef } from "react";
import { Animated, Dimensions, View, StyleSheet } from "react-native";

const { width, height } = Dimensions.get("window");
const CHARACTERS = "01".split("");
const FONT_SIZE = 14;
const COLUMNS = Math.max(10, Math.floor(width / FONT_SIZE));

export default function MatrixBackground() {
  // um Animated.Value para cada coluna (posição Y do drop)
  const drops = useRef(
    Array.from({ length: COLUMNS }).map(() => new Animated.Value(0))
  ).current;

  useEffect(() => {
    // anima cada coluna com loop independente (velocidades randômicas)
    const animations = drops.map((drop) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(drop, {
            toValue: height + 50,
            duration: 2500 + Math.random() * 3000,
            useNativeDriver: true,
          }),
          Animated.timing(drop, {
            toValue: -50,
            duration: 0,
            useNativeDriver: true,
          }),
        ])
      )
    );
    // iniciar todas
    animations.forEach((a) => a.start());

    // cleanup
    return () => animations.forEach((a) => a.stop());
  }, [drops]);

  return (
    <View pointerEvents="none" style={styles.container}>
      {drops.map((drop, i) => (
        <Animated.Text
          key={i}
          style={[
            styles.char,
            {
              left: i * FONT_SIZE,
              transform: [{ translateY: drop }],
              opacity: 0.4 + Math.random() * 0.6,
            },
          ]}
        >
          {CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)]}
        </Animated.Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "black",
    zIndex: -1,
  },
  char: {
    position: "absolute",
    color: "#00FF41",
    fontSize: FONT_SIZE,
    fontFamily: "monospace",
    textShadowColor: "#00FF41",
    textShadowRadius: 6,
    
  },
});
