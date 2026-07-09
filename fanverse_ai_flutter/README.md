# FanVerse AI ⚽🏆
### Premium World Cup 2026 Fan Companion App with Gemini AI

FanVerse AI is a production-ready, highly polished, modular mobile and web application engineered in **Flutter** & **Dart**. It provides an elite experience for FIFA World Cup 2026 fans traveling across the United States, Canada, and Mexico.

This repository uses clean **MVVM (Model-View-ViewModel)** architecture paired with state-of-the-art AI engines, real-time Firebase syncing, and Google Maps Navigation.

---

## 🚀 Key Features

*   **🤖 Gemini AI Chat Assistant**: Expert real-time multilingual helper answering transit questions, group-stage details, parking maps, and general football trivia.
*   **📅 Dynamic Match Schedule & Live Dashboard**: Search, filter, and track live scores.
*   **❤️ Personalized Fan Dashboard**: Select your favorite country to unlock matches played, live goals alerts, and specific next-match counts.
*   **🏟️ Stadium Maps Explorer**: Comprehensive guide to all 16 official host stadiums with single-tap Google Maps/Apple Maps directions routing.
*   **✈️ AI Travel Planner**: Interactive form taking budget levels, length of stay, and focus topics (transit, shopping, stadium visits) to render bespoke daily itineraries.
*   **🎨 AI Fan Studio**: Match-day apparel, facepaint patterns, and outfit concepts generated instantly.
*   **📰 Live World Cup News Feed**: Up-to-the-minute reports on qualifications, ticket sales, and transport expansions.

---

## 🛠️ Technology Stack & Dependencies

*   **Frontend Core**: [Flutter SDK](https://flutter.dev) (v3.0.0+) with full Material 3 custom dark themes.
*   **State Management**: `provider` for separation of concerns and dynamic UI updates.
*   **AI Service Layer**: `google_generative_ai` (Official modern Google GenAI SDK).
*   **Real-time Database**: `cloud_firestore` & `firebase_core`.
*   **Navigation & Maps**: `google_maps_flutter` & `url_launcher` for mapping routing.
*   **Utilities**: `intl`, `uuid`, and `http` for custom API requests.

---

## 📂 Project Directory Structure

The project has been organized following strictly modular, domain-driven clean MVVM architecture:

```
lib/
├── config/
│   └── app_config.dart          # Environment variables & constants
├── models/
│   ├── chat_message.dart        # Chat state data structure
│   ├── match_model.dart         # Scoreboards & schedules data
│   ├── stadium_model.dart       # Locations & details structure
│   └── travel_plan.dart         # Itinerary planners formats
├── services/
│   ├── firebase_service.dart    # Cloud Firestore integrations & offline mock fallbacks
│   └── gemini_service.dart      # Gemini Generative AI SDK connection wrapper
├── viewmodels/
│   ├── chat_viewmodel.dart      # Conversational assistant state engine
│   ├── matches_viewmodel.dart   # Dashboard statistics & favorite team filtering
│   └── travel_viewmodel.dart    # Itinerary creation handlers
├── screens/
│   ├── dashboard_screen.dart    # Countdown & favorite team live hub
│   ├── chat_screen.dart         # Chat interface with auto-scrolling
│   ├── schedule_screen.dart     # Matches list & live status tags
│   ├── stadium_screen.dart      # Interactive stadium profiles
│   ├── travel_screen.dart       # Daily itinerary form builder
│   ├── studio_screen.dart       # Facepaint & fashion idea generator
│   ├── news_screen.dart         # Media news desk feeds
│   └── navigation_container.dart# State-retained bottom tab bar controller
├── theme/
│   └── app_theme.dart           # Custom Pitch Black UI style with neon accents
└── main.dart                    # Widgets & Provider tree initialization
```

---

## ⚙️ Set Up & Installation Instructions

Follow these clear steps to build and boot FanVerse AI on your target device or local browser:

### 1. Prerequisites
Ensure you have the latest stable version of Flutter SDK installed:
```bash
flutter doctor
```

### 2. Clone the Repository
```bash
git clone https://github.com/yourusername/fanverse_ai.git
cd fanverse_ai
```

### 3. Install Dependencies
```bash
flutter pub get
```

### 4. Provide Environment API Keys
FanVerse AI reads API keys securely using Dart Compile Defines. Launch the application specifying your custom key definitions:

```bash
flutter run \
  --dart-define=GEMINI_API_KEY="YOUR_GEMINI_KEY" \
  --dart-define=GOOGLE_MAPS_API_KEY="YOUR_MAPS_KEY"
```

*   **Get a Gemini API Key**: Visit the official [Google AI Studio](https://aistudio.google.com/) portal to generate a key instantly.
*   **Resilient Fallback Mode**: If launched without specifying keys, the app automatically transitions to a custom local mock data handler—keeping 100% of the visual styling and UI buttons fully functional!

### 5. Firebase Connection Setup (Optional)
To activate cloud database synchronization:
1. Register a new web/mobile project at the [Firebase Console](https://console.firebase.google.com/).
2. Run `flutterfire configure` to generate standard `firebase_options.dart` config.
3. Enable **Cloud Firestore** and seed standard collections for `matches` and `stadiums` (matching the fields in `/lib/models/`).

---

## 📝 Architecture & Best Practices Adhered To

*   **Resilience & Offline Handling**: All services check network and environment variables first. In their absence, mock datasets automatically hydrate the views so users never see broken screens.
*   **Material 3 Pitch Black UI Theme**: Engineered custom Material 3 cards, transparent action bars, custom chips, and bright accents resembling an elite modern football arena visual identity.
*   **Auto-Scroll Conversational UX**: The AI Chat screen dynamically animates the viewport to focus on incoming AI responses.

---

## 📄 License
This project is open-sourced under the [MIT License](LICENSE). 

Designed with passion for World Cup 2026 fans. ⚽🌎🏆
