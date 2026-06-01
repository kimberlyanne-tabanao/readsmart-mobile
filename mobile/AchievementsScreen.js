// @ts-nocheck
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  View,
} from "react-native";

export default function AchievementsScreen({
  setScreen,
  xp,
  scores,
}) {
  const quizAverage =
    scores.quizzesTaken === 0
      ? 0
      : Math.round(scores.totalQuizScore / scores.quizzesTaken);

  const achievements = [
    {
      title: "First Reader",
      icon: "📖",
      unlocked: scores.readingActivities >= 1,
      description: "Complete your first reading practice activity.",
    },
    {
      title: "Summary Builder",
      icon: "📝",
      unlocked: scores.summariesGenerated >= 1,
      description: "Generate your first article summary.",
    },
    {
      title: "Quiz Taker",
      icon: "🧠",
      unlocked: scores.quizzesTaken >= 1,
      description: "Complete your first comprehension quiz.",
    },
    {
      title: "High Quiz Performer",
      icon: "🏅",
      unlocked: quizAverage >= 80,
      description: "Reach an average quiz score of 80% or higher.",
    },
    {
      title: "Writing Improver",
      icon: "✍️",
      unlocked: scores.writingActivities >= 1,
      description: "Submit your first writing practice activity.",
    },
    {
      title: "Strong Writer",
      icon: "⭐",
      unlocked: scores.latestWritingScore >= 80,
      description: "Earn a writing score of 80 or higher.",
    },
    {
      title: "Active Learner",
      icon: "🔥",
      unlocked: xp >= 100,
      description: "Earn at least 100 XP from learning activities.",
    },
    {
      title: "READSMART Champion",
      icon: "🏆",
      unlocked: xp >= 300,
      description: "Earn at least 300 XP.",
    },
  ];

  const unlockedCount = achievements.filter((item) => item.unlocked).length;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Achievements</Text>

      <Text style={styles.subtitle}>
        Unlock badges by completing reading, writing, summary, and quiz activities.
      </Text>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryNumber}>
          {unlockedCount}/{achievements.length}
        </Text>
        <Text style={styles.summaryText}>Badges Unlocked</Text>
      </View>

      {achievements.map((item, index) => (
        <View
          key={index}
          style={[
            styles.card,
            item.unlocked ? styles.unlockedCard : styles.lockedCard,
          ]}
        >
          <Text style={styles.icon}>{item.icon}</Text>

          <View style={styles.cardContent}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>

            <Text
              style={[
                styles.status,
                { color: item.unlocked ? "#16a34a" : "#ef4444" },
              ]}
            >
              {item.unlocked ? "Unlocked" : "Locked"}
            </Text>
          </View>
        </View>
      ))}

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => setScreen("student")}
      >
        <Text style={styles.backText}>Back to Dashboard</Text>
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
    marginTop: 8,
    marginBottom: 20,
    fontSize: 16,
    lineHeight: 23,
  },

  summaryCard: {
    backgroundColor: "#2563eb",
    padding: 24,
    borderRadius: 24,
    marginBottom: 20,
    alignItems: "center",
  },

  summaryNumber: {
    color: "#fff",
    fontSize: 42,
    fontWeight: "bold",
  },

  summaryText: {
    color: "#dbeafe",
    fontWeight: "bold",
    marginTop: 5,
  },

  card: {
    flexDirection: "row",
    padding: 20,
    borderRadius: 22,
    marginBottom: 15,
    alignItems: "center",
  },

  unlockedCard: {
    backgroundColor: "#dcfce7",
  },

  lockedCard: {
    backgroundColor: "#ffffff",
  },

  icon: {
    fontSize: 42,
    marginRight: 18,
  },

  cardContent: {
    flex: 1,
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
  },

  description: {
    color: "#475569",
    marginTop: 5,
    lineHeight: 20,
  },

  status: {
    marginTop: 10,
    fontWeight: "bold",
  },

  backButton: {
    backgroundColor: "#2563eb",
    padding: 16,
    borderRadius: 14,
    marginTop: 15,
    marginBottom: 60,
  },

  backText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});