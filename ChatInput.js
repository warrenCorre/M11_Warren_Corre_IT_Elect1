import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const ChatInput = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const handleSend = () => {
    if (message.trim() === "") return;
    setMessages((prev) => [...prev, message]);
    setMessage("");
  };

  return (
    <View style={styles.wrapper}>
      {}
      <FlatList
        data={messages}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.messageBubble}>
            <Text style={styles.messageText}>{item}</Text>
          </View>
        )}
        contentContainerStyle={{ flexGrow: 1, justifyContent: "flex-end" }}
      />

      {}
      <View style={styles.container}>
        <TextInput
          style={styles.input}
          placeholder="Aa"
          value={message}
          onChangeText={setMessage}
          onSubmitEditing={handleSend}
        />
        <TouchableOpacity style={styles.button} onPress={handleSend}>
          <Ionicons name="send" size={20} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 10,
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    borderRadius: 25,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginTop: 10,
    marginBottom: 40,
  },
  input: {
    flex: 1,
    paddingHorizontal: 10,
    fontSize: 14,
  },
  button: {
    backgroundColor: "#1877F2",
    padding: 10,
    borderRadius: 20,
  },
  messageBubble: {
    alignSelf: "flex-end",
    backgroundColor: "#1877F2",
    padding: 10,
    borderRadius: 15,
    marginVertical: 3,
    maxWidth: "70%",
  },
  messageText: {
    color: "white",
    fontSize: 14,
  },
});

export default ChatInput;