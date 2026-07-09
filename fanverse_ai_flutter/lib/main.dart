import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:firebase_core/firebase_core.dart';

import 'theme/app_theme.dart';
import 'screens/navigation_container.dart';
import 'viewmodels/chat_viewmodel.dart';
import 'viewmodels/matches_viewmodel.dart';
import 'viewmodels/travel_viewmodel.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  
  // Try initializing Firebase
  try {
    await Firebase.initializeApp();
  } catch (e) {
    debugPrint('Firebase not initialized. Running in offline/resilient demo mode.');
  }

  runApp(const FanVerseApp());
}

class FanVerseApp extends StatelessWidget {
  const FanVerseApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => ChatViewModel()),
        ChangeNotifierProvider(create: (_) => MatchesViewModel()),
        ChangeNotifierProvider(create: (_) => TravelViewModel()),
      ],
      child: MaterialApp(
        title: 'FanVerse AI 2026',
        debugShowCheckedModeBanner: false,
        theme: AppTheme.darkTheme,
        home: const NavigationContainer(),
      ),
    );
  }
}
