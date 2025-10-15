import React from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { Button } from "react-native-elements";
import { useRouter } from "expo-router";

export default function UserGuestScreen() {
  const router = useRouter();

  return (
    <ScrollView centerContent style={styles.viewBody}>
      <Image
        source={require("@/assets/images/img/image.png")}
        resizeMode="contain"
        style={styles.image}
      />
      <Text style={styles.title}>Consulta tu perfil de 5 Tenedores</Text>
      <Text style={styles.description}>
        ¿Cómo describirías tu mejor restaurante? Busca y visualiza los mejores
        restaurantes de una forma sencilla, vota por tus favoritos y comenta cómo
        fue tu experiencia.
      </Text>

      <View style={styles.viewbtn}>
        <Button
          buttonStyle={styles.button}
          title="Ver tu perfil"
          onPress={() => router.push("/account/login")}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  viewBody: {
    marginLeft: 30,
    marginRight: 30,
  },
  image: {
    height: 300,
    width: "100%",
    marginBottom: 40,
    marginTop: 25,
  },
  title: {
    fontWeight: "bold",
    fontSize: 19,
    marginBottom: 10,
    textAlign: "center",
  },
  description: {
    textAlign: "center",
    marginBottom: 20,
    color: "grey",
  },
  button: {
    backgroundColor: "#00a680",
    borderRadius: 10,
    width: "100%",
  },
  viewbtn: {
    flex: 1,
    alignItems: "center",
  },
});
