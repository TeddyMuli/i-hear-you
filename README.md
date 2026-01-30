# I Hear You - Voice-Controlled Color App 🎤

A React Native app that listens to your voice and changes the screen background color based on what you say!

## Features

- 🎤 Voice recognition using Expo Speech Recognition
- 🎨 Supports 24+ colors (red, blue, green, yellow, orange, purple, pink, etc.)
- 🌓 Automatic text color adjustment for readability
- 📱 Works on both Android and iOS
- 🔴 Real-time listening indicator

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the app:
   ```bash
   # For Android
   npm run android
   
   # For iOS (requires macOS)
   npm run ios
   
   # For web (limited speech recognition support)
   npm run web
   ```

## How to Use

1. **Grant Permissions**: When you first launch the app, grant microphone permissions
2. **Tap "Start Listening"**: Press the microphone button to start voice recognition
3. **Say a Color**: Simply say the name of a color (e.g., "blue", "red", "green")
4. **Watch it Change**: The screen background will instantly change to that color!

## Supported Colors

- **Basic**: red, blue, green, yellow, orange, purple, pink, brown, black, white
- **Extended**: gray/grey, cyan, magenta, lime, navy, teal, violet, indigo
- **Metallic**: gold, silver
- **Others**: maroon, olive, aqua

## Technical Details

- Built with **Expo** and **React Native**
- Uses **expo-speech-recognition** for voice input
- Continuous listening mode for real-time color detection
- Intelligent text color contrast for accessibility

## Tips

- Speak clearly and wait for the listening indicator
- You can say phrases like "make it blue" or "turn it red" - the app will detect the color
- Try different color names to see the full spectrum!

## Requirements

- Node.js and npm
- Expo CLI
- Android/iOS device or emulator with microphone support
- Microphone permissions enabled

## Troubleshooting

- **Microphone not working**: Make sure you've granted microphone permissions in your device settings
- **Colors not changing**: Ensure you're speaking clearly and saying a supported color name
- **App won't start**: Run `npm install` to ensure all dependencies are installed

Enjoy changing colors with your voice! 🌈
