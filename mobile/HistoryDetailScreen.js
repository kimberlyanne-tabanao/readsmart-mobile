// @ts-nocheck
import { ScrollView, Text, TouchableOpacity, StyleSheet, View } from "react-native";
import * as Speech from "expo-speech";

export default function HistoryDetailScreen({
  setScreen,
  theme,
  selectedHistory,
}) {
  const item = selectedHistory || global.selectedHistory;

  const speak = () => {
    if (!item?.summary) return;

    Speech.stop();
    Speech.speak(item.summary, {
      language: "en",
      pitch: 1,
      rate: 0.9,
    });
  };

  const stop = () => {
    Speech.stop();
  };

  if (!item) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <Text style={[styles.emptyText, { color: theme.text }]}>
          No reading history selected.
        </Text>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setScreen("history")}
        >
          <Text style={styles.buttonText}>Back to History</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.brand}>READSMART REVIEW</Text>

      <Text style={[styles.title, { color: theme.text }]}>
        {item.title || "Reading Activity"}
      </Text>

      <Text style={[styles.meta, { color: theme.subtext }]}>
        {item.type || "Reading"} • {item.date || "No date"}
      </Text>

      {item.link ? (
        <Text style={styles.link}>{item.link}</Text>
      ) : null}

      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.card,
            borderColor: theme.border,
          },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: theme.text }]}>
          Full Summary / Article Notes
        </Text>

        <Text style={[styles.summary, { color: theme.subtext }]}>
          {item.summary || "No summary available."}
        </Text>
      </View>

      <View style={styles.ttsRow}>
        <TouchableOpacity style={styles.listenButton} onPress={speak}>
          <Text style={styles.buttonText}>🔊 Listen Again</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.stopButton} onPress={stop}>
          <Text style={styles.buttonText}>⏹ Stop</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => {
          Speech.stop();
          setScreen("history");
        }}
      >
        <Text style={styles.buttonText}>Back to History</Text>
      </TouchableOpacity>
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
    letterSpacing: 1.4,
    marginTop: 55,
    marginBottom: 8,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    lineHeight: 38,
  },

  meta: {
    fontSize: 14,
    marginTop: 8,
    marginBottom: 14,
  },

  link: {
    color: "#60a5fa",
    fontWeight: "600",
    lineHeight: 22,
    marginBottom: 18,
  },

  card: {
    borderWidth: 1,
    borderRadius: 24,
    padding: 18,
    marginBottom: 18,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: "bold",
    marginBottom: 12,
  },

  summary: {
    fontSize: 16,
    lineHeight: 28,
  },

  ttsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 14,
  },

  listenButton: {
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

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 22,
  },

  emptyText: {
    fontSize: 18,
    marginBottom: 18,
    textAlign: "center",
  },
});