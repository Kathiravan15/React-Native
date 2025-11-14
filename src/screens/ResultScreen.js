import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';

export default function ResultScreen({ route, navigation }) {
  const { score = 0, total = 0 } = route.params || {};

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.7)).current;
  const scoreAnim = useRef(new Animated.Value(0)).current;

  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    // Fade + scale card animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        tension: 100,
        useNativeDriver: true,
      }),
    ]).start();

    // Score counter animation
    scoreAnim.addListener(({ value }) => {
      setDisplayScore(Math.floor(value));
    });

    Animated.timing(scoreAnim, {
      toValue: score,
      duration: 800,
      useNativeDriver: false,
    }).start();

    return () => scoreAnim.removeAllListeners();
  }, []);

  const onRestart = () => {
    navigation.replace('Home');
  };

  const percentage = Math.round((score / total) * 100);

  return (
    <View style={styles.container}>
      {/* Animated Card */}
      <Animated.View
        style={[
          styles.card,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <Text style={styles.title}>Your Result</Text>

        {/* Animated Score Bubble */}
        <View style={styles.scoreBubble}>
          <Text style={styles.scoreBubbleText}>{displayScore}</Text>
        </View>

        <Text style={styles.totalText}>out of {total}</Text>

        <Text style={styles.percentageText}>{percentage}% correct</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={onRestart}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Restart Quiz</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  card: {
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 20,
    width: '90%',
    alignItems: 'center',
    elevation: 8,

    shadowColor: '#6A5AE0',
    shadowOpacity: 0.25,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
  },

  title: {
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 20,
    color: '#3E3EFF',
  },

  scoreBubble: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#6A5AE0',
    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: '#6A5AE0',
    shadowOpacity: 0.4,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 6 },

    marginBottom: 12,
  },

  scoreBubbleText: {
    fontSize: 48,
    fontWeight: '900',
    color: '#fff',
  },

  totalText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#555',
  },

  percentageText: {
    marginTop: 12,
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
  },

  button: {
    marginTop: 25,
    backgroundColor: '#4B7BEC',
    paddingVertical: 14,
    paddingHorizontal: 25,
    borderRadius: 10,
    width: '70%',
    alignItems: 'center',

    shadowColor: '#4B7BEC',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 5 },
  },

  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 17,
  },
});
