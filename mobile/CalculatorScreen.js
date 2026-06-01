import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function CalculatorScreen({ setScreen }) {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔢 Scientific Calculator</Text>

      <TextInput placeholder="First number" style={styles.input} keyboardType="numeric" value={num1} onChangeText={setNum1} />
      <TextInput placeholder="Second number" style={styles.input} keyboardType="numeric" value={num2} onChangeText={setNum2} />

      <TouchableOpacity style={styles.button} onPress={() => setResult(Number(num1) + Number(num2))}>
        <Text style={styles.buttonText}>Add</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => setResult(Number(num1) * Number(num2))}>
        <Text style={styles.buttonText}>Multiply</Text>
      </TouchableOpacity>

      {result !== "" && <Text style={styles.result}>Result: {result}</Text>}

      <TouchableOpacity style={styles.back} onPress={() => setScreen("student")}>
        <Text style={styles.buttonText}>Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 25, backgroundColor: "#f8fafc" },
  title: { fontSize: 30, fontWeight: "bold", color: "#2563eb", textAlign: "center", marginBottom: 20 },
  input: { backgroundColor: "#fff", padding: 15, borderRadius: 12, marginBottom: 12 },
  button: { backgroundColor: "#2563eb", padding: 15, borderRadius: 12, marginBottom: 10 },
  back: { backgroundColor: "#ef4444", padding: 15, borderRadius: 12, marginTop: 10 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  result: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginTop: 15 },
});