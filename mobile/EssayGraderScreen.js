// @ts-nocheck
import { useEffect, useRef, useState } from "react";
import {
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  View,
  Alert,
  ActivityIndicator,
  Animated,
} from "react-native";

export default function EssayGraderScreen({ setScreen, theme }) {
  const AI_URL = "https://readsmart-backend.onrender.com/api/ai/chat";

  const [essay, setEssay] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(35)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.03,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const wordCount =
    essay.trim() === "" ? 0 : essay.trim().split(/\s+/).length;

  const sentenceCount = essay
    .split(/[.!?]/)
    .filter((sentence) => sentence.trim().length > 0).length;

  const askAI = async (prompt) => {
    const response = await fetch(AI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: prompt }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "AI request failed.");
    }

    return data.reply;
  };

  const checkGrammar = async () => {
    if (!essay.trim()) {
      Alert.alert("Missing Essay", "Please write or paste your essay first.");
      return;
    }

    if (wordCount < 10) {
      Alert.alert("Too Short", "Please enter at least 10 words.");
      return;
    }

    try {
      setLoading(true);
      setResult("");

      const reply = await askAI(`
You are READSMART Grammar Correction Coach for Senior High School STEM students.

Correct the student's writing and explain the mistakes clearly.

Student Writing:
${essay}

Return the answer using this exact format:

1. Corrected Version
- Provide the corrected version of the student's writing.

2. Grammar Mistakes and Explanations
- List the grammar mistakes.
- Explain why each correction is needed.

3. Upgraded Academic Version
- Rewrite the text in a more formal and academic style.

4. Clarity Suggestions
- Give practical suggestions to make the writing clearer.

5. Scores
Grammar: __/100
Clarity: __/100
Academic Tone: __/100
Organization: __/100
Overall: __/100
`);

      setResult(reply);
    } catch (error) {
      Alert.alert(
        "AI Error",
        "Unable to check grammar. Please check your internet connection."
      );
    } finally {
      setLoading(false);
    }
  };

  const rewriteMode = async (mode) => {
    if (!essay.trim()) {
      Alert.alert("Missing Text", "Please write or paste your essay first.");
      return;
    }

    try {
      setLoading(true);
      setResult("");

      const reply = await askAI(`
You are READSMART Writing Improvement Assistant.

Rewrite the student's writing using this mode: ${mode}

Student Writing:
${essay}

Return:
1. Rewritten Version
2. What Changed
3. Why It Is Better
`);

      setResult(reply);
    } catch (error) {
      Alert.alert("AI Error", "Unable to improve the essay.");
    } finally {
      setLoading(false);
    }
  };

  const clearAll = () => {
    setEssay("");
    setResult("");
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        }}
      >
        <Text style={styles.brand}>READSMART GRAMMAR COACH</Text>

        <Text style={[styles.header, { color: theme.text }]}>
          Essay Grammar Correction
        </Text>

        <Text style={[styles.subtitle, { color: theme.subtext }]}>
          Paste your essay and get grammar corrections, explanations, upgraded
          academic version, clarity suggestions, and writing scores.
        </Text>

        <Animated.View
          style={[
            styles.card,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
              transform: [{ scale: pulseAnim }],
            },
          ]}
        >
          <Text style={[styles.label, { color: theme.text }]}>
            Student Essay
          </Text>

          <TextInput
            multiline
            placeholder="Write or paste your essay here..."
            placeholderTextColor="#94a3b8"
            value={essay}
            onChangeText={setEssay}
            style={[
              styles.input,
              {
                backgroundColor: theme.input,
                color: theme.text,
              },
            ]}
          />

          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{wordCount}</Text>
              <Text style={styles.statLabel}>Words</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{sentenceCount}</Text>
              <Text style={styles.statLabel}>Sentences</Text>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.mainButton, loading && styles.disabledButton]}
            onPress={checkGrammar}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.buttonText}>Check Grammar</Text>
            )}
          </TouchableOpacity>

          <View style={styles.modeRow}>
            <TouchableOpacity
              style={styles.modeButton}
              onPress={() => rewriteMode("Make Academic")}
              disabled={loading}
            >
              <Text style={styles.modeText}>Academic</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modeButton}
              onPress={() => rewriteMode("Simplify")}
              disabled={loading}
            >
              <Text style={styles.modeText}>Simplify</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modeButton}
              onPress={() => rewriteMode("Improve Essay")}
              disabled={loading}
            >
              <Text style={styles.modeText}>Improve</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.clearButton} onPress={clearAll}>
            <Text style={styles.buttonText}>Clear</Text>
          </TouchableOpacity>
        </Animated.View>

        {result !== "" && (
          <Animated.View
            style={[
              styles.resultCard,
              {
                backgroundColor: theme.card,
                borderColor: theme.border,
                opacity: fadeAnim,
              },
            ]}
          >
            <Text style={[styles.resultTitle, { color: theme.text }]}>
              Grammar Feedback
            </Text>

            <Text style={[styles.resultText, { color: theme.subtext }]}>
              {result}
            </Text>
          </Animated.View>
        )}

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setScreen("student")}
        >
          <Text style={styles.buttonText}>Back to Dashboard</Text>
        </TouchableOpacity>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  content: {
    padding: 22,
    paddingBottom: 70,
  },

  brand: {
    color: "#2563eb",
    fontWeight: "900",
    letterSpacing: 1.3,
    marginTop: 55,
    marginBottom: 6,
  },

  header: {
    fontSize: 34,
    fontWeight: "bold",
  },

  subtitle: {
    fontSize: 15,
    lineHeight: 24,
    marginTop: 10,
    marginBottom: 22,
  },

  card: {
    borderWidth: 1,
    borderRadius: 26,
    padding: 18,
    marginBottom: 22,
  },

  label: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
  },

  input: {
    minHeight: 240,
    borderRadius: 18,
    padding: 16,
    fontSize: 15,
    lineHeight: 23,
    textAlignVertical: "top",
  },

  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
  },

  statCard: {
    flex: 1,
    backgroundColor: "#1e293b",
    borderRadius: 16,
    padding: 14,
  },

  statNumber: {
    color: "#60a5fa",
    fontSize: 22,
    fontWeight: "bold",
  },

  statLabel: {
    color: "#cbd5e1",
    fontWeight: "bold",
    marginTop: 4,
  },

  mainButton: {
    backgroundColor: "#2563eb",
    padding: 16,
    borderRadius: 16,
    marginTop: 16,
  },

  disabledButton: {
    opacity: 0.8,
  },

  modeRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 12,
  },

  modeButton: {
    flex: 1,
    backgroundColor: "#334155",
    padding: 13,
    borderRadius: 14,
  },

  modeText: {
    color: "#ffffff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 12,
  },

  clearButton: {
    backgroundColor: "#64748b",
    padding: 15,
    borderRadius: 16,
    marginTop: 12,
  },

  resultCard: {
    borderWidth: 1,
    borderRadius: 26,
    padding: 18,
    marginBottom: 20,
  },

  resultTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
  },

  resultText: {
    fontSize: 15,
    lineHeight: 25,
  },

  backButton: {
    backgroundColor: "#1660c8ff",
    padding: 16,
    borderRadius: 16,
    marginBottom: 40,
  },

  buttonText: {
    color: "#ffffff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 15,
  },
});