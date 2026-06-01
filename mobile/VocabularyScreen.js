// @ts-nocheck
import { useState } from "react";
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  View,
  TextInput,
} from "react-native";

export default function VocabularyScreen({ setScreen }) {
  const [word, setWord] = useState("");
  const [savedWords, setSavedWords] = useState([]);

  const addWord = () => {
    if (!word.trim()) return;

    const newWord = {
      word: word.trim(),
      meaning: "Write the meaning of this word.",
      example: "Use this word in a sentence.",
    };

    setSavedWords([newWord, ...savedWords]);
    setWord("");
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Vocabulary Builder</Text>

      <Text style={styles.subtitle}>
        Save difficult words from articles and review them later.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>New Vocabulary Word</Text>

        <TextInput
          style={styles.input}
          placeholder="Example: photosynthesis"
          value={word}
          onChangeText={setWord}
        />

        <TouchableOpacity style={styles.button} onPress={addWord}>
          <Text style={styles.buttonText}>Add Word</Text>
        </TouchableOpacity>
      </View>

      {savedWords.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>No Words Yet</Text>
          <Text style={styles.emptyText}>
            Add words you find difficult while reading.
          </Text>
        </View>
      ) : (
        savedWords.map((item, index) => (
          <View key={index} style={styles.wordCard}>
            <Text style={styles.word}>{item.word}</Text>
            <Text style={styles.meaning}>{item.meaning}</Text>
            <Text style={styles.example}>{item.example}</Text>
          </View>
        ))
      )}

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => setScreen("student")}
      >
        <Text style={styles.buttonText}>Back to Dashboard</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8fafc", padding: 20 },
  header: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#2563eb",
    marginTop: 50,
  },
  subtitle: {
    color: "#64748b",
    fontSize: 16,
    marginTop: 8,
    marginBottom: 20,
    lineHeight: 23,
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 22,
    marginBottom: 20,
  },
  label: {
    fontWeight: "bold",
    color: "#334155",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#f1f5f9",
    padding: 16,
    borderRadius: 14,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#2563eb",
    padding: 16,
    borderRadius: 14,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  emptyCard: {
    backgroundColor: "#fff",
    padding: 22,
    borderRadius: 20,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },
  emptyText: {
    color: "#64748b",
  },
  wordCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 20,
    marginBottom: 15,
  },
  word: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2563eb",
    marginBottom: 8,
  },
  meaning: {
    color: "#334155",
    fontSize: 16,
    marginBottom: 6,
  },
  example: {
    color: "#64748b",
    fontStyle: "italic",
  },
  backButton: {
    backgroundColor: "#ef4444",
    padding: 16,
    borderRadius: 14,
    marginTop: 20,
    marginBottom: 60,
  },
});