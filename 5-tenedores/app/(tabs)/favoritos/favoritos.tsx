import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function FavoritosScreen() {
  return (
    <View style={styles.container}>
          <Text  style={{ fontSize: 20, color: 'rgba(255, 255, 255, 1)' }}>🏠 Pantalla Favoritos</Text>
        </View>
      );
    }
    
    const styles = StyleSheet.create({
      container: { flex: 1, alignItems: "center", justifyContent: "center",  },
    });