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
import * as DocumentPicker from "expo-document-picker";
import * as Speech from "expo-speech";

export default function AISummary({
  setScreen,
  theme,
  updateSummary,
  addToHistory,
  setArticleSummary,
  setGeneratedQuiz,
}) {
  const API_URL = "https://readsmart-backend.onrender.com/api/ai/summary";

  const [articleLink, setArticleLink] = useState("");
  const [text, setText] = useState("");
  const [selectedPdf, setSelectedPdf] = useState(null);
  const [loading, setLoading] = useState(false);
  const [summaryText, setSummaryText] = useState("");
  const [sourceInfo, setSourceInfo] = useState("");

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(35)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const resultAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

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
        Animated.timing(floatAnim, {
          toValue: -8,
          duration: 1800,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 1800,
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.03,
          duration: 1300,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1300,
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  useEffect(() => {
    if (summaryText) {
      resultAnim.setValue(0);
      Animated.timing(resultAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }).start();
    }
  }, [summaryText]);

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.12, 0.28],
  });

  const extractQuiz = (content) => {
    const sentences = content
      .split(/[.!?]/)
      .map((item) => item.trim())
      .filter((item) => item.length > 45);

    const words = [
      ...new Set(
        content
          .toLowerCase()
          .replace(/[^\w\s]/g, "")
          .split(/\s+/)
          .filter((word) => word.length >= 7)
      ),
    ];

    const mainIdea = sentences[0] || "The article explains an important academic topic.";
    const detail = sentences[1] || mainIdea;
    const concept = words[0] || "comprehension";
    const conceptTwo = words[1] || "analysis";

    return [
      {
        question: "What is the main idea of the analyzed article?",
        options: [
          mainIdea,
          "The article is mainly about entertainment.",
          "The article does not present any academic concept.",
          "The article only discusses personal opinions.",
        ],
        answer: mainIdea,
      },
      {
        question: "Which detail is supported by the article explanation?",
        options: [
          detail,
          "The article says studying is unnecessary.",
          "The article has no useful information.",
          "The article focuses only on unrelated topics.",
        ],
        answer: detail,
      },
      {
        question: "Which key term is most related to the article?",
        options: [concept, "basketball", "vacation", "television"],
        answer: concept,
      },
      {
        question: "Which concept should students review from the article?",
        options: [conceptTwo, "shopping", "gaming", "cooking"],
        answer: conceptTwo,
      },
      {
        question: "What skill is practiced by answering this article-based quiz?",
        options: [
          "Academic reading comprehension",
          "Random guessing",
          "Passive watching",
          "Typing speed only",
        ],
        answer: "Academic reading comprehension",
      },
    ];
  };

  const pickPdf = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "application/pdf",
        copyToCacheDirectory: true,
      });

      if (result.canceled) return;

      const file = result.assets?.[0];

      if (!file) {
        Alert.alert("PDF Error", "Unable to select PDF.");
        return;
      }

      setSelectedPdf(file);
      setArticleLink("");
      setText("");
      setSummaryText("");
      setSourceInfo("");
    } catch {
      Alert.alert("PDF Error", "Unable to open document picker.");
    }
  };

  const generateSummary = async () => {
    const cleanLink = articleLink.trim();
    const cleanText = text.trim();

    if (!cleanLink && !cleanText && !selectedPdf) {
      Alert.alert(
        "Missing Article",
        "Paste an article URL, paste article text, or upload a PDF first."
      );
      return;
    }

    try {
      setLoading(true);
      setSummaryText("");
      setSourceInfo("");
      Speech.stop();

      const formData = new FormData();

      if (selectedPdf) {
        formData.append("pdf", {
          uri: selectedPdf.uri,
          name: selectedPdf.name || "article.pdf",
          type: selectedPdf.mimeType || "application/pdf",
        });
      } else if (cleanLink) {
        formData.append("url", cleanLink);
      } else {
        formData.append("text", cleanText);
      }

      const response = await fetch(API_URL, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        Alert.alert(
          "Summary Error",
          data.error || "Unable to summarize material."
        );
        return;
      }

      const finalSummary = data.summary || "No summary returned.";
      const finalSource = `${data.sourceType || "Source"}${
        data.title ? ` • ${data.title}` : ""
      }`;

      setSummaryText(finalSummary);
      setSourceInfo(finalSource);

      setArticleSummary && setArticleSummary(finalSummary);
      setGeneratedQuiz && setGeneratedQuiz(extractQuiz(finalSummary));

      updateSummary && updateSummary();

      addToHistory &&
        addToHistory({
          title: data.title || "AI Academic Summary",
          type: "AI Summary",
          summary: finalSummary,
          link: cleanLink || "",
        });
    } catch (error) {
      console.log("AI SUMMARY ERROR:", error);

      Alert.alert(
        "Connection Error",
        "Cannot connect to READSMART backend. Please check your internet connection."
      );
    } finally {
      setLoading(false);
    }
  };

  const speakSummary = () => {
    if (!summaryText) {
      Alert.alert("No Summary", "Generate a summary first.");
      return;
    }

    Speech.stop();
    Speech.speak(summaryText, {
      language: "en",
      pitch: 1,
      rate: 0.9,
    });
  };

  const stopSpeaking = () => {
    Speech.stop();
  };

  const clearAll = () => {
    Speech.stop();
    setArticleLink("");
    setText("");
    setSelectedPdf(null);
    setSummaryText("");
    setSourceInfo("");
    setArticleSummary && setArticleSummary("");
    setGeneratedQuiz && setGeneratedQuiz([]);
  };

  return (
    <View style={[styles.wrapper, { backgroundColor: theme.background }]}>
      <Animated.View
        pointerEvents="none"
        style={[
          styles.glowOne,
          {
            opacity: glowOpacity,
            transform: [{ translateY: floatAnim }],
          },
        ]}
      />

      <Animated.View
        pointerEvents="none"
        style={[
          styles.glowTwo,
          {
            opacity: glowOpacity,
            transform: [{ scale: pulseAnim }],
          },
        ]}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          <View style={styles.headerRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.brand}>READSMART AI</Text>

              <Text style={[styles.title, { color: theme.text }]}>
                Academic Summary
              </Text>

              <Text style={[styles.subtitle, { color: theme.subtext }]}>
                Analyze articles, pasted text, and PDFs with professional AI
                explanations, vocabulary, study notes, references, audio
                reading support, and comprehension quiz generation.
              </Text>
            </View>

            <Animated.View
              style={[
                styles.aiBadge,
                {
                  transform: [{ translateY: floatAnim }, { scale: pulseAnim }],
                },
              ]}
            >
              <Text style={styles.aiBadgeText}>AI</Text>
            </Animated.View>
          </View>

          <View style={styles.modeRow}>
            {["URL", "TEXT", "PDF"].map((item) => (
              <Animated.View key={item} style={styles.modeChip}>
                <Text style={styles.modeChipText}>{item}</Text>
              </Animated.View>
            ))}
          </View>

          <Animated.View
            style={[
              styles.card,
              {
                backgroundColor: theme.card,
                borderColor: theme.border,
                transform: [{ translateY: floatAnim }],
              },
            ]}
          >
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Learning Material Input
            </Text>

            <Text style={[styles.label, { color: theme.text }]}>
              1. Paste Article URL
            </Text>

            <TextInput
              placeholder="Example: https://www.britannica.com/science/photosynthesis"
              placeholderTextColor="#94a3b8"
              value={articleLink}
              onChangeText={(value) => {
                setArticleLink(value);
                if (value.trim()) {
                  setSelectedPdf(null);
                  setText("");
                }
              }}
              autoCapitalize="none"
              autoCorrect={false}
              style={[
                styles.linkInput,
                {
                  backgroundColor: theme.input,
                  color: theme.text,
                },
              ]}
            />

            <Text style={[styles.orText, { color: theme.subtext }]}>OR</Text>

            <Text style={[styles.label, { color: theme.text }]}>
              2. Paste Article Text
            </Text>

            <TextInput
              placeholder="Paste article text here..."
              placeholderTextColor="#94a3b8"
              value={text}
              onChangeText={(value) => {
                setText(value);
                if (value.trim()) {
                  setSelectedPdf(null);
                  setArticleLink("");
                }
              }}
              multiline
              style={[
                styles.input,
                {
                  backgroundColor: theme.input,
                  color: theme.text,
                },
              ]}
            />

            <Text style={[styles.orText, { color: theme.subtext }]}>OR</Text>

            <Text style={[styles.label, { color: theme.text }]}>
              3. Upload PDF
            </Text>

            <TouchableOpacity style={styles.pdfButton} onPress={pickPdf}>
              <Text style={styles.buttonText}>
                {selectedPdf ? "Change Selected PDF" : "Choose PDF File"}
              </Text>
            </TouchableOpacity>

            {selectedPdf && (
              <Animated.View
                style={[
                  styles.pdfInfoBox,
                  {
                    transform: [{ scale: pulseAnim }],
                  },
                ]}
              >
                <Text style={styles.pdfInfoText}>
                  Selected: {selectedPdf.name || "PDF file"}
                </Text>
              </Animated.View>
            )}

            <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
              <TouchableOpacity
                style={[styles.button, loading && styles.disabledButton]}
                onPress={generateSummary}
                disabled={loading}
              >
                {loading ? (
                  <View style={styles.loadingRow}>
                    <ActivityIndicator color="#ffffff" />
                    <Text style={styles.loadingText}>
                      READSMART is analyzing...
                    </Text>
                  </View>
                ) : (
                  <Text style={styles.buttonText}>
                    Generate Professional Analysis
                  </Text>
                )}
              </TouchableOpacity>
            </Animated.View>

            <TouchableOpacity style={styles.clearButton} onPress={clearAll}>
              <Text style={styles.clearText}>Clear</Text>
            </TouchableOpacity>
          </Animated.View>

          {summaryText !== "" && (
            <Animated.View
              style={[
                styles.resultCard,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border,
                  opacity: resultAnim,
                  transform: [
                    {
                      translateY: resultAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [25, 0],
                      }),
                    },
                  ],
                },
              ]}
            >
              <Text style={[styles.resultTitle, { color: theme.text }]}>
                Professional Article Explanation
              </Text>

              {sourceInfo !== "" && (
                <View style={styles.sourceBox}>
                  <Text style={styles.sourceLabel}>Source Information</Text>
                  <Text style={styles.sourceInfo}>{sourceInfo}</Text>
                </View>
              )}

              <Text style={[styles.resultText, { color: theme.subtext }]}>
                {summaryText}
              </Text>

              <TouchableOpacity
                style={styles.quizButton}
                onPress={() => setScreen("assessment")}
              >
                <Text style={styles.buttonText}>
                  Take Academic Comprehension Quiz
                </Text>
              </TouchableOpacity>

              <View style={styles.ttsRow}>
                <TouchableOpacity
                  style={styles.speakButton}
                  onPress={speakSummary}
                >
                  <Text style={styles.buttonText}>Read Aloud</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.stopButton}
                  onPress={stopSpeaking}
                >
                  <Text style={styles.buttonText}>Stop</Text>
                </TouchableOpacity>
              </View>
            </Animated.View>
          )}

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => {
              Speech.stop();
              setScreen("student");
            }}
          >
            <Text style={styles.backText}>Back to Dashboard</Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },

  glowOne: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#2563eb",
    top: -80,
    right: -80,
  },

  glowTwo: {
    position: "absolute",
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: "#7c3aed",
    bottom: 50,
    left: -70,
  },

  container: {
    flex: 1,
  },

  content: {
    padding: 22,
    paddingBottom: 70,
  },

  headerRow: {
    marginTop: 55,
    marginBottom: 18,
    flexDirection: "row",
    alignItems: "flex-start",
  },

  brand: {
    color: "#2563eb",
    fontSize: 13,
    fontWeight: "900",
    letterSpacing: 1.6,
    marginBottom: 6,
  },

  title: {
    fontSize: 38,
    fontWeight: "bold",
  },

  subtitle: {
    marginTop: 12,
    fontSize: 16,
    lineHeight: 25,
    marginBottom: 16,
  },

  aiBadge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#2563eb",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
    shadowColor: "#2563eb",
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },

  aiBadgeText: {
    color: "#ffffff",
    fontWeight: "900",
    fontSize: 18,
  },

  modeRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 18,
  },

  modeChip: {
    backgroundColor: "#dbeafe",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },

  modeChipText: {
    color: "#1e40af",
    fontWeight: "900",
    fontSize: 12,
  },

  card: {
    borderWidth: 1,
    borderRadius: 28,
    padding: 20,
    marginBottom: 22,
    shadowColor: "#2563eb",
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 5,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 18,
  },

  label: {
    fontSize: 17,
    fontWeight: "bold",
    marginBottom: 10,
  },

  linkInput: {
    borderRadius: 18,
    padding: 16,
    fontSize: 15,
    marginBottom: 14,
  },

  orText: {
    textAlign: "center",
    fontWeight: "bold",
    marginBottom: 14,
  },

  input: {
    minHeight: 150,
    borderRadius: 18,
    padding: 16,
    fontSize: 15,
    textAlignVertical: "top",
    marginBottom: 15,
    lineHeight: 22,
  },

  pdfButton: {
    backgroundColor: "#7c3aed",
    padding: 16,
    borderRadius: 18,
    marginBottom: 12,
  },

  pdfInfoBox: {
    backgroundColor: "#1e293b",
    padding: 12,
    borderRadius: 14,
    marginBottom: 14,
  },

  pdfInfoText: {
    color: "#ffffff",
    fontWeight: "bold",
  },

  button: {
    backgroundColor: "#2563eb",
    padding: 17,
    borderRadius: 18,
    marginBottom: 12,
  },

  disabledButton: {
    opacity: 0.8,
  },

  loadingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  loadingText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 14,
  },

  buttonText: {
    color: "#ffffff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },

  clearButton: {
    backgroundColor: "#334155",
    padding: 15,
    borderRadius: 18,
  },

  clearText: {
    color: "#ffffff",
    textAlign: "center",
    fontWeight: "bold",
  },

  resultCard: {
    borderWidth: 1,
    borderRadius: 28,
    padding: 20,
    marginBottom: 22,
  },

  resultTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 14,
  },

  sourceBox: {
    backgroundColor: "#0f172a",
    padding: 14,
    borderRadius: 16,
    marginBottom: 16,
  },

  sourceLabel: {
    color: "#93c5fd",
    fontWeight: "900",
    marginBottom: 5,
  },

  sourceInfo: {
    color: "#ffffff",
    fontWeight: "bold",
    lineHeight: 22,
  },

  resultText: {
    fontSize: 15,
    lineHeight: 26,
  },

  quizButton: {
    backgroundColor: "#16a34a",
    padding: 15,
    borderRadius: 16,
    marginTop: 15,
  },

  ttsRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 18,
  },

  speakButton: {
    flex: 1,
    backgroundColor: "#16a34a",
    padding: 15,
    borderRadius: 16,
  },

  stopButton: {
    flex: 1,
    backgroundColor: "#dc2626",
    padding: 15,
    borderRadius: 16,
  },

  backButton: {
    backgroundColor: "#ef4444",
    padding: 18,
    borderRadius: 18,
  },

  backText: {
    color: "#ffffff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});