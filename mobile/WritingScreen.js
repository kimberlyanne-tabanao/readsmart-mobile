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

export default function WritingScreen({ setScreen, updateWriting, theme }) {
  const AI_URL = "https://readsmart-backend.onrender.com/api/ai/chat";

const prompts = [
  // ===== 📚 READING & EDUCATION =====
  "Explain how reading comprehension can help students improve their academic performance.",
  "Discuss why reading regularly improves vocabulary and communication skills.",
  "Explain how critical reading helps students identify reliable information.",
  "Describe the importance of lifelong learning.",
  "Discuss the role of education in personal development.",

  // ===== 🤖 ARTIFICIAL INTELLIGENCE =====
  "Explain how artificial intelligence is transforming education.",
  "Discuss the advantages and disadvantages of AI in schools.",
  "Describe how machine learning works in simple terms.",
  "Explain how AI can help students study more effectively.",
  "Discuss ethical concerns regarding artificial intelligence.",

  // ===== 💻 TECHNOLOGY =====
  "Explain how technology has changed modern education.",
  "Describe the impact of smartphones on student learning.",
  "Discuss the importance of cybersecurity in today's world.",
  "Explain how cloud computing benefits businesses and schools.",
  "Describe how social media influences communication.",

  // ===== 🔬 SCIENCE =====
  "Explain why photosynthesis is important to life on Earth.",
  "Discuss the importance of biodiversity.",
  "Describe the process of cellular respiration.",
  "Explain how the water cycle affects ecosystems.",
  "Discuss the causes and effects of climate change.",

  // ===== 📐 MATHEMATICS =====
  "Explain how mathematics is used in everyday life.",
  "Describe the importance of statistics in decision-making.",
  "Discuss how algebra is applied in real-world situations.",
  "Explain why problem-solving skills are important.",
  "Describe how mathematics contributes to technological advancements.",

  // ===== ⚙️ ENGINEERING =====
  "Explain how engineers solve real-world problems.",
  "Discuss the importance of sustainable engineering.",
  "Describe the role of civil engineers in society.",
  "Explain how robotics is changing industries.",
  "Discuss the future of renewable energy technologies.",

  // ===== 🧠 RESEARCH & CRITICAL THINKING =====
  "Explain the importance of research in solving problems.",
  "Discuss why critical thinking is important in STEM fields.",
  "Describe the steps involved in the scientific method.",
  "Explain how evidence-based reasoning improves decision-making.",
  "Discuss the importance of fact-checking information online.",

  // ===== 🌎 ENVIRONMENT =====
  "Explain how recycling helps the environment.",
  "Discuss the importance of conserving natural resources.",
  "Describe the effects of pollution on ecosystems.",
  "Explain how renewable energy can reduce environmental problems.",
  "Discuss ways students can contribute to environmental protection.",

  // ===== ❤️ HEALTH & SOCIETY =====
  "Explain the importance of maintaining a healthy lifestyle.",
  "Discuss how exercise affects mental health.",
  "Describe the impact of stress on academic performance.",
  "Explain why time management is important for students.",
  "Discuss how teamwork contributes to success.",

  // ===== 💡 INNOVATION =====
  "Describe an invention that changed the world and explain its impact.",
  "Discuss the importance of innovation in modern society.",
  "Explain how entrepreneurship contributes to economic growth.",
  "Describe how STEM education prepares students for future careers.",
  "Discuss a future technology that could improve people's lives."
];

  const [prompt, setPrompt] = useState(prompts[0]);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [improvedText, setImprovedText] = useState("");
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(35)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 900,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -8,
          duration: 1600,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 1600,
          useNativeDriver: true,
        }),
      ])
    ).start();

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

    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 1400,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 1400,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.12, 0.3],
  });

  const wordCount =
    answer.trim() === "" ? 0 : answer.trim().split(/\s+/).length;

  const sentenceCount = answer
    .split(/[.!?]/)
    .filter((s) => s.trim().length > 0).length;

  const characterCount = answer.length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  const randomPrompt = () => {
    const next = prompts[Math.floor(Math.random() * prompts.length)];
    setPrompt(next);
    setFeedback("");
    setImprovedText("");
    setScore(null);
  };

  const askAI = async (message) => {
    const response = await fetch(AI_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "AI request failed.");
    }

    return data.reply;
  };

  const analyzeWriting = async () => {
    if (!answer.trim()) {
      Alert.alert("Missing Essay", "Please write your paragraph first.");
      return;
    }

    if (wordCount < 20) {
      Alert.alert("Too Short", "Please write at least 20 words before checking.");
      return;
    }

    try {
      setLoading(true);
      setFeedback("");
      setImprovedText("");

      const aiFeedback = await askAI(`
You are READSMART Writing Coach for Senior High School STEM students.

Evaluate this student's writing.

Prompt:
${prompt}

Student Writing:
${answer}

Give feedback using this format:

Overall Score: __/100
Grammar: __/100
Vocabulary: __/100
Clarity: __/100
Organization: __/100

Strengths:
-

Needs Improvement:
-

Suggestions:
-

Improved Version:
`);

      setFeedback(aiFeedback);

      const scoreMatch = aiFeedback.match(/Overall Score:\s*(\d+)/i);
      const finalScore = scoreMatch ? Number(scoreMatch[1]) : 80;

      setScore(finalScore);
      updateWriting && updateWriting(finalScore);
    } catch (error) {
      Alert.alert(
        "AI Error",
        "Unable to analyze writing. Please check your internet connection."
      );
    } finally {
      setLoading(false);
    }
  };

  const rewriteText = async (mode) => {
    if (!answer.trim()) {
      Alert.alert("Missing Text", "Please write something first.");
      return;
    }

    try {
      setLoading(true);
      setImprovedText("");

      const reply = await askAI(`
Rewrite this student writing in "${mode}" mode.

Keep the meaning but improve the writing.

Student Writing:
${answer}
`);

      setImprovedText(reply);
    } catch (error) {
      Alert.alert("AI Error", "Unable to rewrite text.");
    } finally {
      setLoading(false);
    }
  };

  const clearAll = () => {
    setAnswer("");
    setFeedback("");
    setImprovedText("");
    setScore(null);
  };

  return (
    <View style={[styles.wrapper, { backgroundColor: theme.background }]}>
      <Animated.View
        pointerEvents="none"
        style={[
          styles.glowOne,
          {
            opacity: glowOpacity,
            transform: [{ scale: pulseAnim }],
          },
        ]}
      />

      <Animated.View
        pointerEvents="none"
        style={[
          styles.glowTwo,
          {
            opacity: glowOpacity,
            transform: [{ translateY: floatAnim }],
          },
        ]}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          <Animated.Text
            style={[
              styles.brand,
              {
                transform: [{ scale: pulseAnim }],
              },
            ]}
          >
            READSMART WRITING
          </Animated.Text>

          <Text style={[styles.header, { color: theme.text }]}>
            Writing Practice
          </Text>

          <Text style={[styles.subtitle, { color: theme.subtext }]}>
            Practice academic writing and get AI feedback for grammar, clarity,
            vocabulary, organization, and overall score.
          </Text>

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
            <Text style={[styles.promptTitle, { color: theme.text }]}>
              Writing Prompt
            </Text>

            <Text style={[styles.prompt, { color: theme.subtext }]}>
              {prompt}
            </Text>

            <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
              <TouchableOpacity
                style={styles.promptButton}
                onPress={randomPrompt}
              >
                <Text style={styles.buttonText}>Generate New Prompt</Text>
              </TouchableOpacity>
            </Animated.View>

            <TextInput
              multiline
              placeholder="Write your paragraph or essay here..."
              placeholderTextColor="#94a3b8"
              style={[
                styles.input,
                { backgroundColor: theme.input, color: theme.text },
              ]}
              value={answer}
              onChangeText={setAnswer}
            />

            <View style={styles.statsBox}>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>{wordCount}</Text>
                <Text style={styles.statLabel}>Words</Text>
              </View>

              <View style={styles.statCard}>
                <Text style={styles.statNumber}>{sentenceCount}</Text>
                <Text style={styles.statLabel}>Sentences</Text>
              </View>
            </View>

            <View style={styles.statsBox}>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>{characterCount}</Text>
                <Text style={styles.statLabel}>Characters</Text>
              </View>

              <View style={styles.statCard}>
                <Text style={styles.statNumber}>{readingTime}</Text>
                <Text style={styles.statLabel}>Min Read</Text>
              </View>
            </View>

            <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
              <TouchableOpacity
                style={[styles.button, loading && styles.disabledButton]}
                onPress={analyzeWriting}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#ffffff" />
                ) : (
                  <Text style={styles.buttonText}>Analyze Writing</Text>
                )}
              </TouchableOpacity>
            </Animated.View>

            <View style={styles.modeRow}>
              <TouchableOpacity
                style={styles.modeButton}
                onPress={() => rewriteText("Improve Grammar")}
              >
                <Text style={styles.modeText}>Grammar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.modeButton}
                onPress={() => rewriteText("Academic Style")}
              >
                <Text style={styles.modeText}>Academic</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.modeButton}
                onPress={() => rewriteText("Simplify")}
              >
                <Text style={styles.modeText}>Simplify</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.clearButton} onPress={clearAll}>
              <Text style={styles.clearText}>Clear</Text>
            </TouchableOpacity>

            {score !== null && (
              <Animated.View
                style={[
                  styles.feedbackBox,
                  {
                    backgroundColor: theme.input,
                    opacity: fadeAnim,
                    transform: [{ translateY: slideAnim }],
                  },
                ]}
              >
                <Text style={styles.feedbackTitle}>
                  Writing Score: {score}/100
                </Text>

                <Text style={[styles.feedback, { color: theme.subtext }]}>
                  {feedback}
                </Text>
              </Animated.View>
            )}

            {improvedText !== "" && (
              <Animated.View
                style={[
                  styles.feedbackBox,
                  {
                    backgroundColor: theme.input,
                    opacity: fadeAnim,
                    transform: [{ translateY: slideAnim }],
                  },
                ]}
              >
                <Text style={styles.feedbackTitle}>Improved Version</Text>

                <Text style={[styles.feedback, { color: theme.subtext }]}>
                  {improvedText}
                </Text>
              </Animated.View>
            )}
          </Animated.View>

          <TouchableOpacity
            style={styles.back}
            onPress={() => setScreen("student")}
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
    top: -80,
    right: -80,
    width: 230,
    height: 230,
    borderRadius: 115,
    backgroundColor: "#2563eb",
  },

  glowTwo: {
    position: "absolute",
    bottom: 40,
    left: -70,
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: "#7c3aed",
  },

  container: {
    flex: 1,
  },

  content: {
    padding: 20,
    paddingBottom: 70,
  },

  brand: {
    color: "#2563eb",
    fontWeight: "100000",
    letterSpacing: 1.4,
    marginTop: 50,
    marginBottom: 6,
  },

  header: {
    fontSize: 34,
    fontWeight: "bold",
  },

  subtitle: {
    fontSize: 15,
    marginBottom: 20,
    lineHeight: 22,
    marginTop: 8,
  },

  card: {
    borderWidth: 1,
    padding: 20,
    borderRadius: 26,
  },

  promptTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },

  prompt: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 15,
  },

  promptButton: {
    backgroundColor: "#1e56c6ff",
    padding: 14,
    borderRadius: 14,
    marginBottom: 15,
  },

  input: {
    height: 240,
    borderRadius: 16,
    padding: 15,
    textAlignVertical: "top",
    fontSize: 16,
    lineHeight: 23,
  },

  statsBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
    marginTop: 12,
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
    fontSize: 12,
    fontWeight: "bold",
    marginTop: 4,
  },

  button: {
    backgroundColor: "#2563eb",
    padding: 16,
    borderRadius: 14,
    marginTop: 16,
  },

  disabledButton: {
    opacity: 0.8,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },

  modeRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 12,
  },

  modeButton: {
    flex: 1,
    backgroundColor: "#334155",
    padding: 12,
    borderRadius: 14,
  },

  modeText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 12,
  },

  clearButton: {
    backgroundColor: "#475569",
    padding: 14,
    borderRadius: 14,
    marginTop: 12,
  },

  clearText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },

  feedbackBox: {
    padding: 15,
    borderRadius: 16,
    marginTop: 15,
  },

  feedbackTitle: {
    fontWeight: "bold",
    marginBottom: 8,
    color: "#60a5fa",
    fontSize: 18,
  },

  feedback: {
    lineHeight: 22,
  },

  back: {
    backgroundColor: "#ef4444",
    padding: 16,
    borderRadius: 14,
    marginTop: 20,
    marginBottom: 50,
  },

  backText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});