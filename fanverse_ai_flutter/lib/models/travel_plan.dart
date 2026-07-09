class TravelPlan {
  final String id;
  final String destinationCity;
  final DateTime startDate;
  final DateTime endDate;
  final String budget;
  final List<String> interests;
  final String generatedItinerary; // Dynamic response from Gemini

  TravelPlan({
    required this.id,
    required this.destinationCity,
    required this.startDate,
    required this.endDate,
    required this.budget,
    required this.interests,
    required this.generatedItinerary,
  });

  Map<String, dynamic> toMap() {
    return {
      'id': id,
      'destinationCity': destinationCity,
      'startDate': startDate.toIso8601String(),
      'endDate': endDate.toIso8601String(),
      'budget': budget,
      'interests': interests,
      'generatedItinerary': generatedItinerary,
    };
  }

  factory TravelPlan.fromMap(String id, Map<String, dynamic> map) {
    return TravelPlan(
      id: id,
      destinationCity: map['destinationCity'] ?? '',
      startDate: DateTime.parse(map['startDate'] ?? DateTime.now().toIso8601String()),
      endDate: DateTime.parse(map['endDate'] ?? DateTime.now().toIso8601String()),
      budget: map['budget'] ?? 'Medium',
      interests: List<String>.from(map['interests'] ?? []),
      generatedItinerary: map['generatedItinerary'] ?? '',
    );
  }
}
