# Pokédex - React Native Tutorial

A modern mobile Pokédex application built with React Native and Expo, featuring a beautiful UI with type-based gradient colors and smooth navigation.

## 📱 Features

- **Browse Pokémon**: View a scrollable list of Pokémon fetched from the PokéAPI
- **Type-Based Gradients**: Each Pokémon is displayed with a color gradient matching its type
- **Detailed View**: Tap on any Pokémon to see detailed information in a card-style bottom sheet
- **Responsive Design**: Optimized for both iOS and Android platforms
- **Modern Stack Navigation**: Smooth transitions between screens using Expo Router
- **TypeScript Support**: Fully typed application for better development experience
- **Cross-Platform**: Works seamlessly on iOS, Android, and Web

## 🛠️ Tech Stack

- **Framework**: [React Native](https://reactnative.dev/)
- **Expo**: ~55.0.17
- **Navigation**: Expo Router with React Navigation
- **Language**: TypeScript 5.9
- **Styling**: React Native StyleSheet with Linear Gradients
- **Data Source**: [PokéAPI](https://pokeapi.co/)
- **Animations**: React Native Reanimated, Gesture Handler

### Key Dependencies

```json
{
  "react": "19.2.0",
  "react-native": "0.83.6",
  "expo-router": "~55.0.13",
  "expo-linear-gradient": "~55.0.13",
  "expo-glass-effect": "~55.0.10",
  "@react-navigation/native": "^7.1.33",
  "@react-navigation/bottom-tabs": "^7.15.5"
}
```

## 📁 Project Structure

```
pokedex/
├── src/
│   └── app/
│       ├── _layout.tsx          # Root layout with Stack navigation
│       ├── index.tsx             # Home screen - Pokémon list
│       └── details.tsx           # Detail screen - Pokémon information
├── assets/
│   ├── expo.icon/                # iOS app icon assets
│   └── images/                   # Image assets (icons, splash screen)
├── app.json                       # Expo configuration
├── package.json                   # Dependencies and scripts
├── tsconfig.json                  # TypeScript configuration
└── README.md                      # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (recommended v16 or higher)
- npm or yarn
- Expo CLI (optional, but recommended)

### Installation

1. **Clone the repository** (if applicable)

   ```bash
   git clone <repository-url>
   cd pokedex
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

   Or use specific platform commands:

   ```bash
   npm run android    # Start on Android
   npm run ios        # Start on iOS
   npm run web        # Start on Web
   ```

### Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Start on Android emulator/device
- `npm run ios` - Start on iOS simulator/device
- `npm run web` - Start on web browser
- `npm run lint` - Run ESLint for code quality
- `npm run reset-project` - Reset project to initial state

## 🎨 Features Breakdown

### Home Screen (`index.tsx`)

- Fetches list of Pokémon from PokéAPI
- Displays each Pokémon with:
  - Name and image
  - Type-specific gradient background color
  - Type badges
  - Tap to navigate to details
- Smooth scrolling with React Native ScrollView

### Details Screen (`details.tsx`)

- Displays when a Pokémon is selected
- Shows detailed Pokémon information:
  - Name and official image
  - Type information
  - Stats (HP, Attack, Defense, Speed, etc.)
  - Evolution chain (if available)
- Presented as a bottom sheet with customizable detents

### Navigation (`_layout.tsx`)

- Stack navigation using Expo Router
- Home screen as the main entry point
- Details screen with:
  - Minimal back button
  - Card presentation style
  - Bottom sheet detents (30% and 70% height)
  - Grabber indicator

## 🎯 Type Color Mapping

The app includes gradient colors for all Pokémon types:

| Type                 | Gradient                   |
| -------------------- | -------------------------- |
| Normal               | Gray (#A8A77A → #C6C6A7)   |
| Fire                 | Orange (#EE8130 → #F5AC78) |
| Water                | Blue (#6390F0 → #9DB7F5)   |
| Electric             | Yellow (#F7D02C → #FAE078) |
| Grass                | Green (#7AC74C → #A7DB8D)  |
| And 13 more types... | ...                        |

## 📡 API Integration

The app uses the **PokéAPI** for fetching Pokémon data:

- **Base URL**: `https://pokeapi.co/api/v2/`
- **Endpoints Used**:
  - `/pokemon/` - List and details of Pokémon
  - Includes sprite images, types, stats, and more

## 🔧 Configuration

### TypeScript

- Strict mode enabled
- Path resolution configured
- Global type definitions in `expo-env.d.ts`

### Expo Configuration (`app.json`)

- Orientation: Portrait
- Theme: Automatic (follows system settings)
- Splash Screen: Custom blue (#208AEF)
- Adaptive Icons: Configured for Android
- React Compiler: Enabled for performance optimization

## 📱 Supported Platforms

- ✅ iOS 14+
- ✅ Android 6+
- ✅ Web (browser)

## 🐛 Troubleshooting

### App not starting?

```bash
npm install
npm start
```

### Clear cache and reinstall

```bash
npm run reset-project
```

### Compilation errors?

Ensure TypeScript is up to date:

```bash
npm install
```

## 📚 Learning Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [Expo Router Documentation](https://docs.expo.dev/routing/introduction/)
- [PokéAPI Documentation](https://pokeapi.co/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 🤝 Contributing

Feel free to fork and submit pull requests for any improvements or bug fixes.

## 📄 License

This project is open source and available under the MIT License.

---

**Happy Pokémon hunting! 🎮**
