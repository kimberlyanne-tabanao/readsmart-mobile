// @ts-nocheck
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  View,
} from "react-native";

export default function ProgressScreen({
  setScreen,
  xp,
  level,
}) {
  const readingScore = Math.min(100, level * 18);
  const writingScore = Math.min(100, level * 15);
  const comprehensionScore = Math.min(100, level * 17);

  const strongestSkill =
    readingScore > writingScore
      ? readingScore > comprehensionScore
        ? "Reading Comprehension"
        : "Quiz Performance"
      : "Academic Writing";

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>
        Learning Analytics
      </Text>

      <Text style={styles.subtitle}>
        Monitor student learning performance and progress.
      </Text>

      <View style={styles.levelCard}>
        <Text style={styles.levelTitle}>
          Current Level
        </Text>

        <Text style={styles.levelValue}>
          Level {level}
        </Text>

        <Text style={styles.xp}>
          {xp} XP Earned
        </Text>

        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${Math.min(
                  (xp / (level * 100)) * 100,
                  100
                )}%`,
              },
            ]}
          />
        </View>
      </View>

      <View style={styles.grid}>
        <View style={styles.analyticsCard}>
          <Text style={styles.analyticsNumber}>
            {readingScore}%
          </Text>

          <Text style={styles.analyticsTitle}>
            Reading
          </Text>
        </View>

        <View style={styles.analyticsCard}>
          <Text style={styles.analyticsNumber}>
            {writingScore}%
          </Text>

          <Text style={styles.analyticsTitle}>
            Writing
          </Text>
        </View>

        <View style={styles.analyticsCard}>
          <Text style={styles.analyticsNumber}>
            {comprehensionScore}%
          </Text>

          <Text style={styles.analyticsTitle}>
            Quiz
          </Text>
        </View>

        <View style={styles.analyticsCard}>
          <Text style={styles.analyticsNumber}>
            {xp}
          </Text>

          <Text style={styles.analyticsTitle}>
            Total XP
          </Text>
        </View>
      </View>

      <View style={styles.insightCard}>
        <Text style={styles.insightTitle}>
          Performance Insights
        </Text>

        <Text style={styles.insight}>
          ✅ Strongest Skill: {strongestSkill}
        </Text>

        <Text style={styles.insight}>
          📚 Reading Development: Improving
        </Text>

        <Text style={styles.insight}>
          🧠 Quiz Understanding: Active
        </Text>

        <Text style={styles.insight}>
          ✍️ Writing Progress: Consistent
        </Text>

        <Text style={styles.insight}>
          🔥 Learning Engagement: High
        </Text>
      </View>

      <View style={styles.recommendationCard}>
        <Text style={styles.recommendationTitle}>
          Recommended Activities
        </Text>

        <Text style={styles.recommendation}>
          • Read more science and academic articles.
        </Text>

        <Text style={styles.recommendation}>
          • Continue completing comprehension quizzes.
        </Text>

        <Text style={styles.recommendation}>
          • Improve writing by using transition words.
        </Text>

        <Text style={styles.recommendation}>
          • Practice vocabulary building daily.
        </Text>
      </View>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => setScreen("student")}
      >
        <Text style={styles.buttonText}>
          Back to Dashboard
        </Text>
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

  levelCard: {
    backgroundColor: "#2563eb",
    padding: 24,
    borderRadius: 24,
    marginBottom: 20,
  },

  levelTitle: {
    color: "#dbeafe",
    fontSize: 18,
  },

  levelValue: {
    color: "#fff",
    fontSize: 42,
    fontWeight: "bold",
    marginTop: 8,
  },

  xp: {
    color: "#dbeafe",
    marginTop: 6,
    fontSize: 16,
  },

  progressBar: {
    height: 14,
    backgroundColor: "#1d4ed8",
    borderRadius: 20,
    marginTop: 18,
    overflow: "hidden",
  },

  progressFill: {
    height: 14,
    backgroundColor: "#ffffff",
    borderRadius: 20,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  analyticsCard: {
    width: "48%",
    backgroundColor: "#fff",
    padding: 22,
    borderRadius: 22,
    marginBottom: 16,
    alignItems: "center",
  },

  analyticsNumber: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#2563eb",
  },

  analyticsTitle: {
    color: "#64748b",
    marginTop: 8,
    fontWeight: "bold",
  },

  insightCard: {
    backgroundColor: "#fff",
    padding: 22,
    borderRadius: 22,
    marginTop: 10,
  },

  insightTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 15,
  },

  insight: {
    fontSize: 16,
    color: "#334155",
    marginBottom: 12,
    lineHeight: 22,
  },

  recommendationCard: {
    backgroundColor: "#dbeafe",
    padding: 22,
    borderRadius: 22,
    marginTop: 20,
  },

  recommendationTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1e40af",
    marginBottom: 15,
  },

  recommendation: {
    color: "#1e3a8a",
    marginBottom: 12,
    lineHeight: 22,
    fontSize: 16,
  },

  backButton: {
    backgroundColor: "#ef4444",
    padding: 16,
    borderRadius: 14,
    marginTop: 20,
    marginBottom: 60,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});