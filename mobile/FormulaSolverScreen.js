import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function FormulaSolverScreen({ setScreen }) {
  const [mass, setMass] = useState("");
  const [acceleration, setAcceleration] = useState("");
  const [force, setForce] = useState("");

  const solveForce = () => {
    setForce(Number(mass) * Number(acceleration));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🧮 Formula Solver</Text>
      <Text style={styles.formula}>Force = Mass × Acceleration</Text>

      <TextInput placeholder="Mass" style={styles.input} keyboardType="numeric" value={mass} onChangeText={setMass} />
      <TextInput placeholder="Acceleration" style={styles.input} keyboardType="numeric" value={acceleration} onChangeText={setAcceleration} />

      <TouchableOpacity style={styles.button} onPress={solveForce}>
        <Text style={styles.buttonText}>Solve</Text>
      </TouchableOpacity>

      {force !== "" && <Text style={styles.result}>Force: {force} N</Text>}

      <TouchableOpacity style={styles.back} onPress={() => setScreen("student")}>
        <Text style={styles.buttonText}>Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 25, backgroundColor: "#f8fafc" },
  title: { fontSize: 30, fontWeight: "bold", color: "#2563eb", textAlign: "center", marginBottom: 20 },
  formula: { textAlign: "center", fontSize: 18, marginBottom: 20 },
  input: { backgroundColor: "#fff", padding: 15, borderRadius: 12, marginBottom: 12 },
  button: { backgroundColor: "#2563eb", padding: 15, borderRadius: 12 },
  back: { backgroundColor: "#ef4444", padding: 15, borderRadius: 12, marginTop: 15 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  result: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginTop: 20 },
});