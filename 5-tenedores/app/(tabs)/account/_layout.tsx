import { Stack } from "expo-router";

export default function AccountLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="account"
        options={{ title: "Mi cuenta" }}
      />
      <Stack.Screen
        name="login"
        options={{ title: "Iniciar Sesión" }}
      />
      <Stack.Screen
        name="register"
        options={{ title: "Registrate" }}
      />
    </Stack>
  );
}
