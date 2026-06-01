// @ts-nocheck
import { useEffect, useRef, useState } from "react";
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  View,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Animated,
} from "react-native";

export default function StudentDashboard({
  setScreen,
  logout,
  profile,
  theme,
  darkMode,
  setDarkMode,
}) {
  const AI_API_URL = "https://readsmart-backend.onrender.com/api/ai/chat";

  const [chatOpen, setChatOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hi! I’m READSMART Chatbot. Ask me anything about reading, summaries, vocabulary, STEM, or writing.",
    },
  ]);

  const waveAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const floatingAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  const titleAnim = useRef(new Animated.Value(1)).current;
  const cardAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(waveAnim, {
          toValue: 1,
          duration: 450,
          useNativeDriver: true,
        }),
        Animated.timing(waveAnim, {
          toValue: -1,
          duration: 450,
          useNativeDriver: true,
        }),
        Animated.timing(waveAnim, {
          toValue: 0,
          duration: 450,
          useNativeDriver: true,
        }),
      ])
    ).start();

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
      Animated.timing(cardAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(floatingAnim, {
          toValue: -10,
          duration: 1800,
          useNativeDriver: true,
        }),
        Animated.timing(floatingAnim, {
          toValue: 0,
          duration: 1800,
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.04,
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

    Animated.loop(
      Animated.sequence([
        Animated.timing(titleAnim, {
          toValue: 1.02,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(titleAnim, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const handRotate = waveAnim.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: ["-20deg", "0deg", "25deg"],
  });

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.15, 0.35],
  });

  const tools = [
    ["Academic Library", "Read SHS articles", "library", "📘"],
    ["AI Summary", "Summarize texts", "summary", "📝"],
    ["Essay Grader", "Check essays", "essaygrader", "🧾"],
    ["Assessment Quiz", "Practice quizzes", "assessment", "🧠"],
    ["Writing Practice", "Improve writing", "writing", "✍️"],
    ["Study Plans", "Study routines", "studyplan", "📋"],
    ["Reading History", "Track activities", "history", "📚"],
    ["Student Profile", "View profile", "profile", "👤"],
  ];

  const quickQuestions = ["Main idea", "Summarize", "Vocabulary", "Essay help"];

  const getBotReply = async (text) => {
    try {
      console.log("Sending to backend:", AI_API_URL);

      const response = await fetch(AI_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: text,
        }),
      });

      console.log("Backend status:", response.status);

      const data = await response.json();

      console.log("Backend response:", data);

      if (!response.ok) {
        return `Backend error ${response.status}: ${
          data?.error || data?.message || "Request failed."
        }`;
      }

      if (data?.reply) {
        return data.reply;
      }

      return "Backend connected, but no reply was returned.";
    } catch (error) {
      console.log("CHATBOT FETCH ERROR:", error);

      return `Cannot connect to backend. Check your internet connection and Render server. Error: ${error.message}`;
    }
  };

  const sendMessage = async (customQuestion = null) => {
    const textToSend = customQuestion || question.trim();

    if (!textToSend) return;

    setMessages((prev) => [...prev, { role: "user", text: textToSend }]);
    setQuestion("");
    setIsTyping(true);

    const reply = await getBotReply(textToSend);

    setMessages((prev) => [...prev, { role: "bot", text: reply }]);
    setIsTyping(false);
  };

  const clearChat = () => {
    setMessages([
      {
        role: "bot",
        text: "Chat cleared. What do you want to learn next?",
      },
    ]);
  };

  const MiniRobot = () => (
    <View style={styles.robotMiniScene}>
      <Animated.View
        style={[
          styles.robotMiniGlow,
          {
            opacity: glowOpacity,
            transform: [{ scale: pulseAnim }],
          },
        ]}
      />

      <Animated.View
        style={[
          styles.robotMiniBody,
          {
            transform: [{ translateY: floatingAnim }],
          },
        ]}
      >
        <View style={styles.robotMiniFace}>
          <View style={styles.robotMiniEye} />
          <View style={styles.robotMiniEye} />
          <Text style={styles.robotMiniMouth}>⌄</Text>
        </View>

        <Animated.View
          style={[
            styles.robotMiniHand,
            {
              transform: [{ rotate: handRotate }],
            },
          ]}
        >
          <Text style={styles.robotMiniHandText}>👋</Text>
        </Animated.View>
      </Animated.View>
    </View>
  );

  return (
    <View style={[styles.wrapper, { backgroundColor: theme.background }]}>
      <Animated.View
        pointerEvents="none"
        style={[
          styles.backgroundGlowOne,
          {
            opacity: glowOpacity,
            transform: [{ translateY: floatingAnim }],
          },
        ]}
      />

      <Animated.View
        pointerEvents="none"
        style={[
          styles.backgroundGlowTwo,
          {
            opacity: glowOpacity,
            transform: [{ scale: pulseAnim }],
          },
        ]}
      />

      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          <View style={styles.headerRow}>
            <View style={{ flex: 1 }}>
              <Animated.Text
                style={[styles.brand, { transform: [{ scale: titleAnim }] }]}
              >
                READSMART
              </Animated.Text>

              <Text style={[styles.title, { color: theme.text }]}>
                Student Dashboard
              </Text>

              <Text style={[styles.subtitle, { color: theme.subtext }]}>
                Welcome back, {profile?.fullName || "Student"}
              </Text>
            </View>

            <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
              <TouchableOpacity
                style={styles.themeButton}
                onPress={() => setDarkMode(!darkMode)}
              >
                <Text style={styles.themeText}>{darkMode ? "☀️" : "🌙"}</Text>
              </TouchableOpacity>
            </Animated.View>
          </View>

          <Animated.Text style={[styles.sectionTitle, { color: theme.text }]}>
            Learning Tools
          </Animated.Text>

          <Animated.View style={[styles.toolsGrid, { opacity: fadeAnim }]}>
            {tools.map((tool, index) => (
              <Animated.View
                key={`${tool[2]}-${index}`}
                style={{
                  width: "48%",
                  opacity: cardAnim,
                  transform: [
                    {
                      translateY: cardAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [30, 0],
                      }),
                    },
                  ],
                }}
              >
                <TouchableOpacity
                  style={[
                    styles.toolCard,
                    styles.cardShadow,
                    {
                      backgroundColor: theme.card,
                      borderColor: theme.border,
                    },
                  ]}
                  onPress={() => setScreen(tool[2])}
                >
                  <Animated.View
                    style={[styles.iconBox, { transform: [{ scale: pulseAnim }] }]}
                  >
                    <Text style={styles.icon}>{tool[3]}</Text>
                  </Animated.View>

                  <Text style={[styles.toolTitle, { color: theme.text }]}>
                    {tool[0]}
                  </Text>

                  <Text style={[styles.toolSubtitle, { color: theme.subtext }]}>
                    {tool[1]}
                  </Text>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </Animated.View>

          <TouchableOpacity style={styles.logoutButton} onPress={logout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>

      {!chatOpen && (
        <Animated.View
          style={[
            styles.sideRobotButton,
            {
              transform: [{ translateY: floatingAnim }, { scale: pulseAnim }],
            },
          ]}
        >
          <TouchableOpacity activeOpacity={0.9} onPress={() => setChatOpen(true)}>
            <MiniRobot />
            <Text style={styles.sideRobotText}>Chatbot</Text>
          </TouchableOpacity>
        </Animated.View>
      )}

      {chatOpen && (
        <Animated.View style={[styles.chatOverlay, { opacity: fadeAnim }]}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
            style={styles.sideChatPanel}
          >
            <View style={styles.chatHeader}>
              <View style={styles.chatRobotWrap}>
                <MiniRobot />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.chatTitle}>READSMART Chatbot</Text>
                <Text style={styles.chatSubtitle}>Online • Academic assistant</Text>
              </View>

              <TouchableOpacity onPress={() => setChatOpen(false)}>
                <Text style={styles.closeText}>×</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.quickRow}>
              {quickQuestions.map((item, index) => (
                <TouchableOpacity
                  key={`${item}-${index}`}
                  style={styles.quickButton}
                  onPress={() => sendMessage(item)}
                >
                  <Text style={styles.quickText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <ScrollView
              style={styles.chatMessages}
              contentContainerStyle={{ paddingBottom: 10 }}
            >
              {messages.map((msg, index) => (
                <View
                  key={`${msg.role}-${index}`}
                  style={[
                    styles.messageRow,
                    msg.role === "user"
                      ? { justifyContent: "flex-end" }
                      : { justifyContent: "flex-start" },
                  ]}
                >
                  <View
                    style={[
                      styles.bubble,
                      msg.role === "user" ? styles.userBubble : styles.botBubble,
                    ]}
                  >
                    <Text style={styles.bubbleText}>{msg.text}</Text>
                  </View>
                </View>
              ))}

              {isTyping && (
                <View style={styles.messageRow}>
                  <View style={[styles.bubble, styles.botBubble]}>
                    <Text style={styles.typingText}>Chatbot is typing...</Text>
                  </View>
                </View>
              )}
            </ScrollView>

            <View style={styles.chatFooter}>
              <TouchableOpacity style={styles.clearButton} onPress={clearChat}>
                <Text style={styles.clearText}>Clear</Text>
              </TouchableOpacity>

              <View style={styles.inputRow}>
                <TextInput
                  placeholder="Type your question..."
                  placeholderTextColor="#94a3b8"
                  value={question}
                  onChangeText={setQuestion}
                  multiline
                  style={styles.chatInput}
                />

                <TouchableOpacity
                  style={styles.sendButton}
                  onPress={() => sendMessage()}
                >
                  <Text style={styles.sendIcon}>➤</Text>
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAvoidingView>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, position: "relative" },

  backgroundGlowOne: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#2563eb",
    top: -70,
    right: -80,
  },

  backgroundGlowTwo: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "#60a5fa",
    bottom: 60,
    left: -70,
  },

  container: { flex: 1 },

  content: {
    padding: 22,
    paddingBottom: 100,
  },

  headerRow: {
    marginTop: 55,
    marginBottom: 22,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  brand: {
    color: "#2563eb",
    fontSize: 13,
    fontWeight: "900",
    letterSpacing: 1.5,
    marginBottom: 6,
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
  },

  subtitle: {
    marginTop: 6,
    fontSize: 15,
  },

  themeButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
  },

  themeText: { fontSize: 20 },

  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 18,
  },

  toolsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  toolCard: {
    width: "100%",
    borderWidth: 1,
    borderRadius: 24,
    padding: 18,
    marginBottom: 14,
    minHeight: 160,
    overflow: "hidden",
  },

  cardShadow: {
    shadowColor: "#2563eb",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 5,
  },

  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: "#dbeafe",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },

  icon: { fontSize: 26 },

  toolTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },

  toolSubtitle: {
    marginTop: 8,
    fontSize: 12,
    lineHeight: 18,
  },

  logoutButton: {
    backgroundColor: "#136bdfff",
    padding: 17,
    borderRadius: 18,
    marginTop: 22,
    marginBottom: 40,
  },

  logoutText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
  },

  sideRobotButton: {
    position: "absolute",
    right: 12,
    top: 270,
    width: 82,
    minHeight: 105,
    borderRadius: 24,
    backgroundColor: "#020617",
    borderWidth: 1,
    borderColor: "#2563eb",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    shadowColor: "#2563eb",
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
    overflow: "hidden",
    zIndex: 999,
  },

  sideRobotText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "bold",
    marginTop: 4,
    textAlign: "center",
  },

  robotMiniScene: {
    width: 62,
    height: 62,
    justifyContent: "center",
    alignItems: "center",
  },

  robotMiniGlow: {
    position: "absolute",
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#1d4ed8",
  },

  robotMiniBody: {
    width: 42,
    height: 48,
    borderRadius: 20,
    backgroundColor: "#f8fafc",
    alignItems: "center",
    paddingTop: 10,
  },

  robotMiniFace: {
    width: 32,
    height: 19,
    borderRadius: 9,
    backgroundColor: "#0f172a",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },

  robotMiniEye: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#93c5fd",
  },

  robotMiniMouth: {
    color: "#fff",
    position: "absolute",
    bottom: -3,
    fontSize: 10,
  },

  robotMiniHand: {
    position: "absolute",
    left: -20,
    top: 22,
  },

  robotMiniHandText: { fontSize: 21 },

  chatOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 9999,
    elevation: 9999,
  },

  sideChatPanel: {
    position: "absolute",
    right: 8,
    top: 110,
    bottom: 20,
    width: "84%",
    backgroundColor: "#020617",
    borderWidth: 1,
    borderColor: "#2563eb",
    borderRadius: 28,
    padding: 14,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 10000,
    zIndex: 10000,
  },

  chatHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  chatRobotWrap: {
    width: 66,
    height: 66,
    marginRight: 8,
  },

  chatTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  chatSubtitle: {
    color: "#94a3b8",
    fontSize: 12,
    marginTop: 3,
  },

  closeText: {
    color: "#fff",
    fontSize: 34,
    fontWeight: "bold",
    paddingHorizontal: 5,
  },

  quickRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 7,
    marginBottom: 10,
  },

  quickButton: {
    backgroundColor: "#1e293b",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 13,
  },

  quickText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "700",
  },

  chatMessages: {
    flex: 1,
    marginBottom: 8,
  },

  messageRow: {
    flexDirection: "row",
    marginBottom: 9,
  },

  bubble: {
    padding: 11,
    borderRadius: 15,
    maxWidth: "86%",
  },

  botBubble: {
    backgroundColor: "#1e293b",
    borderBottomLeftRadius: 5,
  },

  userBubble: {
    backgroundColor: "#2563eb",
    borderBottomRightRadius: 5,
  },

  bubbleText: {
    color: "#fff",
    fontSize: 13,
    lineHeight: 19,
  },

  typingText: {
    color: "#94a3b8",
    fontStyle: "italic",
    fontSize: 13,
  },

  chatFooter: {
    borderTopWidth: 1,
    borderTopColor: "#1e293b",
    paddingTop: 8,
  },

  clearButton: {
    alignSelf: "flex-end",
    backgroundColor: "#334155",
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 12,
    marginBottom: 7,
  },

  clearText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "bold",
  },

  inputRow: {
    flexDirection: "row",
    alignItems: "flex-end",
  },

  chatInput: {
    flex: 1,
    backgroundColor: "#1e293b",
    color: "#fff",
    minHeight: 46,
    maxHeight: 95,
    borderRadius: 17,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginRight: 8,
    fontSize: 13,
  },

  sendButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
  },

  sendIcon: {
    color: "#fff",
    fontSize: 19,
    fontWeight: "bold",
  },
});