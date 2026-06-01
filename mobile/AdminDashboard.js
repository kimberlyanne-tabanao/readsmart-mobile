// @ts-nocheck
import React, { useEffect, useRef, useState } from "react";
import {
  Text,
  ScrollView,
  View,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Animated,
  Alert,
} from "react-native";

export default function AdminDashboard({
  accounts = [],
  setAccounts,
  theme,
  logout,
}) {
  const [search, setSearch] = useState("");

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(35)).current;
  const floatingAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const cardAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 900, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 900, useNativeDriver: true }),
      Animated.timing(cardAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(floatingAnim, { toValue: -8, duration: 1800, useNativeDriver: true }),
        Animated.timing(floatingAnim, { toValue: 0, duration: 1800, useNativeDriver: true }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.03, duration: 1300, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1300, useNativeDriver: true }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, { toValue: 1, duration: 1500, useNativeDriver: true }),
        Animated.timing(glowAnim, { toValue: 0, duration: 1500, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.12, 0.3],
  });

  const safeAccounts = Array.isArray(accounts) ? accounts : [];
  const students = safeAccounts.filter((user) => user.role === "student");

  const filteredStudents = students.filter((student) => {
    const keyword = search.toLowerCase();
    return (
      student.fullName?.toLowerCase().includes(keyword) ||
      student.email?.toLowerCase().includes(keyword) ||
      student.strand?.toLowerCase().includes(keyword)
    );
  });

  const deleteStudent = (emailToDelete) => {
    if (!setAccounts) {
      Alert.alert("Error", "setAccounts is not connected from index.tsx.");
      return;
    }

    Alert.alert(
      "Delete Student",
      "Are you sure you want to delete this student account?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            setAccounts((prevAccounts) =>
              (Array.isArray(prevAccounts) ? prevAccounts : []).filter(
                (account) =>
                  account.email?.toLowerCase() !== emailToDelete?.toLowerCase()
              )
            );

            Alert.alert("Deleted", "Student account deleted successfully.");
          },
        },
      ]
    );
  };

  const totalReadings = students.reduce(
    (sum, student) => sum + (student?.scores?.reading || 0),
    0
  );

  const totalQuizzes = students.reduce(
    (sum, student) => sum + (student?.scores?.quizzes || 0),
    0
  );

  const totalSummaries = students.reduce(
    (sum, student) => sum + (student?.scores?.summaries || 0),
    0
  );

  const averageXP =
    students.length > 0
      ? Math.round(
          students.reduce((sum, student) => sum + (student.xp || 0), 0) /
            students.length
        )
      : 0;

  const getStudentStatus = (student) => {
    const xp = student.xp || 0;
    const reading = student?.scores?.reading || 0;
    const quiz = student?.scores?.quizzes || 0;

    if (xp >= 200 || quiz >= 90) {
      return { label: "Excellent", color: "#16a34a" };
    }

    if (xp >= 80 || reading >= 2 || quiz >= 50) {
      return { label: "Active", color: "#2563eb" };
    }

    return { label: "Needs Support", color: "#f59e0b" };
  };

  const getPerformance = (student) => {
    const reading = Math.min((student?.scores?.reading || 0) * 20, 100);
    const quiz = Math.min(student?.scores?.quizzes || 0, 100);
    const writing = Math.min(student?.scores?.writing || 0, 100);
    const summary = Math.min((student?.scores?.summaries || 0) * 25, 100);

    return Math.round((reading + quiz + writing + summary) / 4);
  };

  const StatCard = ({ label, value, accent, index }) => (
    <Animated.View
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
                outputRange: [25 + index * 8, 0],
              }),
            },
            { scale: pulseAnim },
          ],
        },
      ]}
    >
      <View style={[styles.statAccent, { backgroundColor: accent }]} />
      <Text style={[styles.statValue, { color: theme.text }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: theme.subtext }]}>{label}</Text>
    </Animated.View>
  );

  return (
    <View style={[styles.wrapper, { backgroundColor: theme.background }]}>
      <Animated.View
        pointerEvents="none"
        style={[
          styles.adminGlowOne,
          {
            opacity: glowOpacity,
            transform: [{ scale: pulseAnim }],
          },
        ]}
      />

      <Animated.View
        pointerEvents="none"
        style={[
          styles.adminGlowTwo,
          {
            opacity: glowOpacity,
            transform: [{ translateY: floatingAnim }],
          },
        ]}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 60 }}
      >
        <Animated.View
          style={[
            styles.headerRow,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View>
            <Animated.Text style={[styles.brand, { transform: [{ scale: pulseAnim }] }]}>
              READSMART ADMIN
            </Animated.Text>

            <Text style={[styles.header, { color: theme.text }]}>Dashboard</Text>

            <Text style={[styles.subtitle, { color: theme.subtext }]}>
              Student progress monitoring and academic performance overview.
            </Text>
          </View>

          <Animated.View
            style={[
              styles.adminAvatar,
              {
                transform: [{ translateY: floatingAnim }, { scale: pulseAnim }],
              },
            ]}
          >
            <Text style={styles.adminAvatarText}>A</Text>
          </Animated.View>
        </Animated.View>

        <View style={styles.statsGrid}>
          <StatCard label="Students" value={students.length} accent="#2563eb" index={0} />
          <StatCard label="Readings" value={totalReadings} accent="#16a34a" index={1} />
          <StatCard label="Quiz Score" value={totalQuizzes} accent="#7c3aed" index={2} />
          <StatCard label="Average XP" value={averageXP} accent="#f59e0b" index={3} />
        </View>

        <Animated.View
          style={[
            styles.searchPanel,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={[styles.panelTitle, { color: theme.text }]}>
            Student Directory
          </Text>

          <TextInput
            placeholder="Search by name, email, or strand..."
            placeholderTextColor="#94a3b8"
            value={search}
            onChangeText={setSearch}
            style={[
              styles.searchInput,
              {
                backgroundColor: theme.input,
                color: theme.text,
              },
            ]}
          />
        </Animated.View>

        <Animated.View
          style={[
            styles.insightPanel,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
              opacity: fadeAnim,
              transform: [{ translateY: floatingAnim }],
            },
          ]}
        >
          <Text style={[styles.panelTitle, { color: theme.text }]}>
            Class Insights
          </Text>

          <View style={styles.insightRow}>
            <Text style={[styles.insightText, { color: theme.subtext }]}>
              Total summaries generated
            </Text>
            <Text style={styles.insightValue}>{totalSummaries}</Text>
          </View>

          <View style={styles.insightRow}>
            <Text style={[styles.insightText, { color: theme.subtext }]}>
              Students needing support
            </Text>
            <Text style={styles.insightValue}>
              {
                students.filter(
                  (student) =>
                    getStudentStatus(student).label === "Needs Support"
                ).length
              }
            </Text>
          </View>
        </Animated.View>

        <Animated.Text
          style={[
            styles.sectionHeader,
            {
              color: theme.text,
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          Student Records
        </Animated.Text>

        {filteredStudents.length === 0 ? (
          <Animated.View
            style={[
              styles.emptyCard,
              {
                backgroundColor: theme.card,
                borderColor: theme.border,
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <Text style={[styles.emptyText, { color: theme.subtext }]}>
              No student records found.
            </Text>
          </Animated.View>
        ) : (
          filteredStudents.map((student, index) => {
            const status = getStudentStatus(student);
            const performance = getPerformance(student);

            return (
              <Animated.View
                key={`${student.email || "student"}-${index}`}
                style={[
                  styles.studentCard,
                  {
                    backgroundColor: theme.card,
                    borderColor: theme.border,
                    opacity: cardAnim,
                    transform: [
                      {
                        translateY: cardAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [35 + index * 5, 0],
                        }),
                      },
                    ],
                  },
                ]}
              >
                <View style={styles.studentHeader}>
                  <Animated.View
                    style={[
                      styles.studentAvatar,
                      {
                        transform: [{ scale: pulseAnim }],
                      },
                    ]}
                  >
                    <Text style={styles.studentAvatarText}>
                      {student.fullName?.charAt(0)?.toUpperCase() || "S"}
                    </Text>
                  </Animated.View>

                  <View style={styles.studentInfo}>
                    <Text style={[styles.studentName, { color: theme.text }]}>
                      {student.fullName || "Unnamed Student"}
                    </Text>

                    <Text style={[styles.studentEmail, { color: theme.subtext }]}>
                      {student.email || "No email"}
                    </Text>
                  </View>

                  <View
                    style={[
                      styles.statusBadge,
                      { backgroundColor: status.color },
                    ]}
                  >
                    <Text style={styles.statusText}>{status.label}</Text>
                  </View>
                </View>

                <View style={styles.detailRow}>
                  <Text style={[styles.detailText, { color: theme.subtext }]}>
                    Strand
                  </Text>
                  <Text style={[styles.detailValue, { color: theme.text }]}>
                    {student.strand || "N/A"}
                  </Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={[styles.detailText, { color: theme.subtext }]}>
                    Level
                  </Text>
                  <Text style={[styles.detailValue, { color: theme.text }]}>
                    {student.level || 1}
                  </Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={[styles.detailText, { color: theme.subtext }]}>
                    XP
                  </Text>
                  <Text style={[styles.detailValue, { color: theme.text }]}>
                    {student.xp || 0}
                  </Text>
                </View>

                <View style={styles.performanceHeader}>
                  <Text style={[styles.performanceLabel, { color: theme.text }]}>
                    Overall Performance
                  </Text>
                  <Text style={styles.performanceValue}>{performance}%</Text>
                </View>

                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        width: `${performance}%`,
                      },
                    ]}
                  />
                </View>

                <View style={styles.scoreGrid}>
                  <View style={styles.scoreBox}>
                    <Text style={styles.scoreNumber}>
                      {student?.scores?.reading || 0}
                    </Text>
                    <Text style={styles.scoreLabel}>Reading</Text>
                  </View>

                  <View style={styles.scoreBox}>
                    <Text style={styles.scoreNumber}>
                      {student?.scores?.quizzes || 0}
                    </Text>
                    <Text style={styles.scoreLabel}>Quiz</Text>
                  </View>

                  <View style={styles.scoreBox}>
                    <Text style={styles.scoreNumber}>
                      {student?.scores?.writing || 0}
                    </Text>
                    <Text style={styles.scoreLabel}>Writing</Text>
                  </View>

                  <View style={styles.scoreBox}>
                    <Text style={styles.scoreNumber}>
                      {student?.scores?.summaries || 0}
                    </Text>
                    <Text style={styles.scoreLabel}>Summary</Text>
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => deleteStudent(student.email)}
                >
                  <Text style={styles.deleteText}>Delete Student</Text>
                </TouchableOpacity>
              </Animated.View>
            );
          })
        )}

        <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
          <TouchableOpacity style={styles.logoutButton} onPress={logout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1 },

  adminGlowOne: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#2563eb",
    top: -80,
    right: -80,
  },

  adminGlowTwo: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#60a5fa",
    bottom: 40,
    left: -70,
  },

  container: {
    flex: 1,
    padding: 20,
  },

  headerRow: {
    marginTop: 55,
    marginBottom: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  brand: {
    color: "#2563eb",
    fontWeight: "900",
    letterSpacing: 1.4,
    marginBottom: 6,
  },

  header: {
    fontSize: 38,
    fontWeight: "bold",
  },

  subtitle: {
    fontSize: 15,
    lineHeight: 23,
    marginTop: 8,
    maxWidth: 260,
  },

  adminAvatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#2563eb",
    alignItems: "center",
    justifyContent: "center",
  },

  adminAvatarText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  statCard: {
    width: "48%",
    borderWidth: 1,
    borderRadius: 24,
    padding: 18,
    marginBottom: 14,
    overflow: "hidden",
  },

  statAccent: {
    width: 36,
    height: 5,
    borderRadius: 10,
    marginBottom: 14,
  },

  statValue: {
    fontSize: 34,
    fontWeight: "bold",
  },

  statLabel: {
    fontSize: 13,
    fontWeight: "700",
    marginTop: 4,
  },

  searchPanel: {
    borderWidth: 1,
    borderRadius: 26,
    padding: 18,
    marginBottom: 18,
  },

  panelTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 14,
  },

  searchInput: {
    padding: 16,
    borderRadius: 16,
    fontSize: 15,
  },

  insightPanel: {
    borderWidth: 1,
    borderRadius: 26,
    padding: 18,
    marginBottom: 24,
  },

  insightRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  insightText: {
    fontSize: 15,
    fontWeight: "600",
  },

  insightValue: {
    color: "#2563eb",
    fontSize: 17,
    fontWeight: "bold",
  },

  sectionHeader: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 16,
  },

  emptyCard: {
    borderWidth: 1,
    borderRadius: 24,
    padding: 22,
    marginBottom: 18,
  },

  emptyText: {
    textAlign: "center",
    fontWeight: "600",
  },

  studentCard: {
    borderWidth: 1,
    borderRadius: 28,
    padding: 20,
    marginBottom: 18,
  },

  studentHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  studentAvatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#dbeafe",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },

  studentAvatarText: {
    color: "#1e40af",
    fontSize: 24,
    fontWeight: "bold",
  },

  studentInfo: {
    flex: 1,
  },

  studentName: {
    fontSize: 21,
    fontWeight: "bold",
  },

  studentEmail: {
    fontSize: 13,
    marginTop: 4,
  },

  statusBadge: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 14,
  },

  statusText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "bold",
  },

  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 7,
  },

  detailText: {
    fontSize: 14,
    fontWeight: "600",
  },

  detailValue: {
    fontSize: 14,
    fontWeight: "bold",
  },

  performanceHeader: {
    marginTop: 15,
    marginBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  performanceLabel: {
    fontWeight: "bold",
  },

  performanceValue: {
    color: "#2563eb",
    fontWeight: "bold",
  },

  progressTrack: {
    height: 11,
    backgroundColor: "#e2e8f0",
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 18,
  },

  progressFill: {
    height: 11,
    backgroundColor: "#2563eb",
    borderRadius: 20,
  },

  scoreGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  scoreBox: {
    width: "48%",
    backgroundColor: "#111827",
    borderRadius: 18,
    padding: 15,
    marginBottom: 10,
  },

  scoreNumber: {
    color: "#60a5fa",
    fontSize: 25,
    fontWeight: "bold",
  },

  scoreLabel: {
    color: "#cbd5e1",
    fontSize: 13,
    fontWeight: "bold",
    marginTop: 5,
  },

  deleteButton: {
    backgroundColor: "#991b1b",
    padding: 14,
    borderRadius: 16,
    marginTop: 10,
  },

  deleteText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },

  logoutButton: {
    backgroundColor: "#ef4444",
    padding: 18,
    borderRadius: 18,
    marginTop: 18,
    marginBottom: 40,
  },

  logoutText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});