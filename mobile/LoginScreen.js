// @ts-nocheck
import React, { useEffect, useRef, useState } from "react";
import {
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  View,
  Alert,
  Animated,
  StatusBar,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

const { width } = Dimensions.get("window");

export default function LoginScreen({
  setScreen,
  setProfile,
  accounts = [],
  setAccounts = () => {},
  theme,
  darkMode,
  setDarkMode,
}) {
  const [showWelcome, setShowWelcome] = useState(true);
  const [mode, setMode] = useState("login");
  const [role, setRole] = useState("student");

  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [resetEmail, setResetEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const appTheme = theme || {
    background: darkMode ? "#020617" : "#f8fafc",
    card: darkMode ? "#0f172a" : "#ffffff",
    input: darkMode ? "#111827" : "#f1f5f9",
    text: darkMode ? "#ffffff" : "#0f172a",
    subtext: darkMode ? "#cbd5e1" : "#475569",
    border: darkMode ? "#1e293b" : "#dbeafe",
  };

  const fade = useRef(new Animated.Value(0)).current;
  const slide = useRef(new Animated.Value(35)).current;
  const float = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(0)).current;
  const rotate = useRef(new Animated.Value(0)).current;
  const cardMove = useRef(new Animated.Value(25)).current;
  const titleScale = useRef(new Animated.Value(1)).current;
  const buttonPulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 850,
        useNativeDriver: true,
      }),
      Animated.timing(slide, {
        toValue: 0,
        duration: 850,
        useNativeDriver: true,
      }),
      Animated.timing(cardMove, {
        toValue: 0,
        duration: 850,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(float, {
          toValue: -16,
          duration: 1600,
          useNativeDriver: true,
        }),
        Animated.timing(float, {
          toValue: 0,
          duration: 1600,
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 1300,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 1300,
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(titleScale, {
          toValue: 1.05,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(titleScale, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(buttonPulse, {
          toValue: 1.02,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(buttonPulse, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.timing(rotate, {
        toValue: 1,
        duration: 12000,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const pulseScale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.22],
  });

  const pulseOpacity = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.12, 0.35],
  });

  const spin = rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const reverseSpin = rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ["360deg", "0deg"],
  });

  const clearForm = () => {
    setFullName("");
    setAge("");
    setEmail("");
    setResetEmail("");
    setPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const login = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Missing Information", "Please enter email and password.");
      return;
    }

    const cleanEmail = email.trim().toLowerCase();
    const safeAccounts = Array.isArray(accounts) ? accounts : [];

    const foundUser = safeAccounts.find(
      (account) =>
        account.email?.toLowerCase() === cleanEmail &&
        account.password === password &&
        account.role === role
    );

    if (!foundUser) {
      Alert.alert("Login Failed", "Invalid credentials.");
      return;
    }

    setProfile(foundUser);
    clearForm();
    setScreen(foundUser.role === "admin" ? "admin" : "student");
  };

  const register = () => {
    if (!fullName.trim() || !age.trim() || !email.trim() || !password.trim()) {
      Alert.alert("Missing Information", "Please complete all fields.");
      return;
    }

    const cleanEmail = email.trim().toLowerCase();
    const safeAccounts = Array.isArray(accounts) ? accounts : [];

    const existingAccount = safeAccounts.find(
      (account) => account.email?.toLowerCase() === cleanEmail
    );

    if (existingAccount) {
      Alert.alert(
        "Account Already Exists",
        "This Gmail account already has an account. Please sign in instead."
      );
      return;
    }

    const newStudent = {
      fullName: fullName.trim(),
      age: age.trim(),
      strand: "STEM",
      email: cleanEmail,
      password: password.trim(),
      role: "student",
      xp: 0,
      level: 1,
      favorites: [],
      history: [],
      scores: {
        reading: 0,
        quizzes: 0,
        writing: 0,
        summaries: 0,
      },
    };

    setAccounts([...safeAccounts, newStudent]);
    setProfile(newStudent);

    Alert.alert("Account Created", "Your STEM student account has been created.");

    clearForm();
    setScreen("student");
  };

  const resetPassword = () => {
    if (!resetEmail.trim() || !newPassword.trim() || !confirmPassword.trim()) {
      Alert.alert("Missing Information", "Please complete all reset fields.");
      return;
    }

    if (newPassword.length < 6) {
      Alert.alert("Weak Password", "Password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert("Password Mismatch", "New password and confirm password do not match.");
      return;
    }

    const cleanEmail = resetEmail.trim().toLowerCase();
    const safeAccounts = Array.isArray(accounts) ? accounts : [];

    const foundAccount = safeAccounts.find(
      (account) => account.email?.toLowerCase() === cleanEmail
    );

    if (!foundAccount) {
      Alert.alert("Account Not Found", "No account exists with this email.");
      return;
    }

    const updatedAccounts = safeAccounts.map((account) =>
      account.email?.toLowerCase() === cleanEmail
        ? { ...account, password: newPassword.trim() }
        : account
    );

    setAccounts(updatedAccounts);

    Alert.alert(
      "Password Reset Successful",
      "You can now log in using your new password."
    );

    clearForm();
    setMode("login");
  };

  if (showWelcome) {
    return (
      <View style={[styles.welcomeContainer, { backgroundColor: appTheme.background }]}>
        <StatusBar
          barStyle={darkMode ? "light-content" : "dark-content"}
          backgroundColor={appTheme.background}
        />

        <Animated.View style={[styles.bgCircle1, { transform: [{ translateY: float }] }]} />
        <Animated.View style={[styles.bgCircle2, { opacity: pulseOpacity }]} />

        <TouchableOpacity style={styles.themeButton} onPress={() => setDarkMode(!darkMode)}>
          <Text style={styles.themeText}>{darkMode ? "☀️" : "🌙"}</Text>
        </TouchableOpacity>

        <Animated.View
          style={[
            styles.welcomeContent,
            {
              opacity: fade,
              transform: [{ translateY: slide }],
            },
          ]}
        >
          <Animated.View style={[styles.logoWrapper, { transform: [{ translateY: float }] }]}>
            <Animated.View
              style={[
                styles.logoGlow,
                {
                  opacity: pulseOpacity,
                  transform: [{ scale: pulseScale }],
                },
              ]}
            />

            <Animated.View style={[styles.ringOne, { transform: [{ rotate: spin }] }]} />
            <Animated.View style={[styles.ringTwo, { transform: [{ rotate: reverseSpin }] }]} />

            <View style={styles.logoCore}>
              <View style={styles.educationLogo}>
                <View style={styles.bookContainer}>
                  <View style={styles.bookLeft} />
                  <View style={styles.bookCenter} />
                  <View style={styles.bookRight} />
                </View>

                <View style={styles.capTop} />
                <View style={styles.capBottom} />

                <Animated.View
                  style={[
                    styles.educationGlow,
                    {
                      transform: [{ scale: pulseScale }],
                      opacity: pulseOpacity,
                    },
                  ]}
                />
              </View>
            </View>

            <Animated.View style={[styles.floatingIcon1, { transform: [{ translateY: float }] }]}>
              <Text style={styles.smallIcon}>A+</Text>
            </Animated.View>

            <Animated.View style={[styles.floatingIcon2, { opacity: pulseOpacity }]}>
              <Text style={styles.smallIcon}>AI</Text>
            </Animated.View>

            <Animated.View style={[styles.floatingIcon3, { transform: [{ translateY: float }] }]}>
              <Text style={styles.smallIcon}>✓</Text>
            </Animated.View>
          </Animated.View>

          <Animated.Text style={[styles.readsmartTitle, { transform: [{ scale: titleScale }] }]}>
            READSMART
          </Animated.Text>

          <Text style={[styles.cleanSubtitle, { color: appTheme.subtext }]}>
            Smart Academic Assistant
          </Text>

          <Animated.View style={{ transform: [{ scale: buttonPulse }] }}>
            <TouchableOpacity style={styles.startButton} onPress={() => setShowWelcome(false)}>
              <Text style={styles.startText}>Get Started</Text>
            </TouchableOpacity>
          </Animated.View>
        </Animated.View>
      </View>
    );
  }

  return (
    <View style={[styles.screenFix, { backgroundColor: appTheme.background }]}>
      <StatusBar
        barStyle={darkMode ? "light-content" : "dark-content"}
        backgroundColor={appTheme.background}
      />

      <KeyboardAvoidingView
        style={[styles.keyboardWrapper, { backgroundColor: appTheme.background }]}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={0}
      >
        <Animated.View
          pointerEvents="none"
          style={[
            styles.loginBgOne,
            {
              opacity: pulseOpacity,
              transform: [{ scale: pulseScale }],
            },
          ]}
        />

        <Animated.View
          pointerEvents="none"
          style={[
            styles.loginBgTwo,
            {
              opacity: 0.18,
              transform: [{ translateY: float }],
            },
          ]}
        />

        <ScrollView
          style={[styles.container, { backgroundColor: "transparent" }]}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="interactive"
          showsVerticalScrollIndicator={false}
        >
          <Animated.View
            style={{
              opacity: fade,
              transform: [{ translateY: slide }],
            }}
          >
            <View style={styles.loginHeader}>
              <TouchableOpacity onPress={() => setShowWelcome(true)}>
                <Text style={styles.backWelcome}>← Back to Welcome</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.themeButtonSmall}
                onPress={() => setDarkMode(!darkMode)}
              >
                <Text style={styles.themeText}>{darkMode ? "☀️" : "🌙"}</Text>
              </TouchableOpacity>
            </View>

            <Animated.View style={[styles.loginTitleBox, { transform: [{ translateY: float }] }]}>
              <Animated.Text style={[styles.loginBrand, { transform: [{ scale: titleScale }] }]}>
                READSMART
              </Animated.Text>

              <Text style={[styles.header, { color: appTheme.text }]}>
                {mode === "login"
                  ? "Welcome Back"
                  : mode === "register"
                  ? "Create Account"
                  : "Reset Password"}
              </Text>
            </Animated.View>

            <Animated.View
              style={[
                styles.heroCard,
                {
                  backgroundColor: darkMode ? "#0f172a" : "#eff6ff",
                  borderColor: appTheme.border,
                  transform: [{ translateY: cardMove }],
                },
              ]}
            >
              <Animated.View
                style={[
                  styles.heroGlow,
                  {
                    opacity: pulseOpacity,
                    transform: [{ scale: pulseScale }],
                  },
                ]}
              />

              <Animated.View style={[styles.heroIconBox, { transform: [{ translateY: float }] }]}>
                <View style={styles.heroBook}>
                  <View style={styles.heroBookLeft} />
                  <View style={styles.heroBookRight} />
                </View>
              </Animated.View>

              <View>
                <Text style={[styles.heroTitle, { color: appTheme.text }]}>
                  {mode === "forgot" ? "Recover Access" : "Continue Learning"}
                </Text>

                <Text style={[styles.heroSub, { color: appTheme.subtext }]}>
                  {mode === "forgot"
                    ? "Reset your account password"
                    : "Access your study tools"}
                </Text>
              </View>
            </Animated.View>

            <Animated.View
              style={[
                styles.card,
                {
                  backgroundColor: appTheme.card,
                  borderColor: appTheme.border,
                  transform: [{ translateY: cardMove }],
                },
              ]}
            >
              {mode === "login" && (
                <View style={styles.roleRow}>
                  <TouchableOpacity
                    style={[styles.roleButton, role === "student" && styles.activeRole]}
                    onPress={() => setRole("student")}
                  >
                    <Text style={[styles.roleText, role === "student" && styles.activeRoleText]}>
                      Student
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.roleButton, role === "admin" && styles.activeRole]}
                    onPress={() => setRole("admin")}
                  >
                    <Text style={[styles.roleText, role === "admin" && styles.activeRoleText]}>
                      Admin
                    </Text>
                  </TouchableOpacity>
                </View>
              )}

              {mode === "register" && (
                <>
                  <TextInput
                    placeholder="Full Name"
                    placeholderTextColor="#94a3b8"
                    value={fullName}
                    onChangeText={setFullName}
                    style={[styles.input, { backgroundColor: appTheme.input, color: appTheme.text }]}
                  />

                  <TextInput
                    placeholder="Age"
                    placeholderTextColor="#94a3b8"
                    value={age}
                    onChangeText={setAge}
                    keyboardType="numeric"
                    style={[styles.input, { backgroundColor: appTheme.input, color: appTheme.text }]}
                  />

                  <View style={[styles.input, { backgroundColor: appTheme.input }]}>
                    <Text style={{ color: appTheme.text, fontSize: 16 }}>
                      Strand: STEM
                    </Text>
                  </View>
                </>
              )}

              {mode === "forgot" ? (
                <>
                  <Text style={[styles.forgotInfo, { color: appTheme.subtext }]}>
                    Enter your registered email and create a new password.
                  </Text>

                  <TextInput
                    placeholder="Registered Email"
                    placeholderTextColor="#94a3b8"
                    value={resetEmail}
                    onChangeText={setResetEmail}
                    autoCapitalize="none"
                    keyboardType="email-address"
                    style={[styles.input, { backgroundColor: appTheme.input, color: appTheme.text }]}
                  />

                  <TextInput
                    placeholder="New Password"
                    placeholderTextColor="#94a3b8"
                    value={newPassword}
                    onChangeText={setNewPassword}
                    secureTextEntry
                    style={[styles.input, { backgroundColor: appTheme.input, color: appTheme.text }]}
                  />

                  <TextInput
                    placeholder="Confirm New Password"
                    placeholderTextColor="#94a3b8"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry
                    style={[styles.input, { backgroundColor: appTheme.input, color: appTheme.text }]}
                  />

                  <Animated.View style={{ transform: [{ scale: buttonPulse }] }}>
                    <TouchableOpacity style={styles.primaryButton} onPress={resetPassword}>
                      <Text style={styles.buttonText}>Reset Password</Text>
                    </TouchableOpacity>
                  </Animated.View>

                  <TouchableOpacity
                    style={styles.switchButton}
                    onPress={() => {
                      clearForm();
                      setMode("login");
                    }}
                  >
                    <Text style={styles.switchText}>Back to Sign In</Text>
                  </TouchableOpacity>
                </>
              ) : (
                <>
                  <TextInput
                    placeholder="Email"
                    placeholderTextColor="#94a3b8"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                    keyboardType="email-address"
                    style={[styles.input, { backgroundColor: appTheme.input, color: appTheme.text }]}
                  />

                  <View style={[styles.passwordContainer, { backgroundColor: appTheme.input }]}>
                    <TextInput
                      placeholder="Password"
                      placeholderTextColor="#94a3b8"
                      value={password}
                      onChangeText={setPassword}
                      secureTextEntry={!showPassword}
                      style={[styles.passwordInput, { color: appTheme.text }]}
                    />

                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                      <Text style={styles.eyeIcon}>{showPassword ? "Hide" : "Show"}</Text>
                    </TouchableOpacity>
                  </View>

                  {mode === "login" && (
                    <TouchableOpacity
                      style={styles.forgotButton}
                      onPress={() => {
                        clearForm();
                        setMode("forgot");
                      }}
                    >
                      <Text style={styles.forgotText}>Forgot Password?</Text>
                    </TouchableOpacity>
                  )}

                  <Animated.View style={{ transform: [{ scale: buttonPulse }] }}>
                    <TouchableOpacity
                      style={styles.primaryButton}
                      onPress={mode === "login" ? login : register}
                    >
                      <Text style={styles.buttonText}>
                        {mode === "login" ? "Sign In" : "Create Account"}
                      </Text>
                    </TouchableOpacity>
                  </Animated.View>

                  <TouchableOpacity
                    style={styles.switchButton}
                    onPress={() => {
                      clearForm();
                      setMode(mode === "login" ? "register" : "login");
                    }}
                  >
                    <Text style={styles.switchText}>
                      {mode === "login" ? "Create account" : "Already have account?"}
                    </Text>
                  </TouchableOpacity>
                </>
              )}
            </Animated.View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screenFix: { flex: 1 },
  keyboardWrapper: { flex: 1 },

  welcomeContainer: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    overflow: "hidden",
  },

  bgCircle1: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: "#2563eb",
    opacity: 0.12,
    top: -80,
    right: -70,
  },

  bgCircle2: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#60a5fa",
    bottom: 90,
    left: -70,
    opacity: 0.15,
  },

  loginBgOne: {
    position: "absolute",
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: "#2563eb",
    top: -90,
    right: -90,
  },

  loginBgTwo: {
    position: "absolute",
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: "#7c3aed",
    bottom: 90,
    left: -80,
  },

  welcomeContent: { alignItems: "center" },

  themeButton: {
    position: "absolute",
    top: 55,
    right: 24,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 20,
  },

  themeButtonSmall: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
  },

  themeText: { fontSize: 20 },

  logoWrapper: {
    width: 240,
    height: 240,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  logoGlow: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#2563eb",
  },

  ringOne: {
    position: "absolute",
    width: 185,
    height: 185,
    borderRadius: 92.5,
    borderWidth: 2,
    borderColor: "#60a5fa",
    borderStyle: "dashed",
    opacity: 0.7,
  },

  ringTwo: {
    position: "absolute",
    width: 145,
    height: 145,
    borderRadius: 72.5,
    borderWidth: 2,
    borderColor: "#93c5fd",
    opacity: 0.6,
  },

  logoCore: {
    width: 122,
    height: 122,
    borderRadius: 61,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#2563eb",
    shadowOpacity: 0.5,
    shadowRadius: 25,
    shadowOffset: { width: 0, height: 10 },
    elevation: 12,
  },

  educationLogo: {
    width: 90,
    height: 90,
    justifyContent: "center",
    alignItems: "center",
  },

  bookContainer: { flexDirection: "row", alignItems: "center" },

  bookLeft: {
    width: 24,
    height: 34,
    backgroundColor: "#ffffff",
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    marginRight: 2,
  },

  bookCenter: {
    width: 4,
    height: 34,
    backgroundColor: "#93c5fd",
  },

  bookRight: {
    width: 24,
    height: 34,
    backgroundColor: "#dbeafe",
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    marginLeft: 2,
  },

  capTop: {
    position: "absolute",
    top: 16,
    width: 44,
    height: 10,
    backgroundColor: "#0f172a",
    transform: [{ rotate: "-8deg" }],
    borderRadius: 4,
  },

  capBottom: {
    position: "absolute",
    top: 24,
    width: 18,
    height: 6,
    backgroundColor: "#1e3a8a",
    borderRadius: 3,
  },

  educationGlow: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: "#93c5fd",
  },

  floatingIcon1: {
    position: "absolute",
    top: 30,
    left: 20,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#1e40af",
    justifyContent: "center",
    alignItems: "center",
  },

  floatingIcon2: {
    position: "absolute",
    top: 45,
    right: 18,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
  },

  floatingIcon3: {
    position: "absolute",
    bottom: 28,
    right: 30,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#1d4ed8",
    justifyContent: "center",
    alignItems: "center",
  },

  smallIcon: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "900",
  },

  readsmartTitle: {
    color: "#2563eb",
    fontSize: 43,
    fontWeight: "900",
    letterSpacing: 3,
    marginBottom: 10,
  },

  cleanSubtitle: {
    fontSize: 16,
    marginBottom: 34,
    fontWeight: "600",
  },

  startButton: {
    width: width - 60,
    backgroundColor: "#2563eb",
    padding: 18,
    borderRadius: 22,
  },

  startText: {
    color: "#ffffff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },

  container: {
    flex: 1,
    padding: 22,
  },

  content: {
    flexGrow: 1,
    paddingBottom: 360,
    backgroundColor: "transparent",
  },

  loginHeader: {
    marginTop: 55,
    marginBottom: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  backWelcome: {
    color: "#2563eb",
    fontWeight: "bold",
    fontSize: 14,
  },

  loginTitleBox: { marginBottom: 18 },

  loginBrand: {
    color: "#2563eb",
    fontSize: 15,
    fontWeight: "900",
    letterSpacing: 3,
    marginBottom: 8,
  },

  header: {
    fontSize: 34,
    fontWeight: "bold",
  },

  heroCard: {
    borderWidth: 1,
    borderRadius: 30,
    padding: 20,
    marginBottom: 18,
    flexDirection: "row",
    alignItems: "center",
    overflow: "hidden",
  },

  heroGlow: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "#2563eb",
    top: -40,
    right: -30,
  },

  heroIconBox: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  heroBook: { flexDirection: "row" },

  heroBookLeft: {
    width: 17,
    height: 26,
    backgroundColor: "#ffffff",
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
    marginRight: 2,
  },

  heroBookRight: {
    width: 17,
    height: 26,
    backgroundColor: "#dbeafe",
    borderTopRightRadius: 6,
    borderBottomRightRadius: 6,
  },

  heroTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },

  heroSub: {
    fontSize: 13,
    marginTop: 4,
  },

  card: {
    borderWidth: 1,
    borderRadius: 30,
    padding: 22,
  },

  roleRow: {
    flexDirection: "row",
    backgroundColor: "#e2e8f0",
    borderRadius: 18,
    padding: 5,
    marginBottom: 18,
  },

  roleButton: {
    flex: 1,
    padding: 13,
    borderRadius: 14,
    alignItems: "center",
  },

  activeRole: {
    backgroundColor: "#2563eb",
  },

  roleText: {
    color: "#475569",
    fontWeight: "bold",
  },

  activeRoleText: {
    color: "#ffffff",
  },

  input: {
    padding: 17,
    borderRadius: 17,
    fontSize: 16,
    marginBottom: 15,
  },

  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 17,
    paddingHorizontal: 16,
    marginBottom: 8,
  },

  passwordInput: {
    flex: 1,
    paddingVertical: 17,
    fontSize: 16,
  },

  eyeIcon: {
    fontSize: 14,
    fontWeight: "700",
    color: "#2563eb",
  },

  forgotButton: {
    alignSelf: "flex-end",
    paddingVertical: 8,
    marginBottom: 8,
  },

  forgotText: {
    color: "#60a5fa",
    fontWeight: "bold",
  },

  forgotInfo: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 15,
  },

  primaryButton: {
    backgroundColor: "#2563eb",
    padding: 18,
    borderRadius: 18,
    marginTop: 6,
  },

  buttonText: {
    color: "#ffffff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },

  switchButton: {
    padding: 15,
  },

  switchText: {
    color: "#2563eb",
    textAlign: "center",
    fontWeight: "bold",
  },
});