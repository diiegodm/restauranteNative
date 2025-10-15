import { Stack } from "expo-router";

export default function topRestaurantLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>

      <Stack.Screen 
      name="Top "  options={{ title: "top Restaurantes" }}/>
    </Stack>
  );
}
