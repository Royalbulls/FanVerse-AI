import 'dart:io';
import 'package:google_generative_ai/google_generative_ai.dart';
import '../config/app_config.dart';

class GeminiService {
  GenerativeModel? _model;
  GenerativeModel? _visionModel;

  GeminiService() {
    _initialize();
  }

  void _initialize() {
    final apiKey = AppConfig.geminiApiKey;
    if (apiKey.isNotEmpty) {
      // Using modern google_generative_ai SDK
      _model = GenerativeModel(
        model: 'gemini-3.5-flash',
        apiKey: apiKey,
        generationConfig: GenerationConfig(
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
        ),
      );

      _visionModel = GenerativeModel(
        model: 'gemini-3.5-flash',
        apiKey: apiKey,
      );
    }
  }

  bool get isConfigured => _model != null;

  /// System-prompted chat interaction to give expert World Cup answers.
  Future<String> askAssistant(String prompt, {List<String> chatHistory = const []}) async {
    if (!isConfigured) {
      return _mockResponse(prompt);
    }

    try {
      final systemContext = '''
You are the official FanVerse AI Assistant for the FIFA World Cup 2026.
The tournament takes place across the United States, Canada, and Mexico.
Be highly energetic, helpful, and informative about match schedules, stadiums, 
host cities, local transport, travel tips, and football trivia.
Keep answers readable, structured, and use bullet points where helpful.
''';

      final content = [
        Content.text(systemContext),
        ...chatHistory.map((msg) => Content.text(msg)),
        Content.text(prompt),
      ];

      final response = await _model!.generateContent(content);
      return response.text ?? 'I could not generate a response right now. Please try again!';
    } catch (e) {
      return 'Error connecting to Gemini: $e. Using local backup: ${_mockResponse(prompt)}';
    }
  }

  /// Generates custom itineraries for FIFA fans.
  Future<String> generateItinerary({
    required String city,
    required int days,
    required String budget,
    required List<String> interests,
  }) async {
    final prompt = '''
Generate a highly customized $days-day travel itinerary for a FIFA World Cup 2026 fan visiting $city.
Budget Category: $budget.
Primary Interests: ${interests.join(', ')}.
Make sure to include stadium navigation tips, local transport options, recommended hotels/restaurants, and specific match-day recommendations for the area.
''';

    return askAssistant(prompt);
  }

  /// AI Fan Studio helper to generate custom facepaint design suggestions or avatar concept descriptions.
  Future<String> generateFanStudioIdeas(String favoriteTeam, String style) async {
    final prompt = '''
As a FIFA World Cup 2026 Fan Studio designer, describe a spectacular, custom $style-style fan look, facepaint pattern, and match-day outfit design for a passionate supporter of $favoriteTeam. Include color palettes, step-by-step application instructions, and safety tips.
''';

    return askAssistant(prompt);
  }

  /// Multilingual translations helper.
  Future<String> translateText(String text, String targetLanguage) async {
    if (!isConfigured) return text;
    final prompt = 'Translate the following text to $targetLanguage exactly without extra words: "$text"';
    try {
      final response = await _model!.generateContent([Content.text(prompt)]);
      return response.text?.trim() ?? text;
    } catch (_) {
      return text;
    }
  }

  /// Offline/unconfigured backup generator
  String _mockResponse(String prompt) {
    final lower = prompt.toLowerCase();
    if (lower.contains('match') || lower.contains('schedule')) {
      return '📅 Matches begin June 11, 2026 with Mexico opening at Estadio Azteca! The final is scheduled for July 19, 2026 at MetLife Stadium in New York/New Jersey.';
    } else if (lower.contains('stadium') || lower.contains('where')) {
      return '🏟️ World Cup 2026 is hosted in 16 cities: USA (11), Mexico (3), and Canada (2). Major stadiums include SoFi Stadium (LA), Mercedes-Benz Stadium (Atlanta), and BC Place (Vancouver).';
    } else if (lower.contains('hotel') || lower.contains('restaurant')) {
      return '🏨 For accommodation, booking near mass transit stations in Seattle, Toronto, or Monterrey is highly recommended. Try local delicacies like tacos in Mexico, poutine in Canada, and dynamic BBQ in USA!';
    }
    return '👋 Welcome to FanVerse AI! Connect your Gemini API Key in AppConfig or launch via CLI to get active real-time suggestions for FIFA World Cup 2026!';
  }
}
