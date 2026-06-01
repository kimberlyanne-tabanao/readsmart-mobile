// @ts-nocheck
import React, { useState } from "react";
import {
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  View,
  Alert,
} from "react-native";

export default function ThoughtClarifierScreen({ setScreen, theme }) {
  const [studentText, setStudentText] = useState("");
  const [clearSummary, setClearSummary] = useState("");
  const [mainIdea, setMainIdea] = useState("");
  const [keyPoints, setKeyPoints] = useState([]);

  const clarifyThoughts = () => {
    if (studentText.trim().length < 20) {
      Alert.alert(
        "Needs More Text",
        "Please write at least one complete idea before summarizing."
      );
      return;
    }

    const sentences = studentText
      .split(/[.!?]/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    const words = studentText
      .replace(/[^\w\s]/g, "")
      .split(" ")
      .filter((word) => word.length > 4);

    const importantWords = [...new Set(words)].slice(0, 6);

    const firstIdea = sentences[0] || studentText;

    setMainIdea(firstIdea);

    setKeyPoints(sentences.slice(0, 4));

    setClearSummary(
      `The student's main idea focuses on ${firstIdea.toLowerCase()}. The response can be understood as an explanation of ${importantWords.join(
        ", "
      )}. Overall, the idea suggests that the student is trying to express an important point that can be developed further with clearer organization, supporting details, and academic wording.`
    );
  };

  const clearAll = () => {
    setStudentText("");
    setClearSummary("");
    setMainIdea("");
    setKeyPoints([]);
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={{ paddingBottom: 50 }}
    >
      <Text style={[styles.header, { color: theme.text }]}>
        Thought Clarifier
      </Text>

      <Text style={[styles.subtitle, { color: theme.subtext }]}>
        Write your ideas freely. The app will help organize them into a clearer
        academic summary.
      </Text>

      <View
        style={[
          styles.card,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        <Text style={[styles.label, { color: theme.text }]}>
          Write What Is On Your Mind
        </Text>

        <TextInput
          multiline
          placeholder="Example: I think reading is important because students can understand lessons better..."
          placeholderTextColor="#94a3b8"
          value={studentText}
          onChangeText={setStudentText}
          style={[
            styles.input,
            { backgroundColor: theme.input, color: theme.text },
          ]}
        />

        <Text style={[styles.wordCount, { color: theme.subtext }]}>
          Words:{" "}
          {studentText.trim() === ""
            ? 0
            : studentText.trim().split(/\s+/).length}
        </Text>

        <TouchableOpacity style={styles.button} onPress={clarifyThoughts}>
          <Text style={styles.buttonText}>Clarify My Thoughts</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.clearButton} onPress={clearAll}>
          <Text style={styles.buttonText}>Clear</Text>
        </TouchableOpacity>
      </View>

      {clearSummary !== "" && (
        <>
          <View
            style={[
              styles.card,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <Text style={styles.sectionTitle}>Clear Academic Summary</Text>
            <Text style={[styles.bodyText, { color: theme.subtext }]}>
              {clearSummary}
            </Text>
          </View>

          <View
            style={[
              styles.card,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <Text style={styles.sectionTitle}>Main Idea</Text>
            <Text style={[styles.bodyText, { color: theme.subtext }]}>
              {mainIdea}
            </Text>
          </View>

          <View
            style={[
              styles.card,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <Text style={styles.sectionTitle}>Organized Key Points</Text>

            {keyPoints.map((point, index) => (
              <Text
                key={index}
                style={[styles.bodyText, { color: theme.subtext }]}
              >
                • {point}
              </Text>
            ))}
          </View>
        </>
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
  container: { flex: 1, padding: 20 },

  header: {
    fontSize: 36,
    fontWeight: "bold",
    marginTop: 55,
  },

  subtitle: {
    fontSize: 16,
    lineHeight: 26,
    marginTop: 10,
    marginBottom: 24,
  },

  card: {
    borderWidth: 1,
    borderRadius: 26,
    padding: 20,
    marginBottom: 18,
  },

  label: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 14,
  },

  input: {
    minHeight: 220,
    padding: 18,
    borderRadius: 18,
    fontSize: 16,
    textAlignVertical: "top",
    marginBottom: 12,
  },

  wordCount: {
    fontWeight: "bold",
    marginBottom: 14,
  },

  button: {
    backgroundColor: "#2563eb",
    padding: 17,
    borderRadius: 16,
    marginBottom: 12,
  },

  clearButton: {
    backgroundColor: "#64748b",
    padding: 17,
    borderRadius: 16,
  },

  sectionTitle: {
    color: "#60a5fa",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 14,
  },

  bodyText: {
    fontSize: 16,
    lineHeight: 29,
  },

  backButton: {
    backgroundColor: "#ef4444",
    padding: 17,
    borderRadius: 16,
    marginBottom: 45,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});