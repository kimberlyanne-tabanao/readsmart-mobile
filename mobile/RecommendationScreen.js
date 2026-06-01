// @ts-nocheck
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  View,
} from "react-native";

export default function RecommendationScreen({
  setScreen,
  profile,
  scores,
}) {
  const strand = profile?.strand || "STEM";

  const recommendations = {
    STEM: [
      "Read articles about climate change, electricity, biology, and technology.",
      "Practice explaining scientific processes using your own words.",
      "Focus on vocabulary terms used in science and research articles.",
    ],
    ABM: [
      "Read articles about business, finance, entrepreneurship, and economics.",
      "Practice summarizing market trends and business case studies.",
      "Focus on vocabulary related to accounting and management.",
    ],
    HUMSS: [
      "Read articles about society, culture, psychology, and communication.",
      "Practice writing reflections and opinion-based paragraphs.",
      "Focus on argumentation, evidence, and social issue analysis.",
    ],
    TVL: [
      "Read practical articles about skills, technology, livelihood, and services.",
      "Practice step-by-step explanation writing.",
      "Focus on technical vocabulary and procedure-based reading.",
    ],
  };

  const selectedRecommendations =
    recommendations[strand.toUpperCase()] || recommendations.STEM;

  const quizAverage =
    scores?.quizzesTaken === 0
      ? 0
      : Math.round(scores.totalQuizScore / scores.quizzesTaken);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Recommended Learning</Text>

      <Text style={styles.subtitle}>
        Personalized suggestions based on your strand and app progress.
      </Text>

      <View style={styles.profileCard}>
        <Text style={styles.cardTitle}>Student Learning Path</Text>
        <Text style={styles.info}>Name: {profile?.fullName || "Student"}</Text>
        <Text style={styles.info}>Strand: {strand}</Text>
        <Text style={styles.info}>Quiz Average: {quizAverage}%</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Recommended Activities</Text>

        {selectedRecommendations.map((item, index) => (
          <Text key={index} style={styles.recommendation}>
            • {item}
          </Text>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Next Best Actions</Text>

        <Text style={styles.action}>1. Complete one Reading Practice activity.</Text>
        <Text style={styles.action}>2. Save 3 difficult words in Vocabulary Builder.</Text>
        <Text style={styles.action}>3. Take a Comprehension Quiz after reading.</Text>
        <Text style={styles.action}>4. Write a short reflection in Writing Practice.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Improvement Focus</Text>

        {quizAverage < 70 ? (
          <Text style={styles.warning}>
            Your quiz average needs improvement. Review summaries before answering quizzes.
          </Text>
        ) : (
          <Text style={styles.success}>
            Your quiz performance is good. Continue practicing with harder articles.
          </Text>
        )}

        {scores?.latestWritingScore < 70 ? (
          <Text style={styles.warning}>
            Writing needs more practice. Add more examples and transition words.
          </Text>
        ) : (
          <Text style={styles.success}>
            Your writing progress is improving. Keep using complete sentences.
          </Text>
        )}
      </View>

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
    backgroundColor: "#f8fafc",
    padding: 20,
  },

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

  profileCard: {
    backgroundColor: "#2563eb",
    padding: 22,
    borderRadius: 22,
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#fff",
    padding: 22,
    borderRadius: 22,
    marginBottom: 20,
  },

  cardTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 14,
  },

  info: {
    color: "#dbeafe",
    fontSize: 16,
    marginBottom: 7,
  },

  recommendation: {
    fontSize: 16,
    color: "#334155",
    marginBottom: 12,
    lineHeight: 23,
  },

  action: {
    fontSize: 16,
    color: "#334155",
    marginBottom: 11,
    lineHeight: 23,
  },

  warning: {
    color: "#b91c1c",
    backgroundColor: "#fee2e2",
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    lineHeight: 22,
  },

  success: {
    color: "#166534",
    backgroundColor: "#dcfce7",
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    lineHeight: 22,
  },

  backButton: {
    backgroundColor: "#ef4444",
    padding: 16,
    borderRadius: 14,
    marginBottom: 60,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});