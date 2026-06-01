// @ts-nocheck
import React, { useEffect, useRef, useState } from "react";
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  View,
  Alert,
  Animated,
  TextInput,
} from "react-native";

const academicArticles = [
  {
    id: 1,
    title: "Artificial Intelligence in Healthcare",
    category: "AI",
    strand: "STEM",
    difficulty: "Advanced",
    minutes: "10 min read",
    mainIdea:
      "Artificial Intelligence helps improve healthcare through faster diagnosis, medical imaging, patient monitoring, and personalized treatment.",
    keyPoints: [
      "AI can help detect diseases earlier.",
      "Machine learning improves medical image analysis.",
      "AI supports doctors but does not replace human judgment.",
      "Privacy and ethical use of medical data are important.",
    ],
    vocabulary: ["algorithm", "diagnosis", "automation", "medical imaging", "patient data"],
    reflection:
      "How can AI help doctors make better decisions while still protecting patient privacy?",
    article:
      "Artificial Intelligence is becoming an important tool in modern healthcare. It allows computers to analyze large amounts of medical data, identify possible diseases, and assist doctors in making accurate decisions. AI can be used in medical imaging, patient monitoring, drug discovery, hospital management, and personalized treatment.\n\n" +
      "One major use of AI is medical imaging. AI systems can examine X-rays, CT scans, and MRI images to help detect tumors, fractures, infections, and other abnormalities. These systems do not replace doctors, but they can help doctors analyze results faster and reduce the chance of missing important details.\n\n" +
      "AI is also useful in patient monitoring. Smart systems can track heart rate, oxygen levels, blood pressure, and other vital signs. If the system detects a warning sign, it can alert healthcare workers immediately. This improves response time and can help save lives.\n\n" +
      "For Senior High School STEM students, this topic shows how biology, computer science, mathematics, engineering, and ethics work together. However, AI must be used responsibly because patient privacy, data security, accuracy, and fairness are very important in medicine.",
  },
  {
    id: 2,
    title: "Cybersecurity and Ethical Hacking",
    category: "Cybersecurity",
    strand: "STEM",
    difficulty: "Advanced",
    minutes: "10 min read",
    mainIdea:
      "Cybersecurity protects digital systems, while ethical hacking helps identify weaknesses before cybercriminals exploit them.",
    keyPoints: [
      "Cybersecurity protects data, accounts, and systems.",
      "Ethical hackers test systems legally.",
      "Phishing and weak passwords are common threats.",
      "Cybersecurity requires technical skill and responsibility.",
    ],
    vocabulary: ["cybersecurity", "encryption", "phishing", "vulnerability", "malware"],
    reflection:
      "Why is ethical hacking important in protecting schools, companies, and governments?",
    article:
      "Cybersecurity is the practice of protecting computers, networks, accounts, and data from digital attacks. In today’s world, students, schools, businesses, hospitals, and governments depend heavily on technology. Because of this, protecting digital information has become one of the most important responsibilities in modern society.\n\n" +
      "Common cyber threats include phishing, malware, weak passwords, identity theft, and data breaches. Phishing happens when attackers trick people into giving personal information through fake emails, messages, or websites. Malware is harmful software that can damage files, steal data, or take control of a device.\n\n" +
      "Ethical hacking is a legal and responsible way of testing security. Ethical hackers find weaknesses before criminals can exploit them. They follow rules, ask permission, and report vulnerabilities so systems can be improved.\n\n" +
      "For STEM students, cybersecurity develops logical thinking, problem-solving, programming, research skills, and digital responsibility. It also teaches students that technology must be used ethically and safely.",
  },
  {
    id: 3,
    title: "Climate Change and Environmental Science",
    category: "Environment",
    strand: "STEM",
    difficulty: "Advanced",
    minutes: "10 min read",
    mainIdea:
      "Climate change is a long-term environmental issue caused by natural processes and human activities, requiring scientific solutions.",
    keyPoints: [
      "Greenhouse gases trap heat in the atmosphere.",
      "Climate change affects ecosystems and communities.",
      "Human activities increase carbon emissions.",
      "STEM solutions include renewable energy and conservation.",
    ],
    vocabulary: ["greenhouse gases", "ecosystem", "emissions", "sustainability", "global warming"],
    reflection:
      "What STEM solutions can help reduce the effects of climate change?",
    article:
      "Climate change refers to long-term changes in temperature, rainfall, sea levels, and weather patterns. While Earth’s climate naturally changes over time, scientific research shows that human activities have increased the speed and severity of climate change. The burning of fossil fuels such as coal, oil, and gas releases greenhouse gases into the atmosphere.\n\n" +
      "Greenhouse gases trap heat and contribute to global warming. As global temperatures rise, communities may experience stronger storms, droughts, floods, rising sea levels, and damage to ecosystems. These changes can affect food production, water supply, human health, and biodiversity.\n\n" +
      "Environmental science helps people understand the causes and effects of climate change. Scientists collect data, study weather patterns, observe ecosystems, and create models to predict future environmental changes.\n\n" +
      "STEM students can help address climate change by studying renewable energy, engineering solutions, conservation, environmental monitoring, and data analysis. Understanding climate change helps students become responsible problem-solvers for the planet.",
  },
  {
    id: 4,
    title: "Engineering Earthquake-Resistant Structures",
    category: "Engineering",
    strand: "STEM",
    difficulty: "Advanced",
    minutes: "9 min read",
    mainIdea:
      "Engineers design earthquake-resistant buildings to reduce damage, protect lives, and improve disaster preparedness.",
    keyPoints: [
      "Buildings must resist seismic forces.",
      "Strong foundations improve safety.",
      "Flexible materials help absorb shaking.",
      "Engineering reduces disaster risks.",
    ],
    vocabulary: ["seismic", "structure", "foundation", "resilience", "load"],
    reflection:
      "Why is engineering important in countries that experience earthquakes?",
    article:
      "Earthquake-resistant structures are designed to withstand shaking caused by seismic activity. During an earthquake, the ground moves in different directions, creating forces that can damage or collapse buildings. Engineers study these forces and design structures that can absorb energy and remain stable.\n\n" +
      "Important features of earthquake-resistant buildings include strong foundations, flexible materials, reinforced columns, proper weight distribution, and shock-absorbing systems. Engineers also consider soil conditions, building height, and construction materials when planning safe structures.\n\n" +
      "This topic is important in countries located near fault lines or volcanic regions. Poorly designed buildings can lead to injuries, deaths, and major property damage. Engineering helps reduce these risks by applying science and mathematics to real-world safety problems.\n\n" +
      "For STEM students, earthquake engineering combines physics, mathematics, architecture, materials science, and civil engineering. It shows how technical knowledge can directly protect communities.",
  },
  {
    id: 5,
    title: "Renewable Energy Technologies",
    category: "Environment",
    strand: "STEM",
    difficulty: "Intermediate",
    minutes: "8 min read",
    mainIdea:
      "Renewable energy technologies provide cleaner alternatives to fossil fuels and help build a more sustainable future.",
    keyPoints: [
      "Solar, wind, and hydro energy come from natural sources.",
      "Renewable energy reduces pollution.",
      "Energy efficiency improves sustainability.",
      "Engineering helps improve renewable systems.",
    ],
    vocabulary: ["renewable", "solar power", "wind energy", "efficiency", "sustainability"],
    reflection:
      "How can renewable energy help communities become more sustainable?",
    article:
      "Renewable energy comes from natural sources that can be replaced over time, such as sunlight, wind, water, and geothermal heat. Unlike fossil fuels, renewable energy sources produce less pollution and help reduce greenhouse gas emissions.\n\n" +
      "Solar panels convert sunlight into electricity, wind turbines use moving air to generate power, and hydroelectric plants use flowing water to produce energy. These technologies are used in homes, schools, industries, and entire communities.\n\n" +
      "Renewable energy is important because the world needs cleaner and more sustainable energy systems. As the demand for electricity increases, engineers and scientists must develop better ways to store, distribute, and use energy efficiently.\n\n" +
      "For STEM students, renewable energy connects physics, environmental science, engineering, mathematics, and innovation. It is one of the major fields that can help solve future energy and environmental challenges.",
  },
  {
    id: 6,
    title: "Machine Learning Fundamentals",
    category: "AI",
    strand: "STEM",
    difficulty: "Intermediate",
    minutes: "9 min read",
    mainIdea:
      "Machine learning allows computers to learn patterns from data and make predictions or decisions.",
    keyPoints: [
      "Machine learning uses data to identify patterns.",
      "It is used in apps, healthcare, finance, and robotics.",
      "Good data improves accuracy.",
      "Bias in data can affect results.",
    ],
    vocabulary: ["data", "model", "prediction", "training", "pattern recognition"],
    reflection:
      "How does machine learning affect the technology people use every day?",
    article:
      "Machine learning is a branch of Artificial Intelligence that allows computers to learn from data. Instead of being directly programmed for every possible situation, a machine learning system studies examples and identifies patterns. It can then make predictions or decisions based on what it has learned.\n\n" +
      "Machine learning is used in recommendation systems, voice assistants, fraud detection, self-driving vehicles, medical diagnosis, image recognition, and chatbots. When an app recommends a video, detects spam, or translates language, machine learning may be involved.\n\n" +
      "Data is very important in machine learning. If the data is accurate, complete, and fair, the model can produce better results. However, poor or biased data can lead to incorrect or unfair decisions.\n\n" +
      "For STEM students, machine learning shows the importance of mathematics, statistics, programming, logic, and ethics. It is a powerful field that continues to shape modern technology.",
  },
  {
    id: 7,
    title: "Robotics in Modern Industry",
    category: "Robotics",
    strand: "STEM",
    difficulty: "Intermediate",
    minutes: "8 min read",
    mainIdea:
      "Robotics improves productivity, accuracy, and safety in modern industries through automated machines.",
    keyPoints: [
      "Robots can perform repetitive and dangerous tasks.",
      "Sensors help robots understand their environment.",
      "Robotics combines engineering and programming.",
      "Automation improves speed and accuracy.",
    ],
    vocabulary: ["robotics", "sensor", "automation", "mechanism", "actuator"],
    reflection:
      "What jobs or tasks can robots do better than humans, and why?",
    article:
      "Robotics is the field of designing, building, and programming machines that can perform tasks automatically or semi-automatically. Robots are used in manufacturing, medicine, agriculture, logistics, education, and space exploration.\n\n" +
      "In factories, robots can assemble products, move materials, and inspect quality with high precision. In hospitals, robotic systems can assist in surgery or help patients with rehabilitation. In agriculture, robots can monitor crops, water plants, or harvest produce.\n\n" +
      "Robots use sensors to detect their environment and actuators to move. They also need programming so they can follow instructions and respond to different situations. This makes robotics a combination of mechanical engineering, electronics, computer science, and mathematics.\n\n" +
      "For STEM students, robotics develops creativity, problem-solving, teamwork, and technical skills. It also shows how machines can help humans work more safely and efficiently.",
  },
  {
    id: 8,
    title: "Space Exploration and Mars Missions",
    category: "Science",
    strand: "STEM",
    difficulty: "Advanced",
    minutes: "10 min read",
    mainIdea:
      "Space exploration helps scientists understand planets, technology, and the possibility of life beyond Earth.",
    keyPoints: [
      "Mars missions study the planet’s surface and atmosphere.",
      "Space exploration requires advanced engineering.",
      "Rovers collect scientific data.",
      "Space discoveries can benefit Earth.",
    ],
    vocabulary: ["orbit", "rover", "atmosphere", "exploration", "spacecraft"],
    reflection:
      "Why should humans continue exploring space even though it is difficult and expensive?",
    article:
      "Space exploration is one of the most advanced areas of STEM. Scientists and engineers develop rockets, satellites, rovers, telescopes, and spacecraft to study planets, stars, and outer space. These missions help humans understand the universe and Earth’s place in it.\n\n" +
      "Mars missions are especially important because Mars may reveal clues about the history of water, climate, and the possibility of life beyond Earth. Rovers are robotic vehicles that move across the Martian surface, collect samples, take images, and send data back to Earth.\n\n" +
      "Space exploration requires knowledge of physics, engineering, computer science, geology, chemistry, and mathematics. Every spacecraft must survive extreme conditions, travel long distances, and communicate across space.\n\n" +
      "For STEM students, space exploration demonstrates how different scientific fields work together to answer big questions. It also inspires innovation that can lead to technologies useful on Earth.",
  },
  {
    id: 9,
    title: "Genetic Engineering and Biotechnology",
    category: "Biology",
    strand: "STEM",
    difficulty: "Advanced",
    minutes: "10 min read",
    mainIdea:
      "Genetic engineering allows scientists to modify DNA for medicine, agriculture, and research.",
    keyPoints: [
      "DNA contains biological instructions.",
      "Biotechnology can improve medicine and agriculture.",
      "Gene editing can help treat diseases.",
      "Ethical issues must be considered.",
    ],
    vocabulary: ["DNA", "gene", "biotechnology", "mutation", "CRISPR"],
    reflection:
      "What are the benefits and possible risks of modifying genes?",
    article:
      "Genetic engineering is the process of changing the genetic material of an organism. Scientists use biotechnology to study DNA, develop medicines, improve crops, and understand diseases. DNA contains the instructions that determine how living organisms grow and function.\n\n" +
      "One important tool in genetic engineering is CRISPR, which allows scientists to edit genes with high precision. This technology may help treat genetic disorders, improve food production, and support medical research.\n\n" +
      "Biotechnology has many benefits, but it also raises ethical questions. Scientists must consider safety, fairness, environmental effects, and long-term consequences. Genetic changes can affect individuals, families, and ecosystems.\n\n" +
      "For STEM students, genetic engineering connects biology, chemistry, medicine, research methods, and ethics. It is an important field for understanding the future of healthcare and food security.",
  },
  {
    id: 10,
    title: "Mathematics in Real-World Problem Solving",
    category: "Mathematics",
    strand: "STEM",
    difficulty: "Intermediate",
    minutes: "8 min read",
    mainIdea:
      "Mathematics helps solve real-world problems in science, engineering, technology, business, and daily life.",
    keyPoints: [
      "Math is used in measurement, prediction, and design.",
      "Statistics helps analyze data.",
      "Algebra supports problem solving.",
      "Mathematics improves logical thinking.",
    ],
    vocabulary: ["equation", "statistics", "measurement", "model", "variable"],
    reflection:
      "How can mathematics help people make better decisions?",
    article:
      "Mathematics is more than solving numbers in a classroom. It is a tool used to understand patterns, measure objects, analyze data, and solve real-world problems. People use mathematics in budgeting, planning, construction, technology, science, and decision-making.\n\n" +
      "Engineers use mathematics to design buildings, bridges, machines, and systems. Scientists use mathematics to analyze experiments and describe natural laws. Computer scientists use mathematics to create algorithms, encryption, simulations, and artificial intelligence systems.\n\n" +
      "Statistics is especially important in modern society because it helps people interpret data. Data can be used to identify trends, compare results, and make evidence-based decisions.\n\n" +
      "For STEM students, mathematics is a foundation for deeper learning. It develops accuracy, logic, creativity, and problem-solving skills needed in many future careers.",
  },
];

const categories = [
  "All",
  "AI",
  "Cybersecurity",
  "Technology",
  "Engineering",
  "Science",
  "Biology",
  "Chemistry",
  "Physics",
  "Mathematics",
  "Research",
  "Environment",
  "Robotics",
];

export default function LibraryScreen({
  setScreen,
  theme,
  setArticleSummary,
  addToFavorites,
  addToHistory,
  updateReading,
}) {
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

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

  const filteredArticles = academicArticles.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(search.toLowerCase()) ||
      article.mainIdea.toLowerCase().includes(search.toLowerCase()) ||
      article.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || article.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const totalMinutes = academicArticles.reduce((total, item) => {
    const number = parseInt(item.minutes, 10);
    return total + (isNaN(number) ? 0 : number);
  }, 0);

  const openArticle = (article) => {
    setSelectedArticle(article);

    if (setArticleSummary) {
      setArticleSummary(article.article);
    }

    if (updateReading) {
      updateReading();
    }

    if (addToHistory) {
      addToHistory({
        title: article.title,
        summary: article.mainIdea,
        content: article.article,
        link: "",
        type: "STEM Academic Library",
      });
    }
  };

  const saveFavorite = () => {
    if (!selectedArticle) return;

    if (addToFavorites) {
      addToFavorites(selectedArticle);
    }

    Alert.alert("Saved", "STEM article added to favorites.");
  };

  if (selectedArticle) {
    return (
      <View style={[styles.wrapper, { backgroundColor: theme.background }]}>
        <Animated.View
          pointerEvents="none"
          style={[
            styles.glowOne,
            {
              opacity: 0.2,
              transform: [{ scale: pulseAnim }],
            },
          ]}
        />

        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.content}
        >
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            }}
          >
            <Text style={styles.brand}>READSMART ARTICLE</Text>

            <Text style={[styles.articleTitle, { color: theme.text }]}>
              {selectedArticle.title}
            </Text>

            <Text style={styles.articleMeta}>
              {selectedArticle.strand} • {selectedArticle.difficulty} •{" "}
              {selectedArticle.minutes}
            </Text>

            <View
              style={[
                styles.analysisCard,
                { backgroundColor: theme.card, borderColor: theme.border },
              ]}
            >
              <Text style={styles.analysisTitle}>Main Idea</Text>
              <Text style={[styles.analysisText, { color: theme.subtext }]}>
                {selectedArticle.mainIdea}
              </Text>
            </View>

            <View
              style={[
                styles.analysisCard,
                { backgroundColor: theme.card, borderColor: theme.border },
              ]}
            >
              <Text style={styles.analysisTitle}>Important Points</Text>
              {selectedArticle.keyPoints.map((point, index) => (
                <Text
                  key={index}
                  style={[styles.analysisText, { color: theme.subtext }]}
                >
                  • {point}
                </Text>
              ))}
            </View>

            <View
              style={[
                styles.analysisCard,
                { backgroundColor: theme.card, borderColor: theme.border },
              ]}
            >
              <Text style={styles.analysisTitle}>Academic Vocabulary</Text>
              {selectedArticle.vocabulary.map((word, index) => (
                <Text
                  key={index}
                  style={[styles.analysisText, { color: theme.subtext }]}
                >
                  • {word}
                </Text>
              ))}
            </View>

            <View
              style={[
                styles.analysisCard,
                { backgroundColor: theme.card, borderColor: theme.border },
              ]}
            >
              <Text style={styles.analysisTitle}>Reflection Question</Text>
              <Text style={[styles.analysisText, { color: theme.subtext }]}>
                {selectedArticle.reflection}
              </Text>
            </View>

            <View
              style={[
                styles.analysisCard,
                { backgroundColor: theme.card, borderColor: theme.border },
              ]}
            >
              <Text style={styles.analysisTitle}>Full Article</Text>
              <Text style={[styles.articleContent, { color: theme.text }]}>
                {selectedArticle.article}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.quizButton}
              onPress={() => setScreen("assessment")}
            >
              <Text style={styles.buttonText}>Take Quiz Based on This Article</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.favoriteButton} onPress={saveFavorite}>
              <Text style={styles.buttonText}>Save to Favorites</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.backButton}
              onPress={() => setSelectedArticle(null)}
            >
              <Text style={styles.buttonText}>Back to Library</Text>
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

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          <Text style={styles.brand}>READSMART LIBRARY</Text>

          <Text style={[styles.header, { color: theme.text }]}>
            Academic Library
          </Text>

          <Text style={[styles.subtitle, { color: theme.subtext }]}>
            Explore Senior High School STEM articles in Science, Technology,
            Engineering, Mathematics, Research, and Innovation.
          </Text>

          <View style={styles.statsRow}>
            <Animated.View
              style={[styles.statCard, { transform: [{ scale: pulseAnim }] }]}
            >
              <Text style={styles.statNumber}>{academicArticles.length}</Text>
              <Text style={styles.statLabel}>Articles</Text>
            </Animated.View>

            <Animated.View
              style={[styles.statCard, { transform: [{ scale: pulseAnim }] }]}
            >
              <Text style={styles.statNumber}>
                {
                  academicArticles.filter(
                    (item) => item.difficulty === "Advanced"
                  ).length
                }
              </Text>
              <Text style={styles.statLabel}>Advanced</Text>
            </Animated.View>

            <Animated.View
              style={[styles.statCard, { transform: [{ scale: pulseAnim }] }]}
            >
              <Text style={styles.statNumber}>{totalMinutes}</Text>
              <Text style={styles.statLabel}>Minutes</Text>
            </Animated.View>
          </View>

          <View
            style={[
              styles.searchBox,
              { backgroundColor: theme.card, borderColor: theme.border },
            ]}
          >
            <Text style={styles.searchIcon}>🔎</Text>

            <TextInput
              placeholder="Search STEM topics..."
              placeholderTextColor="#94a3b8"
              value={search}
              onChangeText={setSearch}
              style={[styles.searchInput, { color: theme.text }]}
            />
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoryScroll}
          >
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryChip,
                  selectedCategory === category && styles.activeCategoryChip,
                ]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    selectedCategory === category && styles.activeCategoryText,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {filteredArticles.length > 0 && (
            <Animated.View
              style={[
                styles.featuredCard,
                {
                  backgroundColor: theme.card,
                  borderColor: theme.border,
                  transform: [{ translateY: floatAnim }],
                },
              ]}
            >
              <Text style={styles.featuredLabel}>⭐ Featured STEM Topic</Text>

              <Text style={[styles.featuredTitle, { color: theme.text }]}>
                {filteredArticles[0].title}
              </Text>

              <Text style={[styles.featuredText, { color: theme.subtext }]}>
                {filteredArticles[0].mainIdea}
              </Text>

              <TouchableOpacity
                style={styles.featuredButton}
                onPress={() => openArticle(filteredArticles[0])}
              >
                <Text style={styles.buttonText}>Start Reading</Text>
              </TouchableOpacity>
            </Animated.View>
          )}

          {filteredArticles.length === 0 ? (
            <View
              style={[
                styles.emptyCard,
                { backgroundColor: theme.card, borderColor: theme.border },
              ]}
            >
              <Text style={styles.emptyIcon}>🔍</Text>
              <Text style={[styles.emptyTitle, { color: theme.text }]}>
                No Articles Found
              </Text>
              <Text style={[styles.emptyText, { color: theme.subtext }]}>
                Try another keyword or category.
              </Text>
            </View>
          ) : (
            filteredArticles.map((article, index) => (
              <Animated.View
                key={article.id}
                style={{
                  opacity: fadeAnim,
                  transform: [{ translateY: slideAnim }],
                }}
              >
                <TouchableOpacity
                  activeOpacity={0.88}
                  style={[
                    styles.card,
                    { backgroundColor: theme.card, borderColor: theme.border },
                  ]}
                  onPress={() => openArticle(article)}
                >
                  <View style={styles.topRow}>
                    <Text style={styles.strand}>{article.category}</Text>
                    <Text style={styles.minutes}>{article.minutes}</Text>
                  </View>

                  <Text style={[styles.title, { color: theme.text }]}>
                    {article.title}
                  </Text>

                  <Text style={[styles.idea, { color: theme.subtext }]}>
                    {article.mainIdea}
                  </Text>

                  <View style={styles.bottomRow}>
                    <Text style={styles.difficulty}>{article.difficulty}</Text>
                    <Text style={styles.readMore}>Analyze →</Text>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            ))
          )}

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
    fontSize: 36,
    fontWeight: "bold",
  },

  subtitle: {
    fontSize: 16,
    lineHeight: 26,
    marginTop: 10,
    marginBottom: 20,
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
    fontWeight: "bold",
    marginTop: 4,
  },

  searchBox: {
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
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

  categoryScroll: {
    marginBottom: 18,
  },

  categoryChip: {
    backgroundColor: "#1e293b",
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 18,
    marginRight: 9,
  },

  activeCategoryChip: {
    backgroundColor: "#2563eb",
  },

  categoryText: {
    color: "#cbd5e1",
    fontWeight: "bold",
    fontSize: 12,
  },

  activeCategoryText: {
    color: "#ffffff",
  },

  featuredCard: {
    borderWidth: 1,
    borderRadius: 26,
    padding: 20,
    marginBottom: 18,
  },

  featuredLabel: {
    color: "#facc15",
    fontWeight: "bold",
    marginBottom: 8,
  },

  featuredTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },

  featuredText: {
    lineHeight: 24,
    marginBottom: 14,
  },

  featuredButton: {
    backgroundColor: "#2563eb",
    padding: 15,
    borderRadius: 16,
  },

  emptyCard: {
    borderWidth: 1,
    padding: 24,
    borderRadius: 24,
    alignItems: "center",
    marginBottom: 20,
  },

  emptyIcon: {
    fontSize: 42,
    marginBottom: 10,
  },

  emptyTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },

  emptyText: {
    textAlign: "center",
    lineHeight: 24,
  },

  card: {
    borderWidth: 1,
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  strand: {
    backgroundColor: "#2563eb",
    color: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
    fontWeight: "bold",
    overflow: "hidden",
  },

  minutes: {
    color: "#94a3b8",
    fontWeight: "bold",
  },

  title: {
    fontSize: 21,
    fontWeight: "bold",
    marginBottom: 12,
  },

  idea: {
    lineHeight: 24,
    marginBottom: 15,
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  difficulty: {
    color: "#f59e0b",
    fontWeight: "bold",
  },

  readMore: {
    color: "#60a5fa",
    fontWeight: "bold",
    fontSize: 16,
  },

  articleTitle: {
    fontSize: 32,
    fontWeight: "bold",
    marginTop: 55,
    marginBottom: 10,
  },

  articleMeta: {
    color: "#60a5fa",
    marginBottom: 20,
    fontWeight: "bold",
  },

  analysisCard: {
    borderWidth: 1,
    borderRadius: 22,
    padding: 18,
    marginBottom: 16,
  },

  analysisTitle: {
    color: "#60a5fa",
    fontSize: 21,
    fontWeight: "bold",
    marginBottom: 12,
  },

  analysisText: {
    lineHeight: 28,
    fontSize: 15,
  },

  articleContent: {
    lineHeight: 31,
    fontSize: 16,
  },

  quizButton: {
    backgroundColor: "#7c3aed",
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
  },

  favoriteButton: {
    backgroundColor: "#2563eb",
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
  },

  backButton: {
    backgroundColor: "#64748b",
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
  },

  dashboardButton: {
    backgroundColor: "#ef4444",
    padding: 18,
    borderRadius: 18,
    marginBottom: 45,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});