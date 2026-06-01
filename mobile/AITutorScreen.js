// @ts-nocheck
import { useState } from "react";

import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";

export default function AITutorScreen({
  theme,
  setScreen,
}) {
  const [message, setMessage] =
    useState("");

  const [messages, setMessages] =
    useState([
      {
        role: "bot",
        text: "Hello! I am your AI Tutor. Ask me about summaries, main ideas, vocabulary, essays, or reading comprehension.",
      },
    ]);

  const getBotReply = (text) => {
    const q = text.toLowerCase();

    if (
      q.includes("main idea")
    ) {
      return "The main idea is the most important point or message of the passage.";
    }

    if (
      q.includes("summary")
    ) {
      return "A summary should contain the central idea and important supporting details only.";
    }

    if (
      q.includes("essay")
    ) {
      return "A good essay contains an introduction, body paragraphs with supporting details, and a conclusion.";
    }

    if (
      q.includes("vocabulary")
    ) {
      return "Use context clues around the word to determine its meaning.";
    }

    return "Try identifying the topic, supporting details, and conclusion of the text.";
  };

  const sendMessage = () => {
    if (!message.trim())
      return;

    const userMessage = {
      role: "user",
      text: message,
    };

    const botMessage = {
      role: "bot",
      text: getBotReply(
        message
      ),
    };

    setMessages([
      ...messages,
      userMessage,
      botMessage,
    ]);

    setMessage("");
  };

  return (
    <KeyboardAvoidingView
      style={[
        styles.container,
        {
          backgroundColor:
            theme.background,
        },
      ]}
      behavior={
        Platform.OS ===
        "ios"
          ? "padding"
          : "height"
      }
      keyboardVerticalOffset={
        Platform.OS ===
        "ios"
          ? 90
          : 0
      }
    >
      <View
        style={styles.header}
      >
        <TouchableOpacity
          onPress={() =>
            setScreen(
              "student"
            )
          }
        >
          <Text
            style={
              styles.backButton
            }
          >
            ←
          </Text>
        </TouchableOpacity>

        <View>
          <Text
            style={[
              styles.title,
              {
                color:
                  theme.text,
              },
            ]}
          >
            AI Tutor
          </Text>

          <Text
            style={[
              styles.subtitle,
              {
                color:
                  theme.subtext,
              },
            ]}
          >
            Academic Assistant
          </Text>
        </View>
      </View>

      <ScrollView
        style={
          styles.chatArea
        }
        contentContainerStyle={{
          paddingBottom: 20,
        }}
        keyboardShouldPersistTaps="handled"
      >
        {messages.map(
          (
            item,
            index
          ) => (
            <View
              key={index}
              style={[
                styles.messageBubble,
                item.role ===
                "user"
                  ? styles.userBubble
                  : styles.botBubble,
              ]}
            >
              <Text
                style={
                  styles.messageText
                }
              >
                {item.text}
              </Text>
            </View>
          )
        )}
      </ScrollView>

      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor:
              theme.card,

            borderColor:
              theme.border,
          },
        ]}
      >
        <TextInput
          placeholder="Ask something..."
          placeholderTextColor="#94a3b8"
          value={message}
          onChangeText={
            setMessage
          }
          multiline
          style={[
            styles.input,
            {
              color:
                theme.text,

              backgroundColor:
                theme.input,
            },
          ]}
        />

        <TouchableOpacity
          style={
            styles.sendButton
          }
          onPress={
            sendMessage
          }
        >
          <Text
            style={
              styles.sendText
            }
          >
            ➤
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
    },

    header: {
      marginTop: 55,
      paddingHorizontal: 22,
      paddingBottom: 18,
      flexDirection: "row",
      alignItems: "center",
    },

    backButton: {
      fontSize: 34,
      color: "#2563eb",
      marginRight: 16,
      fontWeight: "bold",
    },

    title: {
      fontSize: 28,
      fontWeight: "bold",
    },

    subtitle: {
      marginTop: 4,
      fontSize: 13,
    },

    chatArea: {
      flex: 1,
      paddingHorizontal: 18,
    },

    messageBubble: {
      maxWidth: "82%",
      padding: 15,
      borderRadius: 20,
      marginBottom: 12,
    },

    userBubble: {
      backgroundColor:
        "#2563eb",
      alignSelf: "flex-end",
      borderBottomRightRadius: 6,
    },

    botBubble: {
      backgroundColor:
        "#1e293b",
      alignSelf: "flex-start",
      borderBottomLeftRadius: 6,
    },

    messageText: {
      color: "#ffffff",
      fontSize: 14,
      lineHeight: 22,
    },

    inputContainer: {
      borderTopWidth: 1,
      padding: 16,
      flexDirection: "row",
      alignItems: "flex-end",
    },

    input: {
      flex: 1,
      minHeight: 52,
      maxHeight: 120,
      borderRadius: 18,
      paddingHorizontal: 16,
      paddingTop: 14,
      paddingBottom: 14,
      fontSize: 14,
      marginRight: 12,
    },

    sendButton: {
      width: 52,
      height: 52,
      borderRadius: 26,
      backgroundColor:
        "#2563eb",
      justifyContent:
        "center",
      alignItems: "center",
    },

    sendText: {
      color: "#fff",
      fontSize: 22,
      fontWeight: "bold",
    },
  });