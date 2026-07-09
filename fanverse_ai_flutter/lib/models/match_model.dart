import 'package:cloud_firestore/cloud_firestore.dart';

class MatchModel {
  final String id;
  final String teamA;
  final String teamB;
  final String codeA;
  final String codeB;
  final int? scoreA;
  final int? scoreB;
  final DateTime dateTime;
  final String stadiumId;
  final String stadiumName;
  final String city;
  final String round;
  final String status; // 'upcoming', 'live', 'completed'

  MatchModel({
    required this.id,
    required this.teamA,
    required this.teamB,
    required this.codeA,
    required this.codeB,
    this.scoreA,
    this.scoreB,
    required this.dateTime,
    required this.stadiumId,
    required this.stadiumName,
    required this.city,
    required this.round,
    required this.status,
  });

  factory MatchModel.fromMap(String id, Map<String, dynamic> data) {
    return MatchModel(
      id: id,
      teamA: data['teamA'] ?? '',
      teamB: data['teamB'] ?? '',
      codeA: data['codeA'] ?? '',
      codeB: data['codeB'] ?? '',
      scoreA: data['scoreA'],
      scoreB: data['scoreB'],
      dateTime: (data['dateTime'] as Timestamp).toDate(),
      stadiumId: data['stadiumId'] ?? '',
      stadiumName: data['stadiumName'] ?? '',
      city: data['city'] ?? '',
      round: data['round'] ?? '',
      status: data['status'] ?? 'upcoming',
    );
  }

  Map<String, dynamic> toMap() {
    return {
      'teamA': teamA,
      'teamB': teamB,
      'codeA': codeA,
      'codeB': codeB,
      'scoreA': scoreA,
      'scoreB': scoreB,
      'dateTime': Timestamp.fromDate(dateTime),
      'stadiumId': stadiumId,
      'stadiumName': stadiumName,
      'city': city,
      'round': round,
      'status': status,
    };
  }
}
