import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';

export default function HomeScreen({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideTitle = useRef(new Animated.Value(-50)).current;
  const slideSubtitle = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      // Fade screen
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),

      // Title slide from top
      Animated.spring(slideTitle, {
        toValue: 0,
        speed: 1,
        bounciness: 18,
        useNativeDriver: true,
      }),

      // Subtitle slide from bottom
      Animated.spring(slideSubtitle, {
        toValue: 0,
        speed: 1,
        bounciness: 18,
        useNativeDriver: true,
      }),

      // Button glow animation (infinite loop)
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnim, {
            toValue: 1,
            duration: 1500,
            useNativeDriver: false,
          }),
          Animated.timing(glowAnim, {
            toValue: 0,
            duration: 1500,
            useNativeDriver: false,
          })
        ])
      )
    ]).start();
  }, []);

  // Button press scale
  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.88,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start(() => navigation.navigate('Quiz'));
  };

  const glowShadow = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [8, 20],
  });

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      
      <Animated.Text style={[styles.title, { transform: [{ translateY: slideTitle }] }]}>
        Welcome to the Quiz App
      </Animated.Text>

      <Animated.Text style={[styles.subtitle, { transform: [{ translateY: slideSubtitle }] }]}>
        Test your basic knowledge.
      </Animated.Text>

      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <TouchableOpacity
          style={[styles.button, { shadowRadius: glowShadow }]}
          activeOpacity={0.8}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
        >
          <Text style={styles.buttonText}>Start Quiz</Text>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,

    // Gradient background (simulated)
    backgroundColor: 'linear-gradient(180deg, #C9D6FF, #E2E2E2)',
    backgroundColor: '#DDE3FF',
  },

  title: {
    fontSize: 34,
    fontWeight: '900',
    marginBottom: 8,
    color: '#1A1AFF',

    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 8,
  },

  subtitle: {
    fontSize: 18,
    color: '#4A4A7A',
    marginBottom: 50,
  },

  button: {
    backgroundColor: '#6A5AE0',
    paddingVertical: 16,
    paddingHorizontal: 30,
    borderRadius: 14,
    width: 220,
    alignItems: 'center',

    shadowColor: '#6A5AE0',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.7,
    elevation: 12,
  },

  buttonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
});

