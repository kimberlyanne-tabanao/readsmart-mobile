// @ts-nocheck
import React, { useEffect, useMemo, useRef } from "react";
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  View,
  Animated,
} from "react-native";

export default function ProfileScreen({
  setScreen,
  profile,
  scores,
  xp,
  level,
  streak,
  favoriteArticles,
  dailyGoal,
  theme,
}) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const cardAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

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
      Animated.timing(cardAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -8,
          duration: 1800,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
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
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 9000,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.08, 0.28],
  });

  const rotateSpin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const readingPercent = Math.min((scores?.readingActivities || 0) * 20, 100);
  const summaryPercent = Math.min((scores?.summariesGenerated || 0) * 20, 100);

  const quizAverage =
    scores?.quizzesTaken > 0
      ? Math.round(scores.totalQuizScore / scores.quizzesTaken)
      : 0;

  const writingPercent = scores?.latestWritingScore || 0;
  const favoritesPercent = Math.min((favoriteArticles?.length || 0) * 25, 100);

  const overall =
    Math.round(
      (readingPercent +
        summaryPercent +
        quizAverage +
        writingPercent +
        favoritesPercent) /
        5
    ) || 0;

  const nextLevelXP = level * 100;
  const xpPercent = Math.min((xp / nextLevelXP) * 100, 100);

  const achievements = useMemo(() => {
    const list = [];

    if ((scores?.readingActivities || 0) >= 1) list.push("First Reading Completed");
    if ((scores?.readingActivities || 0) >= 5) list.push("Reading Achiever");
    if ((scores?.summariesGenerated || 0) >= 1) list.push("First Summary Generated");
    if ((scores?.summariesGenerated || 0) >= 5) list.push("Summary Master");
    if ((scores?.quizzesTaken || 0) >= 1) list.push("First Quiz Taken");
    if (quizAverage >= 80) list.push("High Quiz Performer");
    if ((scores?.latestWritingScore || 0) >= 80) list.push("Strong Writer");
    if ((favoriteArticles?.length || 0) >= 1) list.push("Saved First Favorite");
    if (xp >= 100) list.push("100 XP Milestone");
    if (level >= 2) list.push("Level Up Achievement");
    if (streak >= 3) list.push("3-Day Learning Streak");

    return list.length > 0 ? list : ["No achievements yet"];
  }, [scores, favoriteArticles, xp, level, streak, quizAverage]);

  const ProgressItem = ({ label, value, index }) => (
    <Animated.View
      style={[
        styles.progressItem,
        {
          opacity: cardAnim,
          transform: [
            {
              translateX: cardAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [index % 2 === 0 ? -30 : 30, 0],
              }),
            },
          ],
        },
      ]}
    >
      <View style={styles.progressTop}>
        <Text style={[styles.progressLabel, { color: theme.text }]}>
          {label}
        </Text>
        <Text style={styles.percent}>{value}%</Text>
      </View>

      <View style={styles.bar}>
        <View style={[styles.fill, { width: `${value}%` }]} />
      </View>
    </Animated.View>
  );

  return (
    <View style={[styles.wrapper, { backgroundColor: theme.background }]}>
      <Animated.View
        pointerEvents="none"
        style={[
          styles.bgGlowOne,
          {
            opacity: glowOpacity,
            transform: [{ scale: pulseAnim }],
          },
        ]}
      />

      <Animated.View
        pointerEvents="none"
        style={[
          styles.bgGlowTwo,
          {
            opacity: glowOpacity,
            transform: [{ translateY: floatAnim }],
          },
        ]}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 50 }}
      >
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          <Text style={[styles.header, { color: theme.text }]}>
            Student Profile
          </Text>
        </Animated.View>

        <Animated.View
          style={[
            styles.profileCard,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
              opacity: fadeAnim,
              transform: [{ translateY: floatAnim }],
            },
          ]}
        >
          <Animated.View
            style={[
              styles.avatarRing,
              {
                transform: [{ rotate: rotateSpin }],
              },
            ]}
          />

          <Animated.View
            style={[
              styles.avatar,
              {
                transform: [{ scale: pulseAnim }],
              },
            ]}
          >
            <Text style={styles.avatarText}>
              {profile?.fullName
                ? profile.fullName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()
                : "ST"}
            </Text>
          </Animated.View>

          <Text style={[styles.name, { color: theme.text }]}>
            {profile?.fullName || "Student"}
          </Text>

          <Text style={[styles.info, { color: theme.subtext }]}>
            {profile?.strand || "Senior High"} • Age {profile?.age || "N/A"}
          </Text>

          <Text style={[styles.info, { color: theme.subtext }]}>
            {profile?.email || "No email"}
          </Text>

          <Animated.View
            style={[
              styles.levelBadge,
              {
                transform: [{ scale: pulseAnim }],
              },
            ]}
          >
            <Text style={styles.levelText}>Level {level} Reader</Text>
          </Animated.View>
        </Animated.View>

        <Animated.View
          style={[
            styles.card,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={[styles.cardTitle, { color: theme.text }]}>
            Overall Learning Performance
          </Text>

          <Animated.Text
            style={[
              styles.overall,
              {
                transform: [{ scale: pulseAnim }],
              },
            ]}
          >
            {overall}%
          </Animated.Text>

          <View style={styles.bar}>
            <View style={[styles.fill, { width: `${overall}%` }]} />
          </View>
        </Animated.View>

        <Animated.View
          style={[
            styles.card,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={[styles.cardTitle, { color: theme.text }]}>
            Skill Percentages
          </Text>

          <ProgressItem label="Reading Completion" value={readingPercent} index={0} />
          <ProgressItem label="Summary Practice" value={summaryPercent} index={1} />
          <ProgressItem label="Quiz Performance" value={quizAverage} index={2} />
          <ProgressItem label="Writing Performance" value={writingPercent} index={3} />
          <ProgressItem label="Saved Favorites" value={favoritesPercent} index={4} />
        </Animated.View>

        <View style={styles.statsGrid}>
          {[
            ["Readings", scores?.readingActivities || 0],
            ["Quizzes", scores?.quizzesTaken || 0],
            ["Writing", scores?.latestWritingScore || 0],
            ["Favorites", favoriteArticles?.length || 0],
          ].map((item, index) => (
            <Animated.View
              key={index}
              style={[
                styles.statCard,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border,
                  opacity: cardAnim,
                  transform: [
                    {
                      translateY: cardAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [30 + index * 5, 0],
                      }),
                    },
                    {
                      scale: pulseAnim,
                    },
                  ],
                },
              ]}
            >
              <Text style={styles.statNumber}>{item[1]}</Text>
              <Text style={[styles.statLabel, { color: theme.subtext }]}>
                {item[0]}
              </Text>
            </Animated.View>
          ))}
        </View>

        <Animated.View
          style={[
            styles.card,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={[styles.cardTitle, { color: theme.text }]}>
            XP Progress
          </Text>

          <Text style={[styles.info, { color: theme.subtext }]}>
            {xp} XP / {nextLevelXP} XP • 🔥 {streak} day streak
          </Text>

          <View style={styles.bar}>
            <View style={[styles.fill, { width: `${xpPercent}%` }]} />
          </View>

          <Text style={[styles.info, { color: theme.subtext }]}>
            Daily Goal: {dailyGoal?.completed || 0}/{dailyGoal?.goal || 2}
          </Text>
        </Animated.View>

        <Animated.View
          style={[
            styles.card,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
              opacity: fadeAnim,
              transform: [{ translateY: floatAnim }],
            },
          ]}
        >
          <Text style={[styles.cardTitle, { color: theme.text }]}>
            Achievements
          </Text>

          {achievements.map((achievement, index) => (
            <Animated.View
              key={index}
              style={[
                styles.achievementRow,
                {
                  opacity: cardAnim,
                  transform: [
                    {
                      translateX: cardAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [index % 2 === 0 ? -25 : 25, 0],
                      }),
                    },
                    { scale: pulseAnim },
                  ],
                },
              ]}
            >
              <Text style={styles.achievementDot}>🏅</Text>
              <Text style={[styles.info, { color: theme.subtext, flex: 1 }]}>
                {achievement}
              </Text>
            </Animated.View>
          ))}
        </Animated.View>

        <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setScreen("student")}
          >
            <Text style={styles.buttonText}>Back to Dashboard</Text>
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

  bgGlowOne: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#2563eb",
    top: -80,
    right: -90,
  },

  bgGlowTwo: {
    position: "absolute",
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: "#60a5fa",
    bottom: 30,
    left: -70,
  },

  container: { flex: 1, padding: 20 },

  header: {
    fontSize: 34,
    fontWeight: "bold",
    marginTop: 55,
    marginBottom: 20,
  },

  profileCard: {
    borderWidth: 1,
    borderRadius: 30,
    padding: 24,
    alignItems: "center",
    marginBottom: 18,
    overflow: "hidden",
  },

  avatarRing: {
    position: "absolute",
    top: 18,
    width: 112,
    height: 112,
    borderRadius: 56,
    borderWidth: 2,
    borderColor: "#2563eb",
    borderStyle: "dashed",
  },

  avatar: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: "#dbeafe",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },

  avatarText: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#1e40af",
  },

  name: {
    fontSize: 25,
    fontWeight: "bold",
    textAlign: "center",
  },

  info: {
    fontSize: 15,
    marginTop: 6,
    textAlign: "center",
  },

  levelBadge: {
    backgroundColor: "#2563eb",
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 18,
    marginTop: 16,
  },

  levelText: {
    color: "#fff",
    fontWeight: "bold",
  },

  card: {
    borderWidth: 1,
    borderRadius: 24,
    padding: 20,
    marginBottom: 18,
  },

  cardTitle: {
    fontSize: 21,
    fontWeight: "bold",
    marginBottom: 15,
  },

  overall: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#2563eb",
    textAlign: "center",
    marginBottom: 12,
  },

  progressItem: {
    marginBottom: 18,
  },

  progressTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  progressLabel: {
    fontWeight: "bold",
    fontSize: 15,
  },

  percent: {
    color: "#2563eb",
    fontWeight: "bold",
  },

  bar: {
    height: 13,
    backgroundColor: "#e2e8f0",
    borderRadius: 20,
    overflow: "hidden",
    marginTop: 10,
  },

  fill: {
    height: 13,
    backgroundColor: "#2563eb",
    borderRadius: 20,
  },

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  statCard: {
    width: "48%",
    borderWidth: 1,
    borderRadius: 22,
    padding: 18,
    marginBottom: 14,
  },

  statNumber: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#2563eb",
  },

  statLabel: {
    marginTop: 4,
    fontWeight: "bold",
  },

  achievementRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  achievementDot: {
    fontSize: 20,
    marginRight: 10,
  },

  backButton: {
    backgroundColor: "#ef4444",
    padding: 17,
    borderRadius: 18,
    marginTop: 10,
    marginBottom: 40,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});