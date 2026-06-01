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
  ActivityIndicator,
} from "react-native";
import * as Speech from "expo-speech";

export default function ArticleScreen({
  setScreen,
  setArticleSummary,
  updateReading,
  addToHistory,
  theme,
}) {
  const [articleLink, setArticleLink] = useState("");
  const [summary, setSummary] = useState("");
  const [mainIdea, setMainIdea] = useState("");
  const [keywords, setKeywords] = useState([]);
  const [reflection, setReflection] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Change this IP to your current Mac IP
const API_URL = "https://readsmart-backend.onrender.com/api/ai/summary";

  const generateReadingPractice = async () => {
    if (!articleLink.trim()) {
      Alert.alert("Missing Link", "Please paste an article link.");
      return;
    }

    try {
      setLoading(true);
      setSummary("");
      setMainIdea("");
      setKeywords([]);

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          url: articleLink.trim(),
        }),
      });

      const data = await response.json();

      if (data.success) {
        const generatedSummary = data.summary;

        setSummary(generatedSummary);
        setArticleSummary && setArticleSummary(generatedSummary);

        const sentences = generatedSummary
          .split(/[.!?]/)
          .map((sentence) => sentence.trim())
          .filter((sentence) => sentence.length > 20);

        setMainIdea(sentences[0] || generatedSummary);

        const words = generatedSummary
          .replace(/[^\w\s]/g, "")
          .split(" ")
          .filter((word) => word.length >= 7);

        setKeywords([...new Set(words)].slice(0, 10));

        updateReading && updateReading();

        addToHistory &&
          addToHistory({
            title: "Reading Practice Article",
            link: articleLink.trim(),
            summary: generatedSummary,
            type: "Reading Practice",
          });
      } else {
        Alert.alert("Reading Error", data.message || "Unable to read article.");
      }
    } catch {
      Alert.alert(
        "Connection Error",
        "Cannot connect to backend server. For offline reading, use the Academic Library."
      );
    } finally {
      setLoading(false);
    }
  };

  const speakText = async () => {
    if (!summary) {
      Alert.alert("No Text", "Generate reading practice first.");
      return;
    }

    try {
      await Speech.stop();
      setIsSpeaking(true);

      const cleanedText = summary
        .replace(/\bAI\b/g, "Artificial Intelligence")
        .replace(/\bNLP\b/g, "Natural Language Processing")
        .replace(/\bSTEM\b/g, "S T E M")
        .replace(/\bICT\b/g, "I C T")
        .replace(/\bABM\b/g, "A B M")
        .replace(/\bHUMSS\b/g, "HUMS")
        .replace(/\n/g, " ");

      const sentences = cleanedText
        .split(/(?<=[.!?])\s+/)
        .filter((sentence) => sentence.trim().length > 0);

      let index = 0;

      const speakNext = () => {
        if (index >= sentences.length) {
          setIsSpeaking(false);
          return;
        }

        Speech.speak(sentences[index], {
          language: "en-US",
          rate: 0.5,
          pitch: 0.95,
          volume: 1.0,
          onDone: () => {
            index++;
            setTimeout(speakNext, 400);
          },
          onStopped: () => {
            setIsSpeaking(false);
          },
          onError: () => {
            setIsSpeaking(false);
          },
        });
      };

      speakNext();
    } catch {
      setIsSpeaking(false);
    }
  };

  const stopSpeech = async () => {
    await Speech.stop();
    setIsSpeaking(false);
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={{ paddingBottom: 50 }}
    >
      <Text style={[styles.header, { color: theme.text }]}>
        Reading Practice
      </Text>

      <Text style={[styles.subtitle, { color: theme.subtext }]}>
        Paste an article link to generate the main idea, important details,
        vocabulary focus, and reflection activity.
      </Text>

      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.card,
            borderColor: theme.border,
          },
        ]}
      >
        <Text style={[styles.label, { color: theme.text }]}>Article Link</Text>

        <TextInput
          placeholder="Paste article link here..."
          placeholderTextColor="#94a3b8"
          value={articleLink}
          onChangeText={setArticleLink}
          autoCapitalize="none"
          style={[
            styles.input,
            {
              backgroundColor: theme.input,
              color: theme.text,
            },
          ]}
        />

        <TouchableOpacity
          style={styles.generateButton}
          onPress={generateReadingPractice}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Generate Reading Practice</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.listenButton}
          onPress={speakText}
          disabled={isSpeaking}
        >
          <Text style={styles.buttonText}>
            {isSpeaking ? "Reading..." : "Listen to Reading Details"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.stopButton} onPress={stopSpeech}>
          <Text style={styles.buttonText}>Stop Audio</Text>
        </TouchableOpacity>
      </View>

      {summary !== "" && (
        <>
          <View
            style={[
              styles.resultCard,
              {
                backgroundColor: theme.card,
                borderColor: theme.border,
              },
            ]}
          >
            <Text style={styles.sectionTitle}>Main Idea</Text>
            <Text style={[styles.bodyText, { color: theme.subtext }]}>
              {mainIdea}
            </Text>
          </View>

          <View
            style={[
              styles.resultCard,
              {
                backgroundColor: theme.card,
                borderColor: theme.border,
              },
            ]}
          >
            <Text style={styles.sectionTitle}>Important Details</Text>
            <Text style={[styles.bodyText, { color: theme.subtext }]}>
              {summary}
            </Text>
          </View>

          <View
            style={[
              styles.resultCard,
              {
                backgroundColor: theme.card,
                borderColor: theme.border,
              },
            ]}
          >
            <Text style={styles.sectionTitle}>Vocabulary Focus</Text>

            {keywords.map((word, index) => (
              <Text
                key={index}
                style={[styles.bodyText, { color: theme.subtext }]}
              >
                • {word}
              </Text>
            ))}
          </View>

          <View
            style={[
              styles.resultCard,
              {
                backgroundColor: theme.card,
                borderColor: theme.border,
              },
            ]}
          >
            <Text style={styles.sectionTitle}>Reflection Activity</Text>

            <TextInput
              multiline
              placeholder="Write what you learned from this article..."
              placeholderTextColor="#94a3b8"
              value={reflection}
              onChangeText={setReflection}
              style={[
                styles.reflectionInput,
                {
                  backgroundColor: theme.input,
                  color: theme.text,
                },
              ]}
            />

            <Text style={[styles.wordCount, { color: theme.subtext }]}>
              Words:{" "}
              {reflection.trim() === ""
                ? 0
                : reflection.trim().split(/\s+/).length}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.quizButton}
            onPress={() => setScreen("assessment")}
          >
            <Text style={styles.buttonText}>Take Quiz Based on This Article</Text>
          </TouchableOpacity>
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
  container: {
    flex: 1,
    padding: 20,
  },

  header: {
    fontSize: 36,
    fontWeight: "bold",
    marginTop: 55,
  },

  subtitle: {
    fontSize: 17,
    lineHeight: 28,
    marginTop: 8,
    marginBottom: 26,
  },

  card: {
    borderWidth: 1,
    borderRadius: 28,
    padding: 20,
    marginBottom: 24,
  },

  label: {
    fontSize: 19,
    fontWeight: "bold",
    marginBottom: 14,
  },

  input: {
    padding: 18,
    borderRadius: 18,
    fontSize: 16,
    marginBottom: 18,
  },

  generateButton: {
    backgroundColor: "#2563eb",
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
  },

  listenButton: {
    backgroundColor: "#16a34a",
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
  },

  stopButton: {
    backgroundColor: "#f59e0b",
    padding: 18,
    borderRadius: 18,
  },

  resultCard: {
    borderWidth: 1,
    borderRadius: 24,
    padding: 20,
    marginBottom: 18,
  },

  sectionTitle: {
    color: "#60a5fa",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
  },

  bodyText: {
    fontSize: 16,
    lineHeight: 28,
  },

  reflectionInput: {
    minHeight: 140,
    borderRadius: 16,
    padding: 15,
    textAlignVertical: "top",
    fontSize: 16,
  },

  wordCount: {
    marginTop: 10,
    fontWeight: "bold",
  },

  quizButton: {
    backgroundColor: "#7c3aed",
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
  },

  backButton: {
    backgroundColor: "#ef4444",
    padding: 18,
    borderRadius: 18,
    marginBottom: 45,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "bold",
  },
});