// @ts-nocheck
import { useState } from "react";
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  View,
} from "react-native";

export default function FlashcardScreen({ setScreen }) {
  const flashcards = [
    {
      term: "Main Idea",
      definition: "The most important point or central message of a text.",
    },
    {
      term: "Supporting Details",
      definition: "Facts, examples, or explanations that support the main idea.",
    },
    {
      term: "Summary",
      definition: "A short version of a text that includes only the important points.",
    },
    {
      term: "Inference",
      definition: "A conclusion made using clues from the text and prior knowledge.",
    },
    {
      term: "Vocabulary",
      definition: "Words and their meanings used in reading and writing.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showDefinition, setShowDefinition] = useState(false);

  const currentCard = flashcards[currentIndex];

  const nextCard = () => {
    setShowDefinition(false);

    if (currentIndex + 1 < flashcards.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const previousCard = () => {
    setShowDefinition(false);

    if (currentIndex === 0) {
      setCurrentIndex(flashcards.length - 1);
    } else {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Flashcards</Text>

      <Text style={styles.subtitle}>
        Review important reading and writing concepts.
      </Text>

      <Text style={styles.counter}>
        Card {currentIndex + 1} of {flashcards.length}
      </Text>

      <TouchableOpacity
        style={styles.flashcard}
        onPress={() => setShowDefinition(!showDefinition)}
      >
        <Text style={styles.cardLabel}>
          {showDefinition ? "Definition" : "Term"}
        </Text>

        <Text style={styles.cardText}>
          {showDefinition ? currentCard.definition : currentCard.term}
        </Text>

        <Text style={styles.tapText}>
          Tap card to {showDefinition ? "show term" : "show definition"}
        </Text>
      </TouchableOpacity>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.secondaryButton} onPress={previousCard}>
          <Text style={styles.buttonText}>Previous</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.primaryButton} onPress={nextCard}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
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

  counter: {
    color: "#334155",
    fontWeight: "bold",
    marginBottom: 15,
  },

  flashcard: {
    backgroundColor: "#2563eb",
    minHeight: 300,
    borderRadius: 28,
    padding: 28,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 25,
  },

  cardLabel: {
    color: "#dbeafe",
    fontSize: 16,
    marginBottom: 12,
  },

  cardText: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    lineHeight: 40,
  },

  tapText: {
    color: "#dbeafe",
    marginTop: 25,
    textAlign: "center",
  },

  buttonRow: {
    flexDirection: "row",
    gap: 12,
  },

  secondaryButton: {
    flex: 1,
    backgroundColor: "#64748b",
    padding: 16,
    borderRadius: 14,
  },

  primaryButton: {
    flex: 1,
    backgroundColor: "#16a34a",
    padding: 16,
    borderRadius: 14,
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