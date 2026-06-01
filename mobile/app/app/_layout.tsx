import { Stack } from "expo-router";
import { View, StatusBar } from "react-native";

export default function RootLayout() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#020617",
      }}
    >
      <StatusBar
        translucent={false}
        backgroundColor="#020617"
        barStyle="light-content"
      />

      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: "#020617",
          },
        }}
      />
    </View>
  );
}