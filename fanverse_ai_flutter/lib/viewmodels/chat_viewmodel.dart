import 'package:flutter/foundation.dart';
import 'package:uuid/uuid.dart';
import '../models/chat_message.dart';
import '../services/gemini_service.dart';

class ChatViewModel with ChangeNotifier {
  final GeminiService _geminiService = GeminiService();
  final List<ChatMessage> _messages = [];
  bool _isLoading = false;

  List<ChatMessage> get messages => List.unmodifiable(_messages);
  bool get isLoading => _isLoading;

  ChatViewModel() {
    // Add welcome message
    _messages.add(
      ChatMessage(
        id: 'welcome',
        content: '👋 Hola! Welcome to **FanVerse AI**, your premier World Cup 2026 digital companion!\n\nI can answer questions about matches, groups, ticket options, stadiums, host cities (USA, Mexico, Canada), or design a full travel itinerary. What team are you supporting?',
        isUser: false,
        timestamp: DateTime.now(),
      ),
    );
  }

  Future<void> sendMessage(String text, {String? imageUrl}) async {
    if (text.trim().isEmpty && imageUrl == null) return;

    final userMessage = ChatMessage(
      id: const Uuid().v4(),
      content: text,
      isUser: true,
      timestamp: DateTime.now(),
      imageUrl: imageUrl,
    );

    _messages.add(userMessage);
    _isLoading = true;
    notifyListeners();

    // Map conversation context history (last 6 exchanges)
    final history = _messages
        .take(_messages.length - 1)
        .map((m) => '${m.isUser ? "User" : "Assistant"}: ${m.content}')
        .toList();

    String reply;
    if (imageUrl != null && text.contains('studio')) {
      reply = await _geminiService.generateFanStudioIdeas(text, 'custom avatar facepaint');
    } else {
      reply = await _geminiService.askAssistant(text, chatHistory: history);
    }

    final aiMessage = ChatMessage(
      id: const Uuid().v4(),
      content: reply,
      isUser: false,
      timestamp: DateTime.now(),
    );

    _messages.add(aiMessage);
    _isLoading = false;
    notifyListeners();
  }

  void clearChat() {
    _messages.clear();
    _messages.add(
      ChatMessage(
        id: 'welcome',
        content: 'System cleared! Ask me anything about World Cup 2026.',
        isUser: false,
        timestamp: DateTime.now(),
      ),
    );
    notifyListeners();
  }
}
