import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>READSMART STEM</Text>

      <Text style={styles.subtitle}>
        STEM Learning Mobile Application
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#2563eb",
  },

  subtitle: {
    marginTop: 10,
    fontSize: 18,
    color: "#555",
  },
});
