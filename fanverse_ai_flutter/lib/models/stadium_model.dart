class StadiumModel {
  final String id;
  final String name;
  final String city;
  final String country;
  final int capacity;
  final double latitude;
  final double longitude;
  final String imageUrl;
  final List<String> matches;
  final String description;

  StadiumModel({
    required this.id,
    required this.name,
    required this.city,
    required this.country,
    required this.capacity,
    required this.latitude,
    required this.longitude,
    required this.imageUrl,
    required this.matches,
    required this.description,
  });

  factory StadiumModel.fromMap(String id, Map<String, dynamic> data) {
    return StadiumModel(
      id: id,
      name: data['name'] ?? '',
      city: data['city'] ?? '',
      country: data['country'] ?? '',
      capacity: data['capacity'] ?? 0,
      latitude: (data['latitude'] as num?)?.toDouble() ?? 0.0,
      longitude: (data['longitude'] as num?)?.toDouble() ?? 0.0,
      imageUrl: data['imageUrl'] ?? '',
      matches: List<String>.from(data['matches'] ?? []),
      description: data['description'] ?? '',
    );
  }

  Map<String, dynamic> toMap() {
    return {
      'name': name,
      'city': city,
      'country': country,
      'capacity': capacity,
      'latitude': latitude,
      'longitude': longitude,
      'imageUrl': imageUrl,
      'matches': matches,
      'description': description,
    };
  }
}
