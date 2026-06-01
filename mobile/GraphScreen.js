import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function GraphScreen({ setScreen }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📈 Graph Generator</Text>
      <Text style={styles.text}>Sample Equation: y = x²</Text>
      <Text style={styles.graph}>Graph feature placeholder</Text>

      <TouchableOpacity style={styles.back} onPress={() => setScreen("student")}>
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 25, backgroundColor: "#f8fafc" },
  title: { fontSize: 30, fontWeight: "bold", color: "#2563eb", textAlign: "center", marginBottom: 20 },
  text: { textAlign: "center", fontSize: 18 },
  graph: { backgroundColor: "#fff", padding: 40, borderRadius: 18, textAlign: "center", marginTop: 20 },
  back: { backgroundColor: "#ef4444", padding: 15, borderRadius: 12, marginTop: 30 },
  backText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
});