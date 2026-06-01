// @ts-nocheck
import { useEffect, useState } from "react";
import { View, StatusBar, StyleSheet } from "react-native";
import * as SystemUI from "expo-system-ui";
import AsyncStorage from "@react-native-async-storage/async-storage";

import LoginScreen from "../../LoginScreen";
import StudentDashboard from "../../StudentDashboard";
import AdminDashboard from "../../AdminDashboard";
import LibraryScreen from "../../LibraryScreen";
import SummaryScreen from "../../SummaryScreen";
import AssessmentScreen from "../../AssessmentScreen";
import WritingScreen from "../../WritingScreen";
import ProfileScreen from "../../ProfileScreen";
import HistoryScreen from "../../HistoryScreen";
import HistoryDetailScreen from "../../HistoryDetailScreen";
import ThoughtClarifierScreen from "../../ThoughtClarifierScreen";
import EssayGraderScreen from "../../EssayGraderScreen";
import AITutorScreen from "../../AITutorScreen";
import StudyPlanScreen from "../../StudyPlanScreen";

const STORAGE_KEY = "READSMART_ACCOUNTS";

const defaultAccounts = [
  {
    fullName: "Admin User",
    age: "25",
    strand: "Administrator",
    email: "admin@readsmart.com",
    password: "admin123",
    role: "admin",
    xp: 0,
    level: 1,
    favorites: [],
    history: [],
    scores: { reading: 0, quizzes: 0, writing: 0, summaries: 0 },
  },
];

export default function HomeScreen() {
  const [screen, setScreen] = useState("login");
  const [darkMode, setDarkMode] = useState(true);
  const [profile, setProfile] = useState(null);
  const [accounts, setAccounts] = useState(defaultAccounts);
  const [articleSummary, setArticleSummary] = useState("");
  const [generatedQuiz, setGeneratedQuiz] = useState([]);
  const [selectedHistory, setSelectedHistory] = useState(null);

  const theme = darkMode
    ? {
        background: "#020617",
        card: "#0f172a",
        text: "#f8fafc",
        subtext: "#94a3b8",
        border: "#1e293b",
        input: "#1e293b",
      }
    : {
        background: "#f8fafc",
        card: "#ffffff",
        text: "#0f172a",
        subtext: "#475569",
        border: "#cbd5e1",
        input: "#e2e8f0",
      };

  useEffect(() => {
    SystemUI.setBackgroundColorAsync(theme.background);
  }, [theme.background]);

  useEffect(() => {
    const loadAccounts = async () => {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved) setAccounts(JSON.parse(saved));
      else await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(defaultAccounts));
    };
    loadAccounts();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(accounts));
  }, [accounts]);

  const updateStudentRecord = (email, updates) => {
    setAccounts((prev) =>
      prev.map((user) => (user.email === email ? { ...user, ...updates } : user))
    );
    setProfile((prev) => (prev ? { ...prev, ...updates } : prev));
  };

  const addXP = (amount) => {
    if (!profile) return;
    const newXP = (profile.xp || 0) + amount;
    updateStudentRecord(profile.email, {
      xp: newXP,
      level: Math.floor(newXP / 100) + 1,
    });
  };

  const updateReading = () => {
    if (!profile) return;
    updateStudentRecord(profile.email, {
      scores: {
        ...profile.scores,
        reading: (profile?.scores?.reading || 0) + 1,
      },
    });
    addXP(20);
  };

  const updateSummary = () => {
    if (!profile) return;
    updateStudentRecord(profile.email, {
      scores: {
        ...profile.scores,
        summaries: (profile?.scores?.summaries || 0) + 1,
      },
    });
    addXP(15);
  };

  const updateQuiz = (score) => {
    if (!profile) return;
    updateStudentRecord(profile.email, {
      scores: {
        ...profile.scores,
        quizzes: (profile?.scores?.quizzes || 0) + (Number(score) || 0),
      },
    });
    addXP(30);
  };

  const updateWriting = (score) => {
    if (!profile) return;
    updateStudentRecord(profile.email, {
      scores: {
        ...profile.scores,
        writing: (profile?.scores?.writing || 0) + (Number(score) || 0),
      },
    });
    addXP(25);
  };

  const addToFavorites = (article) => {
    if (!profile) return;
    const current = profile?.favorites || [];
    if (current.find((item) => item.title === article.title)) return;
    updateStudentRecord(profile.email, { favorites: [article, ...current] });
  };

  const addToHistory = (item) => {
    if (!profile) return;
    updateStudentRecord(profile.email, {
      history: [
        {
          ...item,
          date: new Date().toLocaleDateString(),
        },
        ...(profile?.history || []),
      ],
    });
  };

  const logout = () => {
    setProfile(null);
    setSelectedHistory(null);
    setScreen("login");
  };

  const sharedProps = { theme, darkMode, setDarkMode };

  const renderScreen = () => {
    if (screen === "login") {
      return (
        <LoginScreen
          {...sharedProps}
          setScreen={setScreen}
          setProfile={setProfile}
          accounts={accounts}
          setAccounts={setAccounts}
        />
      );
    }

    if (screen === "student") {
      return (
        <StudentDashboard
          {...sharedProps}
          setScreen={setScreen}
          logout={logout}
          profile={profile}
        />
      );
    }

    if (screen === "admin") {
      return (
        <AdminDashboard
          {...sharedProps}
          accounts={accounts}
          setAccounts={setAccounts}
          logout={logout}
        />
      );
    }

    if (screen === "library") {
      return (
        <LibraryScreen
          {...sharedProps}
          setScreen={setScreen}
          setArticleSummary={setArticleSummary}
          updateReading={updateReading}
          addToFavorites={addToFavorites}
          addToHistory={addToHistory}
        />
      );
    }

    if (screen === "summary") {
      return (
        <SummaryScreen
          {...sharedProps}
          setScreen={setScreen}
          updateSummary={updateSummary}
          addToHistory={addToHistory}
          setArticleSummary={setArticleSummary}
          setGeneratedQuiz={setGeneratedQuiz}
        />
      );
    }

    if (screen === "assessment") {
      return (
        <AssessmentScreen
          {...sharedProps}
          setScreen={setScreen}
          summary={articleSummary}
          generatedQuiz={generatedQuiz}
          updateQuiz={updateQuiz}
        />
      );
    }

    if (screen === "writing") {
      return (
        <WritingScreen
          {...sharedProps}
          setScreen={setScreen}
          updateWriting={updateWriting}
        />
      );
    }

    if (screen === "profile") {
      return (
        <ProfileScreen
          {...sharedProps}
          setScreen={setScreen}
          profile={profile}
          scores={profile?.scores || {}}
          xp={profile?.xp || 0}
          level={profile?.level || 1}
          streak={3}
          favoriteArticles={profile?.favorites || []}
          dailyGoal={{ completed: profile?.scores?.reading || 0, goal: 5 }}
        />
      );
    }

    if (screen === "history") {
      return (
        <HistoryScreen
          {...sharedProps}
          setScreen={setScreen}
          readingHistory={profile?.history || []}
          history={profile?.history || []}
          setSelectedHistory={setSelectedHistory}
        />
      );
    }

    if (screen === "historyDetail") {
      return (
        <HistoryDetailScreen
          {...sharedProps}
          setScreen={setScreen}
          selectedHistory={selectedHistory}
        />
      );
    }

    if (screen === "thoughts") {
      return <ThoughtClarifierScreen {...sharedProps} setScreen={setScreen} />;
    }

    if (screen === "essaygrader") {
      return <EssayGraderScreen {...sharedProps} setScreen={setScreen} />;
    }

    if (screen === "aitutor") {
      return <AITutorScreen {...sharedProps} setScreen={setScreen} />;
    }

    if (screen === "studyplan") {
      return <StudyPlanScreen {...sharedProps} setScreen={setScreen} />;
    }

    return null;
  };

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      <StatusBar
        translucent={false}
        backgroundColor={theme.background}
        barStyle={darkMode ? "light-content" : "dark-content"}
      />
      <View style={[styles.fullscreen, { backgroundColor: theme.background }]}>
        {renderScreen()}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, width: "100%", height: "100%" },
  fullscreen: { flex: 1, width: "100%", height: "100%" },
});