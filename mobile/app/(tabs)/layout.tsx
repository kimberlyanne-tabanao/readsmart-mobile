import { Tabs } from "expo-router";
import { View } from "react-native";

export default function TabLayout() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#020617",
      }}
    >
      <Tabs
        screenOptions={{
          headerShown: false,

          tabBarStyle: {
            display: "none",
            backgroundColor: "#020617",
            borderTopWidth: 0,
            elevation: 0,
          },

          sceneStyle: {
            backgroundColor: "#020617",
          },
        }}
      />
    </View>
  );
}