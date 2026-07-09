import 'package:flutter/foundation.dart';
import 'package:uuid/uuid.dart';
import '../models/travel_plan.dart';
import '../services/gemini_service.dart';

class TravelViewModel with ChangeNotifier {
  final GeminiService _geminiService = GeminiService();
  final List<TravelPlan> _savedPlans = [];
  bool _isLoading = false;
  String? _lastGeneratedItinerary;

  List<TravelPlan> get savedPlans => List.unmodifiable(_savedPlans);
  bool get isLoading => _isLoading;
  String? get lastGeneratedItinerary => _lastGeneratedItinerary;

  Future<void> generateNewItinerary({
    required String city,
    required int days,
    required String budget,
    required List<String> interests,
  }) async {
    _isLoading = true;
    _lastGeneratedItinerary = null;
    notifyListeners();

    try {
      final itinerary = await _geminiService.generateItinerary(
        city: city,
        days: days,
        budget: budget,
        interests: interests,
      );

      _lastGeneratedItinerary = itinerary;
      
      // Save temporary preview plan
      final newPlan = TravelPlan(
        id: const Uuid().v4(),
        destinationCity: city,
        startDate: DateTime.now().add(const Duration(days: 30)),
        endDate: DateTime.now().add(Duration(days: 30 + days)),
        budget: budget,
        interests: interests,
        generatedItinerary: itinerary,
      );
      
      _savedPlans.add(newPlan);
    } catch (_) {
      _lastGeneratedItinerary = "Could not generate travel itinerary at this time. Please check your internet connection.";
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  void clearPlans() {
    _savedPlans.clear();
    _lastGeneratedItinerary = null;
    notifyListeners();
  }
}
