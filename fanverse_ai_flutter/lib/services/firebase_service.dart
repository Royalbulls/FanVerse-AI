import 'package:cloud_firestore/cloud_firestore.dart';
import '../models/match_model.dart';
import '../models/stadium_model.dart';
import '../models/travel_plan.dart';

class FirebaseService {
  final FirebaseFirestore _db = FirebaseFirestore.instance;

  /// Fetch World Cup Matches
  Stream<List<MatchModel>> streamMatches() {
    try {
      return _db
          .collection('matches')
          .orderBy('dateTime')
          .snapshots()
          .map((snapshot) => snapshot.docs
              .map((doc) => MatchModel.fromMap(doc.id, doc.data()))
              .toList());
    } catch (e) {
      // Return empty stream, fall back to mock data handled by viewmodel
      return const Stream.empty();
    }
  }

  /// Get offline static fallback matches
  List<MatchModel> getMockMatches() {
    return [
      MatchModel(
        id: 'm1',
        teamA: 'Mexico',
        teamB: 'United States',
        codeA: 'MEX',
        codeB: 'USA',
        scoreA: 2,
        scoreB: 1,
        dateTime: DateTime(2026, 6, 11, 18, 00),
        stadiumId: 'azteca',
        stadiumName: 'Estadio Azteca',
        city: 'Mexico City',
        round: 'Group Stage - Match 1',
        status: 'completed',
      ),
      MatchModel(
        id: 'm2',
        teamA: 'Canada',
        teamB: 'Germany',
        codeA: 'CAN',
        codeB: 'GER',
        scoreA: 1,
        scoreB: 1,
        dateTime: DateTime(2026, 6, 12, 16, 00),
        stadiumId: 'bmo',
        stadiumName: 'BMO Field',
        city: 'Toronto',
        round: 'Group Stage - Match 3',
        status: 'live',
      ),
      MatchModel(
        id: 'm3',
        teamA: 'Argentina',
        teamB: 'France',
        codeA: 'ARG',
        codeB: 'FRA',
        dateTime: DateTime(2026, 6, 13, 20, 00),
        stadiumId: 'metlife',
        stadiumName: 'MetLife Stadium',
        city: 'New York/New Jersey',
        round: 'Group Stage - Match 5',
        status: 'upcoming',
      ),
      MatchModel(
        id: 'm4',
        teamA: 'Brazil',
        teamB: 'Spain',
        codeA: 'BRA',
        codeB: 'ESP',
        dateTime: DateTime(2026, 6, 14, 15, 30),
        stadiumId: 'sofi',
        stadiumName: 'SoFi Stadium',
        city: 'Los Angeles',
        round: 'Group Stage - Match 8',
        status: 'upcoming',
      ),
    ];
  }

  /// Fetch stadium details
  Future<List<StadiumModel>> getStadiums() async {
    try {
      final snapshot = await _db.collection('stadiums').get();
      if (snapshot.docs.isEmpty) {
        return getMockStadiums();
      }
      return snapshot.docs
          .map((doc) => StadiumModel.fromMap(doc.id, doc.data()))
          .toList();
    } catch (_) {
      return getMockStadiums();
    }
  }

  /// Fallback stadium data
  List<StadiumModel> getMockStadiums() {
    return [
      StadiumModel(
        id: 'metlife',
        name: 'MetLife Stadium',
        city: 'New York/New Jersey',
        country: 'United States',
        capacity: 82500,
        latitude: 40.8135,
        longitude: -74.0743,
        imageUrl: 'https://images.unsplash.com/photo-1564982725277-1dbf43c702d4?auto=format&fit=crop&w=800&q=80',
        matches: ['Match 5', 'Match 15', 'World Cup Final'],
        description: 'MetLife Stadium will host the historic FIFA World Cup 2026 Final! A multi-purpose stadium situated in East Rutherford, New Jersey.',
      ),
      StadiumModel(
        id: 'azteca',
        name: 'Estadio Azteca',
        city: 'Mexico City',
        country: 'Mexico',
        capacity: 87523,
        latitude: 19.3029,
        longitude: -99.1505,
        imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80',
        matches: ['Match 1', 'Match 11', 'Match 21'],
        description: 'The legendary Estadio Azteca becomes the first stadium in history to host matches in three FIFA World Cups (1970, 1986, 2026).',
      ),
      StadiumModel(
        id: 'sofi',
        name: 'SoFi Stadium',
        city: 'Los Angeles',
        country: 'United States',
        capacity: 70240,
        latitude: 33.9535,
        longitude: -118.3390,
        imageUrl: 'https://images.unsplash.com/photo-1518063319789-7217e6706b04?auto=format&fit=crop&w=800&q=80',
        matches: ['Match 8', 'Match 18', 'Quarterfinal'],
        description: 'One of the most architecturally advanced indoor-outdoor arenas in the world, SoFi stadium has a transparent canopy and state-of-the-art features.',
      ),
      StadiumModel(
        id: 'bmo',
        name: 'BMO Field',
        city: 'Toronto',
        country: 'Canada',
        capacity: 30000,
        latitude: 43.6328,
        longitude: -79.4186,
        imageUrl: 'https://images.unsplash.com/photo-1577223625816-7d78873a54a6?auto=format&fit=crop&w=800&q=80',
        matches: ['Match 3', 'Match 13', 'Match 23'],
        description: 'BMO Field is located in Exhibition Place, Toronto. It is Canada’s premier outdoor soccer stadium and is expanded specifically for 2026.',
      ),
    ];
  }

  /// Save Travel Plan
  Future<void> saveTravelPlan(String userId, TravelPlan plan) async {
    try {
      await _db
          .collection('users')
          .doc(userId)
          .collection('itineraries')
          .doc(plan.id)
          .set(plan.toMap());
    } catch (_) {
      // Silent error fallback for offline development
    }
  }

  /// Fetch User's Travel Plans
  Future<List<TravelPlan>> getTravelPlans(String userId) async {
    try {
      final snapshot = await _db
          .collection('users')
          .doc(userId)
          .collection('itineraries')
          .get();
      return snapshot.docs
          .map((doc) => TravelPlan.fromMap(doc.id, doc.data()))
          .toList();
    } catch (_) {
      return [];
    }
  }
}
