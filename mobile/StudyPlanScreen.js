// @ts-nocheck
import { useEffect, useRef, useState } from "react";
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  View,
  Alert,
  Animated,
} from "react-native";

const STUDY_PLANS = [
  {
    id: 1,
    title: "Reading Comprehension Plan",
    level: "Beginner",
    minutes: "25 min",
    xp: 80,
    icon: "📘",
    tasks: [
      "Read one academic article",
      "Identify the central argument",
      "Write three supporting details",
      "Take a comprehension quiz",
    ],
  },
  {
    id: 2,
    title: "Vocabulary Development Plan",
    level: "Intermediate",
    minutes: "30 min",
    xp: 90,
    icon: "🧠",
    tasks: [
      "Read one article",
      "List five unfamiliar academic words",
      "Write the meaning of each word",
      "Use three words in original sentences",
    ],
  },
  {
    id: 3,
    title: "Academic Writing Plan",
    level: "Advanced",
    minutes: "40 min",
    xp: 120,
    icon: "✍️",
    tasks: [
      "Read a short academic passage",
      "Write a concise summary",
      "Write a reflective paragraph",
      "Revise grammar, clarity, and organization",
    ],
  },
  {
    id: 4,
    title: "STEM Research Mastery Plan",
    level: "Advanced",
    minutes: "45 min",
    xp: 130,
    icon: "🔬",
    tasks: [
      "Read one STEM research article",
      "Identify the research problem",
      "Identify the methodology used",
      "Write a short analysis",
      "Create a conclusion",
    ],
  },
  {
    id: 5,
    title: "Critical Thinking Plan",
    level: "Intermediate",
    minutes: "35 min",
    xp: 100,
    icon: "💡",
    tasks: [
      "Read one academic article",
      "Identify facts and opinions",
      "Find supporting evidence",
      "Evaluate source reliability",
      "Write a reflection",
    ],
  },
  {
    id: 6,
    title: "Cybersecurity Beginner Plan",
    level: "Intermediate",
    minutes: "35 min",
    xp: 100,
    icon: "🛡️",
    tasks: [
      "Read a cybersecurity article",
      "Identify common cyber threats",
      "Learn password security",
      "Study phishing attacks",
      "Take self-assessment",
    ],
  },
  {
    id: 7,
    title: "Artificial Intelligence Study Plan",
    level: "Advanced",
    minutes: "45 min",
    xp: 130,
    icon: "🤖",
    tasks: [
      "Read an AI article",
      "Identify AI applications",
      "Research machine learning",
      "Write an AI reflection",
      "Complete an AI quiz",
    ],
  },
];

export default function StudyPlanScreen({ setScreen, theme }) {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [completedTasks, setCompletedTasks] = useState([]);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(35)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;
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

  const progress = selectedPlan
    ? Math.round((completedTasks.length / selectedPlan.tasks.length) * 100)
    : 0;

  const toggleTask = (task) => {
    if (completedTasks.includes(task)) {
      setCompletedTasks(completedTasks.filter((item) => item !== task));
    } else {
      setCompletedTasks([...completedTasks, task]);
    }
  };

  const finishPlan = () => {
    if (!selectedPlan) return;

    if (completedTasks.length !== selectedPlan.tasks.length) {
      Alert.alert(
        "Incomplete Plan",
        "Please complete all tasks before finishing the study plan."
      );
      return;
    }

    Alert.alert(
      "Great Job!",
      `You completed ${selectedPlan.title} and earned ${selectedPlan.xp} XP.`
    );

    setSelectedPlan(null);
    setCompletedTasks([]);
  };

  if (selectedPlan) {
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
              opacity: 0.16,
              transform: [{ translateY: floatAnim }],
            },
          ]}
        />

        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            }}
          >
            <Text style={styles.brand}>READSMART STUDY PLAN</Text>

            <Text style={[styles.header, { color: theme.text }]}>
              {selectedPlan.icon} {selectedPlan.title}
            </Text>

            <Text style={[styles.subtitle, { color: theme.subtext }]}>
              Level: {selectedPlan.level} • {selectedPlan.minutes} • {selectedPlan.xp} XP Reward
            </Text>

            <View style={styles.progressCard}>
              <Text style={styles.progressTitle}>Study Progress</Text>

              <Text style={styles.progressPercent}>{progress}%</Text>

              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${progress}%` }]} />
              </View>

              <Text style={styles.progressSubtext}>
                {completedTasks.length} of {selectedPlan.tasks.length} tasks completed
              </Text>
            </View>

            <View
              style={[
                styles.card,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border,
                },
              ]}
            >
              <Text style={styles.sectionTitle}>Guided Tasks</Text>

              {selectedPlan.tasks.map((task, index) => (
                <Animated.View
                  key={index}
                  style={{
                    opacity: fadeAnim,
                    transform: [{ translateY: slideAnim }],
                  }}
                >
                  <TouchableOpacity
                    style={[
                      styles.taskItem,
                      completedTasks.includes(task) && styles.completedTask,
                    ]}
                    onPress={() => toggleTask(task)}
                  >
                    <Text style={styles.taskNumber}>{index + 1}</Text>

                    <Text style={styles.taskText}>
                      {completedTasks.includes(task) ? "✅ " : "⬜ "}
                      {task}
                    </Text>
                  </TouchableOpacity>
                </Animated.View>
              ))}
            </View>

            <TouchableOpacity style={styles.finishButton} onPress={finishPlan}>
              <Text style={styles.buttonText}>Finish Plan</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.backButton}
              onPress={() => {
                setSelectedPlan(null);
                setCompletedTasks([]);
              }}
            >
              <Text style={styles.buttonText}>Back to Study Plans</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.dashboardButton}
              onPress={() => setScreen("student")}
            >
              <Text style={styles.buttonText}>Back to Dashboard</Text>
            </TouchableOpacity>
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
            opacity: 0.16,
            transform: [{ translateY: floatAnim }],
          },
        ]}
      />

      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          <Text style={styles.brand}>READSMART PLANNER</Text>

          <Text style={[styles.header, { color: theme.text }]}>Study Plans</Text>

          <Text style={[styles.subtitle, { color: theme.subtext }]}>
            Choose a guided plan to improve comprehension, vocabulary, academic writing,
            research, cybersecurity, and STEM learning skills.
          </Text>

          <View style={styles.statsRow}>
            <Animated.View
              style={[styles.statCard, { transform: [{ scale: pulseAnim }] }]}
            >
              <Text style={styles.statNumber}>{STUDY_PLANS.length}</Text>
              <Text style={styles.statLabel}>Plans</Text>
            </Animated.View>

            <Animated.View
              style={[styles.statCard, { transform: [{ scale: pulseAnim }] }]}
            >
              <Text style={styles.statNumber}>7</Text>
              <Text style={styles.statLabel}>Day Goal</Text>
            </Animated.View>

            <Animated.View
              style={[styles.statCard, { transform: [{ scale: pulseAnim }] }]}
            >
              <Text style={styles.statNumber}>750</Text>
              <Text style={styles.statLabel}>Total XP</Text>
            </Animated.View>
          </View>

          <Animated.View
            style={[
              styles.motivationCard,
              {
                transform: [{ translateY: floatAnim }],
              },
            ]}
          >
            <Text style={styles.motivationTitle}>Today's Goal</Text>

            <Text style={styles.motivationText}>
              Complete one study plan today and strengthen your academic learning routine.
            </Text>
          </Animated.View>

          {STUDY_PLANS.map((plan) => (
            <Animated.View
              key={plan.id}
              style={{
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              }}
            >
              <View
                style={[
                  styles.card,
                  {
                    backgroundColor: theme.card,
                    borderColor: theme.border,
                  },
                ]}
              >
                <View style={styles.planHeader}>
                  <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
                    <View style={styles.iconBox}>
                      <Text style={styles.iconText}>{plan.icon}</Text>
                    </View>
                  </Animated.View>

                  <View style={{ flex: 1 }}>
                    <Text style={[styles.planTitle, { color: theme.text }]}>
                      {plan.title}
                    </Text>

                    <Text style={[styles.planLevel, { color: theme.subtext }]}>
                      {plan.level} • {plan.minutes}
                    </Text>
                  </View>
                </View>

                <Text style={[styles.planText, { color: theme.subtext }]}>
                  {plan.tasks.length} guided tasks • {plan.xp} XP reward
                </Text>

                <View style={styles.previewTasks}>
                  {plan.tasks.slice(0, 2).map((task, index) => (
                    <Text key={index} style={styles.previewTaskText}>
                      • {task}
                    </Text>
                  ))}
                </View>

                <TouchableOpacity
                  style={styles.startButton}
                  onPress={() => {
                    setSelectedPlan(plan);
                    setCompletedTasks([]);
                  }}
                >
                  <Text style={styles.buttonText}>Start Plan</Text>
                </TouchableOpacity>
              </View>
            </Animated.View>
          ))}

          <TouchableOpacity
            style={styles.dashboardButton}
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
    bottom: 90,
    left: -80,
  },

  container: {
    flex: 1,
  },

  content: {
    padding: 20,
    paddingBottom: 70,
  },

  brand: {
    color: "#2563eb",
    fontWeight: "900",
    letterSpacing: 1.4,
    marginTop: 55,
    marginBottom: 6,
  },

  header: {
    fontSize: 34,
    fontWeight: "bold",
    lineHeight: 42,
  },

  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    marginTop: 8,
    marginBottom: 20,
  },

  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
  },

  statCard: {
    flex: 1,
    backgroundColor: "#1e293b",
    padding: 15,
    borderRadius: 18,
  },

  statNumber: {
    color: "#60a5fa",
    fontSize: 22,
    fontWeight: "bold",
  },

  statLabel: {
    color: "#cbd5e1",
    marginTop: 5,
    fontWeight: "bold",
    fontSize: 11,
  },

  motivationCard: {
    backgroundColor: "#2563eb",
    padding: 18,
    borderRadius: 22,
    marginBottom: 20,
  },

  motivationTitle: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 20,
  },

  motivationText: {
    color: "#fff",
    marginTop: 8,
    lineHeight: 22,
    fontSize: 15,
  },

  card: {
    borderWidth: 1,
    padding: 20,
    borderRadius: 24,
    marginBottom: 18,
  },

  planHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },

  iconBox: {
    width: 54,
    height: 54,
    borderRadius: 20,
    backgroundColor: "#1e293b",
    justifyContent: "center",
    alignItems: "center",
  },

  iconText: {
    fontSize: 27,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#60a5fa",
    marginBottom: 15,
  },

  planTitle: {
    fontSize: 21,
    fontWeight: "bold",
    marginBottom: 4,
  },

  planLevel: {
    fontSize: 14,
    fontWeight: "bold",
  },

  planText: {
    fontSize: 15,
    marginBottom: 12,
  },

  previewTasks: {
    backgroundColor: "#1e293b",
    padding: 14,
    borderRadius: 16,
    marginBottom: 14,
  },

  previewTaskText: {
    color: "#cbd5e1",
    lineHeight: 22,
    fontSize: 13,
    fontWeight: "600",
  },

  taskItem: {
    backgroundColor: "#1e293b",
    padding: 15,
    borderRadius: 16,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  completedTask: {
    backgroundColor: "#14532d",
  },

  taskNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#2563eb",
    color: "#ffffff",
    textAlign: "center",
    lineHeight: 30,
    fontWeight: "bold",
  },

  taskText: {
    color: "#fff",
    fontWeight: "bold",
    lineHeight: 22,
    flex: 1,
  },

  progressCard: {
    backgroundColor: "#1e293b",
    padding: 18,
    borderRadius: 20,
    marginBottom: 18,
  },

  progressTitle: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },

  progressPercent: {
    color: "#60a5fa",
    fontSize: 32,
    fontWeight: "bold",
    marginVertical: 8,
  },

  progressSubtext: {
    color: "#cbd5e1",
    marginTop: 10,
    fontWeight: "bold",
  },

  progressBar: {
    height: 12,
    backgroundColor: "#334155",
    borderRadius: 20,
    overflow: "hidden",
  },

  progressFill: {
    height: 12,
    backgroundColor: "#22c55e",
    borderRadius: 20,
  },

  startButton: {
    backgroundColor: "#2563eb",
    padding: 15,
    borderRadius: 16,
  },

  finishButton: {
    backgroundColor: "#16a34a",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },

  backButton: {
    backgroundColor: "#2563eb",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },

  dashboardButton: {
    backgroundColor: "#ef4444",
    padding: 16,
    borderRadius: 16,
    marginBottom: 60,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});