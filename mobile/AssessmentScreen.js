// @ts-nocheck
import { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Animated,
} from "react-native";

export default function AssessmentScreen({
  setScreen,
  summary,
  generatedQuiz,
  updateQuiz,
  theme,
}) {
  const hasArticle = summary && summary.trim().length > 0;

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(35)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 850,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 850,
        useNativeDriver: true,
      }),
    ]).start();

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
        Animated.timing(floatAnim, {
          toValue: -8,
          duration: 1700,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 1700,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const getSentences = (text) =>
    text
      .split(/[.!?]/)
      .map((s) => s.trim())
      .filter((s) => s.length > 40);

  const getKeywords = (text) => {
    const ignoredWords = [
      "which",
      "their",
      "there",
      "because",
      "however",
      "through",
      "between",
      "students",
      "education",
      "learning",
      "important",
      "article",
      "summary",
      "information",
      "provided",
      "professional",
      "academic",
    ];

    return [
      ...new Set(
        text
          .toLowerCase()
          .replace(/[^\w\s]/g, "")
          .split(/\s+/)
          .filter((word) => word.length >= 7 && !ignoredWords.includes(word))
      ),
    ].slice(0, 10);
  };

  const generateQuestions = () => {
    if (!hasArticle) {
      return [
        {
          question: "No academic article has been analyzed yet.",
          options: ["Go to AI Summary"],
          answer: "Go to AI Summary",
        },
      ];
    }

    const sentences = getSentences(summary);
    const keywords = getKeywords(summary);

    const mainIdea =
      sentences[0] ||
      "The article presents an academic topic that requires comprehension and analysis.";

    const supportingDetail =
      sentences[1] ||
      sentences[0] ||
      "The article provides supporting information about the topic.";

    const keyword = keywords[0] || "comprehension";
    const keyword2 = keywords[1] || "analysis";

    return [
      {
        question: "What is the main idea of the article analyzed by READSMART?",
        options: [
          mainIdea,
          "The article is mainly about entertainment and leisure.",
          "The article does not contain academic information.",
          "The article only discusses personal opinions without explanation.",
        ],
        answer: mainIdea,
      },
      {
        question: "Which statement is directly supported by the article explanation?",
        options: [
          supportingDetail,
          "The article discourages learning and reading.",
          "The article says comprehension is unnecessary.",
          "The article focuses only on unrelated activities.",
        ],
        answer: supportingDetail,
      },
      {
        question: "Which term is most connected to the article’s academic discussion?",
        options: [keyword, "basketball", "vacation", "television"],
        answer: keyword,
      },
      {
        question: "Which concept should students review to better understand the article?",
        options: [keyword2, "shopping", "gaming", "cooking"],
        answer: keyword2,
      },
      {
        question: "What skill is mainly practiced in this comprehension assessment?",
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

  const questions =
    generatedQuiz && generatedQuiz.length > 0 ? generatedQuiz : generateQuestions();

  const current = questions[currentQuestion];
  const progress = Math.round(((currentQuestion + 1) / questions.length) * 100);

  const handleAnswer = (selected) => {
    if (!hasArticle) {
      setScreen("summary");
      return;
    }

    setSelectedAnswer(selected);

    setTimeout(() => {
      let updatedCorrect = correctAnswers;

      if (selected === questions[currentQuestion].answer) {
        updatedCorrect = correctAnswers + 1;
        setCorrectAnswers(updatedCorrect);
      }

      if (currentQuestion + 1 < questions.length) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        const finalScore = Math.round((updatedCorrect / questions.length) * 100);
        updateQuiz && updateQuiz(finalScore);
        setFinished(true);
      }
    }, 450);
  };

  if (finished) {
    const score = Math.round((correctAnswers / questions.length) * 100);

    return (
      <View style={[styles.wrapper, { backgroundColor: theme.background }]}>
        <Animated.View
          pointerEvents="none"
          style={[
            styles.glowOne,
            {
              opacity: 0.18,
              transform: [{ scale: pulseAnim }],
            },
          ]}
        />

        <ScrollView contentContainerStyle={styles.content}>
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            }}
          >
            <Text style={styles.brand}>READSMART RESULT</Text>

            <Text style={[styles.title, { color: theme.text }]}>
              Assessment Completed
            </Text>

            <View
              style={[
                styles.resultCard,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border,
                },
              ]}
            >
              <Animated.Text
                style={[styles.score, { transform: [{ scale: pulseAnim }] }]}
              >
                {score}%
              </Animated.Text>

              <Text style={styles.scoreLabel}>
                {correctAnswers} out of {questions.length} correct
              </Text>

              <Text style={[styles.feedback, { color: theme.subtext }]}>
                {score >= 90
                  ? "Outstanding performance. You demonstrated excellent comprehension and critical analysis."
                  : score >= 75
                  ? "Strong academic understanding. You understood most of the article and its key ideas."
                  : score >= 60
                  ? "Good attempt. Review the article again to strengthen comprehension."
                  : "More practice is needed. Review the summary and study notes before trying again."}
              </Text>

              <TouchableOpacity
                style={styles.dashboardButton}
                onPress={() => setScreen("student")}
              >
                <Text style={styles.buttonText}>Return to Dashboard</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.retryButton}
                onPress={() => {
                  setCurrentQuestion(0);
                  setCorrectAnswers(0);
                  setFinished(false);
                  setSelectedAnswer(null);
                }}
              >
                <Text style={styles.buttonText}>Retake Assessment</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={[styles.wrapper, { backgroundColor: theme.background }]}>
      <Animated.View
        pointerEvents="none"
        style={[
          styles.glowOne,
          {
            opacity: 0.18,
            transform: [{ scale: pulseAnim }],
          },
        ]}
      />

      <Animated.View
        pointerEvents="none"
        style={[
          styles.glowTwo,
          {
            opacity: 0.15,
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
          <Text style={styles.brand}>READSMART ASSESSMENT</Text>

          <Text style={[styles.title, { color: theme.text }]}>
            Academic Comprehension Assessment
          </Text>

          <Text style={[styles.subtitle, { color: theme.subtext }]}>
            Answer each question based on the article analyzed in AI Academic
            Summary.
          </Text>

          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{questions.length}</Text>
              <Text style={styles.statLabel}>Questions</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{progress}%</Text>
              <Text style={styles.statLabel}>Progress</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{correctAnswers}</Text>
              <Text style={styles.statLabel}>Correct</Text>
            </View>
          </View>

          {hasArticle && (
            <Animated.View
              style={[
                styles.referenceCard,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border,
                  transform: [{ translateY: floatAnim }],
                },
              ]}
            >
              <Text style={styles.referenceTitle}>Article Reference</Text>

              <Text
                numberOfLines={5}
                style={[styles.referenceText, { color: theme.subtext }]}
              >
                {summary}
              </Text>
            </Animated.View>
          )}

          <View
            style={[
              styles.questionCard,
              {
                backgroundColor: theme.card,
                borderColor: theme.border,
              },
            ]}
          >
            <Text style={[styles.counter, { color: theme.subtext }]}>
              Question {currentQuestion + 1} of {questions.length}
            </Text>

            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progress}%` }]} />
            </View>

            <Text style={[styles.question, { color: theme.text }]}>
              {current.question}
            </Text>

            {current.options.map((option, index) => {
              const isSelected = selectedAnswer === option;
              const isCorrect = option === current.answer;

              return (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.optionButton,
                    isSelected && isCorrect && styles.correctOption,
                    isSelected && !isCorrect && styles.wrongOption,
                  ]}
                  onPress={() => handleAnswer(option)}
                  disabled={selectedAnswer !== null}
                >
                  <Text style={styles.optionText}>
                    {String.fromCharCode(65 + index)}. {option}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setScreen("summary")}
          >
            <Text style={styles.buttonText}>Back to AI Summary</Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1 },

  container: { flex: 1 },

  content: {
    padding: 20,
    paddingBottom: 70,
  },

  glowOne: {
    position: "absolute",
    width: 230,
    height: 230,
    borderRadius: 115,
    backgroundColor: "#2563eb",
    top: -80,
    right: -90,
  },

  glowTwo: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#7c3aed",
    bottom: 80,
    left: -80,
  },

  brand: {
    marginTop: 55,
    color: "#2563eb",
    fontSize: 13,
    fontWeight: "900",
    letterSpacing: 1.5,
    marginBottom: 8,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 12,
  },

  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 20,
  },

  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 18,
  },

  statCard: {
    flex: 1,
    backgroundColor: "#1e293b",
    padding: 14,
    borderRadius: 18,
  },

  statNumber: {
    color: "#60a5fa",
    fontSize: 21,
    fontWeight: "bold",
  },

  statLabel: {
    color: "#cbd5e1",
    fontWeight: "bold",
    fontSize: 11,
    marginTop: 4,
  },

  referenceCard: {
    borderWidth: 1,
    padding: 18,
    borderRadius: 22,
    marginBottom: 20,
  },

  referenceTitle: {
    color: "#60a5fa",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },

  referenceText: {
    fontSize: 15,
    lineHeight: 25,
  },

  questionCard: {
    borderWidth: 1,
    padding: 22,
    borderRadius: 24,
  },

  counter: {
    marginBottom: 12,
    fontWeight: "bold",
  },

  progressBar: {
    height: 10,
    backgroundColor: "#1e293b",
    borderRadius: 999,
    marginBottom: 22,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#2563eb",
    borderRadius: 999,
  },

  question: {
    fontSize: 22,
    fontWeight: "bold",
    lineHeight: 32,
    marginBottom: 24,
  },

  optionButton: {
    backgroundColor: "#2563eb",
    padding: 16,
    borderRadius: 16,
    marginBottom: 15,
  },

  correctOption: {
    backgroundColor: "#16a34a",
  },

  wrongOption: {
    backgroundColor: "#dc2626",
  },

  optionText: {
    color: "#fff",
    fontWeight: "bold",
    lineHeight: 24,
    fontSize: 15,
  },

  resultCard: {
    borderWidth: 1,
    borderRadius: 24,
    padding: 24,
    marginTop: 20,
  },

  score: {
    fontSize: 58,
    fontWeight: "bold",
    color: "#60a5fa",
    textAlign: "center",
    marginBottom: 8,
  },

  scoreLabel: {
    color: "#cbd5e1",
    textAlign: "center",
    fontWeight: "bold",
    marginBottom: 18,
  },

  feedback: {
    fontSize: 17,
    lineHeight: 28,
    textAlign: "center",
    marginBottom: 25,
  },

  dashboardButton: {
    backgroundColor: "#16a34a",
    padding: 17,
    borderRadius: 16,
    marginBottom: 12,
  },

  retryButton: {
    backgroundColor: "#2563eb",
    padding: 17,
    borderRadius: 16,
  },

  backButton: {
    backgroundColor: "#ef4444",
    padding: 17,
    borderRadius: 16,
    marginTop: 28,
    marginBottom: 45,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});