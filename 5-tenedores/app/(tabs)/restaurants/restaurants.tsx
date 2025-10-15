import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Restaurants() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text style={{color:'white'}}>🍽️ Lista de Restaurantes</Text>
      <Button title="Ver Restaurante 123"   />
    </View>
  );
}
