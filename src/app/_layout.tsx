import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerTintColor: "#135647",
        contentStyle: { backgroundColor: "#f4f6f3" },
      }}
    >
      <Stack.Screen name="index" options={{ title: "FieldLog", headerShown: false }} />
      <Stack.Screen name="log" options={{ title: "Log visit" }} />
    </Stack>
  );
}
