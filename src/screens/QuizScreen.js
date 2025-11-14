import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Animated,
  Platform,
  UIManager,
  LayoutAnimation,
} from 'react-native';
import questionsBank from '../data/questions';

// Enable Android LayoutAnimation
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function QuizScreen({ navigation }) {
  const [questions] = useState(questionsBank);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [score, setScore] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;
  const optionAnim = useRef(
    questionsBank.map(() => new Animated.Value(0))
  ).current;
  const buttonScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    animateQuestion();
  }, [currentIndex]);

  const animateQuestion = () => {
    fadeAnim.setValue(0);
    slideAnim.setValue(20);
    optionAnim.forEach(a => a.setValue(0));

    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 350,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 350,
        useNativeDriver: true,
      }),
    ]).start(() => animateOptions());
  };

  const animateOptions = () => {
    const animations = currentQ.options.map((_, i) =>
      Animated.timing(optionAnim[i], {
        toValue: 1,
        duration: 250,
        delay: i * 90,
        useNativeDriver: true,
      })
    );
    Animated.stagger(70, animations).start();
  };

  const animateButton = () => {
    Animated.sequence([
      Animated.timing(buttonScale, { toValue: 0.94, duration: 90, useNativeDriver: true }),
      Animated.spring(buttonScale, { toValue: 1, useNativeDriver: true }),
    ]).start();
  };

  const currentQ = questions[currentIndex];

  const onSelect = (index) => {
    if (showAnswer) return;

    LayoutAnimation.easeInEaseOut();
    setSelectedIndex(index);
    setShowAnswer(true);

    if (index === currentQ.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const onNext = () => {
    animateButton();

    if (!showAnswer) {
      Alert.alert('Select an answer', 'Please choose an option.');
      return;
    }

    if (currentIndex + 1 < questions.length) {
      LayoutAnimation.easeInEaseOut();
      setCurrentIndex(prev => prev + 1);
      setSelectedIndex(null);
      setShowAnswer(false);
    } else {
      navigation.replace('Result', { score, total: questions.length });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.progress}>
        Question {currentIndex + 1} / {questions.length}
      </Text>

      <Animated.View
        style={[
          styles.card,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <Text style={styles.questionText}>{currentQ.question}</Text>

        {currentQ.options.map((opt, idx) => {
          const isSelected = selectedIndex === idx;
          const isCorrect = currentQ.correctIndex === idx;

          let optionStyle = [styles.option];

          if (showAnswer && isCorrect) optionStyle.push(styles.correctOption);
          else if (isSelected && showAnswer && !isCorrect)
            optionStyle.push(styles.wrongOption);
          else if (isSelected) optionStyle.push(styles.selectedOption);

          return (
            <Animated.View
              key={idx}
              style={{
                opacity: optionAnim[idx],
                transform: [
                  {
                    translateY: optionAnim[idx].interpolate({
                      inputRange: [0, 1],
                      outputRange: [20, 0],
                    }),
                  },
                ],
              }}
            >
              <TouchableOpacity
                style={optionStyle}
                onPress={() => onSelect(idx)}
                activeOpacity={0.8}
              >
                <Text style={styles.optionText}>{opt}</Text>
              </TouchableOpacity>
            </Animated.View>
          );
        })}

        <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
          <TouchableOpacity style={styles.nextButton} onPress={onNext}>
            <Text style={styles.nextButtonText}>
              {currentIndex + 1 === questions.length ? 'See Result' : 'Next'}
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>

      <Text style={styles.score}>Score: {score}</Text>
    </View>
  );
}

// =========================
//        STYLES
// =========================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#EEF3FF',
  },

  progress: {
    textAlign: 'center',
    marginBottom: 12,
    fontSize: 16,
    fontWeight: '700',
    color: '#3A3A3A',
  },

  card: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 14,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },

  questionText: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
    color: '#222',
  },

  option: {
    padding: 14,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#dcdcdc',
    marginBottom: 12,
    backgroundColor: '#fff',
  },

  selectedOption: {
    borderColor: '#4B7BEC',
    backgroundColor: '#E7EEFF',
  },

  correctOption: {
    borderColor: '#28a745',
    backgroundColor: '#E9F8EF',
  },

  wrongOption: {
    borderColor: '#e74c3c',
    backgroundColor: '#FDEAEA',
  },

  optionText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },

  nextButton: {
    backgroundColor: '#4B7BEC',
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 15,
    alignItems: 'center',
  },

  nextButtonText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 17,
  },

  score: {
    marginTop: 18,
    textAlign: 'center',
    color: '#666',
    fontSize: 16,
    fontWeight: '700',
  },
});
