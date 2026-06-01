// @ts-nocheck
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>READSMART</Text>

      <Text style={styles.subtitle}>
        Reading and Writing Enhancement System
      </Text>

      <ActivityIndicator
        size="large"
        color="#ffffff"
        style={{ marginTop: 30 }}
      />

      <Text style={styles.loading}>
        Loading Application...
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
  },

  logo: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#ffffff",
    letterSpacing: 2,
  },

  subtitle: {
    color: "#dbeafe",
    fontSize: 18,
    marginTop: 10,
    textAlign: "center",
  },

  loading: {
    color: "#dbeafe",
    marginTop: 20,
    fontSize: 16,
  },
});