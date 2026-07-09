import 'package:flutter/foundation.dart';
import '../models/match_model.dart';
import '../models/stadium_model.dart';
import '../services/firebase_service.dart';

class MatchesViewModel with ChangeNotifier {
  final FirebaseService _firebaseService = FirebaseService();
  
  List<MatchModel> _matches = [];
  List<StadiumModel> _stadiums = [];
  String? _favoriteTeam;
  String _selectedFilter = 'All'; // 'All', 'Live', 'Upcoming', 'Completed', 'Favorite'
  bool _isLoading = false;

  List<MatchModel> get matches => _getFilteredMatches();
  List<StadiumModel> get stadiums => _stadiums;
  String? get favoriteTeam => _favoriteTeam;
  String get selectedFilter => _selectedFilter;
  bool get isLoading => _isLoading;

  MatchesViewModel() {
    _loadInitialData();
  }

  Future<void> _loadInitialData() async {
    _isLoading = true;
    notifyListeners();

    // Use our resilient mock data loader for immediate beautiful display
    _matches = _firebaseService.getMockMatches();
    _stadiums = await _firebaseService.getStadiums();
    
    _isLoading = false;
    notifyListeners();

    // Try listening to Firebase Firestore if online
    _firebaseService.streamMatches().listen((updatedMatches) {
      if (updatedMatches.isNotEmpty) {
        _matches = updatedMatches;
        notifyListeners();
      }
    });
  }

  void setFavoriteTeam(String? team) {
    _favoriteTeam = team;
    notifyListeners();
  }

  void changeFilter(String filter) {
    _selectedFilter = filter;
    notifyListeners();
  }

  List<MatchModel> _getFilteredMatches() {
    switch (_selectedFilter) {
      case 'Live':
        return _matches.where((m) => m.status == 'live').toList();
      case 'Upcoming':
        return _matches.where((m) => m.status == 'upcoming').toList();
      case 'Completed':
        return _matches.where((m) => m.status == 'completed').toList();
      case 'Favorite':
        if (_favoriteTeam == null) return [];
        return _matches.where((m) => 
          m.teamA.toLowerCase() == _favoriteTeam!.toLowerCase() || 
          m.teamB.toLowerCase() == _favoriteTeam!.toLowerCase()
        ).toList();
      default:
        return _matches;
    }
  }

  /// Get stats for favorite team Dashboard
  int getFavoriteTeamMatchesPlayed() {
    if (_favoriteTeam == null) return 0;
    return _matches.where((m) => 
      (m.teamA.toLowerCase() == _favoriteTeam!.toLowerCase() || m.teamB.toLowerCase() == _favoriteTeam!.toLowerCase()) &&
      m.status == 'completed'
    ).length;
  }

  String getFavoriteTeamNextMatch() {
    if (_favoriteTeam == null) return 'No team selected';
    final upcoming = _matches.where((m) => 
      (m.teamA.toLowerCase() == _favoriteTeam!.toLowerCase() || m.teamB.toLowerCase() == _favoriteTeam!.toLowerCase()) &&
      m.status == 'upcoming'
    ).toList();
    if (upcoming.isEmpty) return 'No upcoming matches scheduled';
    final next = upcoming.first;
    return '${next.teamA} vs ${next.teamB} (${next.round})';
  }
}
