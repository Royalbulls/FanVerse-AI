/// Application configuration and environment constants.
/// Setup variables using Dart Define `--dart-define=GEMINI_API_KEY=YOUR_KEY`
class AppConfig {
  AppConfig._();

  static const String appName = 'FanVerse AI';
  static const String version = '1.0.0';

  // Environment variables loaded at compilation
  static const String geminiApiKey = String.fromEnvironment(
    'GEMINI_API_KEY',
    defaultValue: '',
  );

  static const String googleMapsApiKey = String.fromEnvironment(
    'GOOGLE_MAPS_API_KEY',
    defaultValue: '',
  );

  static const String newsApiKey = String.fromEnvironment(
    'NEWS_API_KEY',
    defaultValue: '',
  );

  // FIFA World Cup 2026 constants
  static const List<String> hostCountries = ['United States', 'Canada', 'Mexico'];
  
  static const List<String> languages = [
    'English',
    'Español',
    'Français',
    'Português',
    'Deutsch',
    'Arabic',
    'Japanese'
  ];
}
