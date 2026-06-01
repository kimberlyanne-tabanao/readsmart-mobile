import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function TutorScreen({ setScreen }) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const askTutor = () => {
    setAnswer("AI Tutor Response: This feature will explain STEM concepts in simple terms.");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🤖 AI Tutor</Text>

      <TextInput
        placeholder="Ask a STEM question..."
        style={styles.input}
        value={question}
        onChangeText={setQuestion}
      />

      <TouchableOpacity style={styles.button} onPress={askTutor}>
        <Text style={styles.buttonText}>Ask Tutor</Text>
      </TouchableOpacity>

      {answer !== "" && <Text style={styles.answer}>{answer}</Text>}

      <TouchableOpacity style={styles.back} onPress={() => setScreen("student")}>
        <Text style={styles.buttonText}>Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 25, backgroundColor: "#f8fafc" },
  title: { fontSize: 30, fontWeight: "bold", color: "#2563eb", textAlign: "center", marginBottom: 20 },
  input: { backgroundColor: "#fff", padding: 15, borderRadius: 12, marginBottom: 15 },
  button: { backgroundColor: "#2563eb", padding: 15, borderRadius: 12 },
  back: { backgroundColor: "#ef4444", padding: 15, borderRadius: 12, marginTop: 15 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  answer: { backgroundColor: "#fff", padding: 18, borderRadius: 15, marginTop: 20, lineHeight: 24 },
});