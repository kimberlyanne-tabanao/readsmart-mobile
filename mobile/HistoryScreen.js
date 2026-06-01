// @ts-nocheck
import { useEffect, useRef, useState } from "react";
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  View,
  TextInput,
  Animated,
} from "react-native";

export default function HistoryScreen({
  setScreen,
  readingHistory = [],
  theme,
  setSelectedHistory,
}) {
  const [search, setSearch] = useState("");

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(35)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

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
  }, []);

  const filteredHistory = readingHistory.filter((item) => {
    const keyword = search.toLowerCase();

    return (
      item?.title?.toLowerCase?.().includes(keyword) ||
      item?.type?.toLowerCase?.().includes(keyword) ||
      item?.summary?.toLowerCase?.().includes(keyword) ||
      item?.link?.toLowerCase?.().includes(keyword)
    );
  });

  const openHistory = (item) => {
    if (setSelectedHistory) {
      setSelectedHistory(item);
    } else {
      global.selectedHistory = item;
    }

    setScreen("historyDetail");
  };

  return (
    <View style={[styles.wrapper, { backgroundColor: theme.background }]}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          <Text style={styles.brand}>READSMART HISTORY</Text>

          <Text style={[styles.header, { color: theme.text }]}>
            Reading History
          </Text>

          <Text style={[styles.subtitle, { color: theme.subtext }]}>
            Tap any activity to read the article or summary again.
          </Text>

          <View style={styles.statsRow}>
            <Animated.View style={[styles.statCard, { transform: [{ scale: pulseAnim }] }]}>
              <Text style={styles.statNumber}>{readingHistory.length}</Text>
              <Text style={styles.statLabel}>Activities</Text>
            </Animated.View>

            <Animated.View style={[styles.statCard, { transform: [{ scale: pulseAnim }] }]}>
              <Text style={styles.statNumber}>
                {
                  readingHistory.filter((item) =>
                    item?.type?.toLowerCase?.().includes("summary")
                  ).length
                }
              </Text>
              <Text style={styles.statLabel}>Summaries</Text>
            </Animated.View>

            <Animated.View style={[styles.statCard, { transform: [{ scale: pulseAnim }] }]}>
              <Text style={styles.statNumber}>
                {readingHistory.filter((item) => item?.link).length}
              </Text>
              <Text style={styles.statLabel}>Links</Text>
            </Animated.View>
          </View>

          <View
            style={[
              styles.searchBox,
              {
                backgroundColor: theme.card,
                borderColor: theme.border,
              },
            ]}
          >
            <Text style={styles.searchIcon}>🔎</Text>

            <TextInput
              placeholder="Search history..."
              placeholderTextColor="#94a3b8"
              value={search}
              onChangeText={setSearch}
              style={[styles.searchInput, { color: theme.text }]}
            />
          </View>

          {readingHistory.length === 0 ? (
            <View
              style={[
                styles.emptyCard,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border,
                },
              ]}
            >
              <Text style={styles.emptyIcon}>📚</Text>

              <Text style={[styles.emptyTitle, { color: theme.text }]}>
                No Reading History Yet
              </Text>

              <Text style={[styles.emptyText, { color: theme.subtext }]}>
                Use AI Summary or Reading Practice first. Your completed
                activities will appear here.
              </Text>

              <TouchableOpacity
                style={styles.primaryButton}
                onPress={() => setScreen("summary")}
              >
                <Text style={styles.buttonText}>Start Reading Activity</Text>
              </TouchableOpacity>
            </View>
          ) : filteredHistory.length === 0 ? (
            <View
              style={[
                styles.emptyCard,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border,
                },
              ]}
            >
              <Text style={styles.emptyIcon}>🔍</Text>

              <Text style={[styles.emptyTitle, { color: theme.text }]}>
                No Results Found
              </Text>

              <Text style={[styles.emptyText, { color: theme.subtext }]}>
                Try another keyword.
              </Text>
            </View>
          ) : (
            filteredHistory.map((item, index) => (
              <Animated.View
                key={index}
                style={{
                  opacity: fadeAnim,
                  transform: [{ translateY: slideAnim }],
                }}
              >
                <TouchableOpacity
                  activeOpacity={0.88}
                  onPress={() => openHistory(item)}
                  style={[
                    styles.card,
                    {
                      backgroundColor: theme.card,
                      borderColor: theme.border,
                    },
                  ]}
                >
                  <View style={styles.cardHeader}>
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>
                        {item?.type?.charAt?.(0)?.toUpperCase?.() || "R"}
                      </Text>
                    </View>

                    <View style={{ flex: 1 }}>
                      <Text style={[styles.title, { color: theme.text }]}>
                        {item.title || "Untitled Reading Activity"}
                      </Text>

                      <Text style={[styles.type, { color: theme.subtext }]}>
                        {item.type || "Reading Activity"}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.metaRow}>
                    <Text style={styles.metaText}>📅 {item.date || "No date"}</Text>
                    <Text style={styles.metaText}>📖 Read Again</Text>
                  </View>

                  {item.link ? (
                    <Text style={styles.link} numberOfLines={2}>
                      {item.link}
                    </Text>
                  ) : null}

                  <Text
                    style={[styles.summary, { color: theme.subtext }]}
                    numberOfLines={4}
                  >
                    {item.summary || "No summary available."}
                  </Text>

                  <View style={styles.readAgainButton}>
                    <Text style={styles.readAgainText}>Open Full Reading</Text>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            ))
          )}

          <TouchableOpacity
            style={styles.backButton}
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
  wrapper: { flex: 1 },

  container: { flex: 1 },

  content: {
    padding: 20,
    paddingBottom: 70,
  },

  brand: {
    color: "#2563eb",
    fontWeight: "900",
    letterSpacing: 1.4,
    marginTop: 52,
    marginBottom: 6,
  },

  header: {
    fontSize: 34,
    fontWeight: "bold",
  },

  subtitle: {
    fontSize: 15,
    marginTop: 8,
    marginBottom: 20,
    lineHeight: 23,
  },

  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },

  statCard: {
    flex: 1,
    backgroundColor: "#1e293b",
    padding: 14,
    borderRadius: 18,
  },

  statNumber: {
    color: "#60a5fa",
    fontSize: 22,
    fontWeight: "bold",
  },

  statLabel: {
    color: "#cbd5e1",
    fontSize: 11,
    marginTop: 4,
    fontWeight: "bold",
  },

  searchBox: {
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  searchIcon: {
    fontSize: 18,
    marginRight: 8,
  },

  searchInput: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 8,
  },

  emptyCard: {
    borderWidth: 1,
    padding: 25,
    borderRadius: 26,
    marginBottom: 20,
    alignItems: "center",
  },

  emptyIcon: {
    fontSize: 46,
    marginBottom: 14,
  },

  emptyTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },

  emptyText: {
    fontSize: 15,
    lineHeight: 24,
    textAlign: "center",
    marginBottom: 18,
  },

  primaryButton: {
    backgroundColor: "#2563eb",
    padding: 15,
    borderRadius: 16,
    width: "100%",
  },

  card: {
    borderWidth: 1,
    padding: 18,
    borderRadius: 24,
    marginBottom: 16,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  badge: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  badgeText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },

  title: {
    fontSize: 19,
    fontWeight: "bold",
    marginBottom: 4,
  },

  type: {
    fontSize: 13,
  },

  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 10,
  },

  metaText: {
    color: "#94a3b8",
    fontSize: 12,
    fontWeight: "bold",
  },

  link: {
    color: "#60a5fa",
    marginBottom: 12,
    lineHeight: 21,
    fontWeight: "600",
  },

  summary: {
    fontSize: 15,
    lineHeight: 24,
  },

  readAgainButton: {
    backgroundColor: "#2563eb",
    padding: 13,
    borderRadius: 14,
    marginTop: 14,
  },

  readAgainText: {
    color: "#ffffff",
    textAlign: "center",
    fontWeight: "bold",
  },

  backButton: {
    backgroundColor: "#ef4444",
    padding: 16,
    borderRadius: 16,
    marginTop: 20,
    marginBottom: 60,
  },

  backText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },

  buttonText: {
    color: "#ffffff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 15,
  },
});