import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { useState, useEffect } from 'react';
import {
  ExpoSpeechRecognitionModule,
  useSpeechRecognitionEvent,
} from "expo-speech-recognition";
import * as Speech from 'expo-speech';

export default function App() {
  const [backgroundColor, setBackgroundColor] = useState('#FFFFFF');
  const [isListening, setIsListening] = useState(false);
  const [recognizedText, setRecognizedText] = useState('');
  const [permissionGranted, setPermissionGranted] = useState(false);

  // Color mapping - maps spoken color names to hex values
  const colorMap = {
    'red': '#FF0000',
    'blue': '#0000FF',
    'green': '#00FF00',
    'yellow': '#FFFF00',
    'orange': '#FFA500',
    'purple': '#800080',
    'pink': '#FFC0CB',
    'brown': '#A52A2A',
    'black': '#000000',
    'white': '#FFFFFF',
    'gray': '#808080',
    'grey': '#808080',
    'cyan': '#00FFFF',
    'magenta': '#FF00FF',
    'lime': '#00FF00',
    'navy': '#000080',
    'teal': '#008080',
    'violet': '#EE82EE',
    'indigo': '#4B0082',
    'gold': '#FFD700',
    'silver': '#C0C0C0',
    'maroon': '#800000',
    'olive': '#808000',
    'aqua': '#00FFFF',
  };

  // Request permissions on mount
  useEffect(() => {
    requestPermissions();
  }, []);

  const requestPermissions = async () => {
    try {
      const result = await ExpoSpeechRecognitionModule.requestPermissionsAsync();
      if (result.granted) {
        setPermissionGranted(true);
      } else {
        Alert.alert('Permission Denied', 'Please enable microphone permissions to use voice commands.');
      }
    } catch (error) {
      console.error('Error requesting permissions:', error);
    }
  };

  // Listen for speech recognition events
  useSpeechRecognitionEvent("start", () => {
    setIsListening(true);
  });

  useSpeechRecognitionEvent("end", () => {
    setIsListening(false);
  });

  useSpeechRecognitionEvent("result", (event) => {
    const transcript = event.results[0]?.transcript?.toLowerCase() || '';
    setRecognizedText(transcript);
    
    for (const [colorName, colorValue] of Object.entries(colorMap)) {
      if (transcript.includes(colorName)) {
        setBackgroundColor(colorValue);
        Speech.speak(`Here is the ${colorName} screen`, {
          language: 'en-US',
          pitch: 1.0,
          rate: 1.0,
        });
        break;
      }
    }
  });

  useSpeechRecognitionEvent("error", (event) => {
    console.error('Speech recognition error:', event.error);
    setIsListening(false);
  });

  const startListening = async () => {
    if (!permissionGranted) {
      await requestPermissions();
      return;
    }

    try {
      await ExpoSpeechRecognitionModule.start({
        lang: "en-US",
        interimResults: true,
        maxAlternatives: 1,
        continuous: false,
        requiresOnDeviceRecognition: false,
        addsPunctuation: false,
        contextualStrings: Object.keys(colorMap),
      });
    } catch (error) {
      console.error('Error starting speech recognition:', error);
      Alert.alert('Error', 'Failed to start voice recognition. Please try again.');
    }
  };

  const stopListening = async () => {
    try {
      await ExpoSpeechRecognitionModule.stop();
    } catch (error) {
      console.error('Error stopping speech recognition:', error);
    }
  };

  // Determine if text should be light or dark based on background
  const getTextColor = () => {
    const hex = backgroundColor.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 128 ? '#000000' : '#FFFFFF';
  };

  const textColor = getTextColor();

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <StatusBar style={textColor === '#FFFFFF' ? 'light' : 'dark'} />
      
      <Text style={[styles.title, { color: textColor }]}>
        I Hear You! 🎤
      </Text>
      
      <Text style={[styles.instruction, { color: textColor }]}>
        Say a color name to change the background
      </Text>

      {recognizedText ? (
        <Text style={[styles.recognizedText, { color: textColor }]}>
          You said: "{recognizedText}"
        </Text>
      ) : null}

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[
            styles.button,
            isListening && styles.buttonListening,
            { borderColor: textColor }
          ]}
          onPress={isListening ? stopListening : startListening}
        >
          <Text style={[styles.buttonText, { color: textColor }]}>
            {isListening ? '🔴 Listening...' : '🎤 Start Listening'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.colorGrid}>
        <Text style={[styles.availableColors, { color: textColor }]}>
          Available colors:
        </Text>
        <View style={styles.colorList}>
          {Object.keys(colorMap).slice(0, 12).map((color, index) => (
            <Text key={index} style={[styles.colorName, { color: textColor }]}>
              • {color}
            </Text>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  instruction: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center',
  },
  recognizedText: {
    fontSize: 16,
    marginBottom: 30,
    fontStyle: 'italic',
  },
  buttonContainer: {
    marginVertical: 30,
  },
  button: {
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    borderWidth: 2,
  },
  buttonListening: {
    opacity: 0.8,
  },
  buttonText: {
    fontSize: 20,
    fontWeight: '600',
  },
  colorGrid: {
    marginTop: 40,
    alignItems: 'center',
  },
  availableColors: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  colorList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    maxWidth: 300,
  },
  colorName: {
    fontSize: 14,
    marginHorizontal: 8,
    marginVertical: 2,
  },
});
