// @ts-nocheck
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function WelcomeScreen({
  setScreen,
  theme,
  darkMode,
  setDarkMode,
}) {
  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <TouchableOpacity
        style={styles.modeButton}
        onPress={() => setDarkMode(!darkMode)}
      >
        <Text style={styles.modeText}>
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </Text>
      </TouchableOpacity>

      <View style={styles.hero}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoIcon}>📘</Text>
        </View>

        <Text style={[styles.title, { color: theme.text }]}>
          READSMART
        </Text>

        <Text style={[styles.subtitle, { color: theme.subtext }]}>
          A reading comprehension and writing improvement platform for Senior
          High School students.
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
          <Text style={styles.cardTitle}>Learning Tools</Text>

          <Text style={styles.feature}>📚 Built-in Reading Library</Text>
          <Text style={styles.feature}>🧠 Comprehension Quizzes</Text>
          <Text style={styles.feature}>✍️ Writing Practice</Text>
          <Text style={styles.feature}>📈 Progress Tracking</Text>
          <Text style={styles.feature}>👤 Student Profile Records</Text>
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => setScreen("login")}
        >
          <Text style={styles.primaryText}>Get Started</Text>
        </TouchableOpacity>

        <Text style={[styles.footer, { color: theme.subtext }]}>
          Learn. Read. Write. Improve.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },

  modeButton: {
    alignSelf: "flex-end",
    marginTop: 55,
    backgroundColor: "#2563eb",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
  },

  modeText: {
    color: "#fff",
    fontWeight: "bold",
  },

  hero: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  logoCircle: {
    width: 115,
    height: 115,
    borderRadius: 60,
    backgroundColor: "#dbeafe",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 22,
  },

  logoIcon: {
    fontSize: 58,
  },

  title: {
    fontSize: 44,
    fontWeight: "bold",
    letterSpacing: 1,
  },

  subtitle: {
    textAlign: "center",
    fontSize: 16,
    lineHeight: 25,
    marginTop: 12,
    marginBottom: 30,
  },

  card: {
    width: "100%",
    borderWidth: 1,
    borderRadius: 26,
    padding: 22,
    marginBottom: 28,
  },

  cardTitle: {
    color: "#60a5fa",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 14,
  },

  feature: {
    color: "#60a5fa",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 12,
  },

  primaryButton: {
    width: "100%",
    backgroundColor: "#2563eb",
    padding: 18,
    borderRadius: 18,
  },

  primaryText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },

  footer: {
    marginTop: 18,
    fontWeight: "bold",
  },
});