import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const CounterApp = () => {
  
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.counterText}>Counters: {count}</Text>
      <View style={styles.buttonContainer}>
        <Button title="Increments" onPress={() => setCount(count + 1)} />
        <Button title="Decrements" onPress={() => setCount(count - 1)} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  counterText:  {
    justifyContent: '',
  }
  
});

export default CounterApp;
