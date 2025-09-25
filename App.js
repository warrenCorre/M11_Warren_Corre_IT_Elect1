import CounterApp from './CounterApp';
import ColorChangerApp from './ColorChangerApp';
import React from "react";
import { View, StyleSheet } from "react-native";
import ColorChangerApp from "./ColorChangerApp";
import CounterApp from "./CounterApp";

export default function App() {
  return (
    <>
      <ColorChangerApp />
      <CounterApp />

    </>
    /*<View style={styles.container}>
      /*{}
    /*  <View style={styles.commentSection}>
       /* <Comment />
     /* </View>
     
    
      /*{}
     /* <View style={styles.chatSection}>
      /*  <ChatInput />
     /* </View>
   /* </View>
  );
}

/*const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  commentSection: {
    flex: 1, 
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  chatSection: {
    flex: 1, 
  },
});