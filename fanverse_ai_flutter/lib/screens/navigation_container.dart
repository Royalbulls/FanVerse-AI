import 'package:flutter/material.dart';
import 'dashboard_screen.dart';
import 'chat_screen.dart';
import 'schedule_screen.dart';
import 'stadium_screen.dart';
import 'travel_screen.dart';

class NavigationContainer extends StatefulWidget {
  const NavigationContainer({super.key});

  @override
  State<NavigationContainer> createState() => _NavigationContainerState();
}

class _NavigationContainerState extends State<NavigationContainer> {
  int _currentIndex = 0;

  final List<Widget> _screens = [
    const DashboardScreen(),
    const ScheduleScreen(),
    const ChatScreen(),
    const StadiumScreen(),
    const TravelScreen(),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: IndexedStack(
        index: _currentIndex,
        children: _screens,
      ),
      bottomNavigationBar: NavigationBar(
        selectedIndex: _currentIndex,
        onDestinationSelected: (index) {
          setState(() {
            _currentIndex = index;
          });
        },
        backgroundColor: Theme.of(context).scaffoldBackgroundColor,
        indicatorColor: Theme.of(context).colorScheme.primary.withOpacity(0.2),
        destinations: const [
          NavigationDestination(
            icon: Icon(Icons.dashboard_rounded),
            selectedIcon: Icon(Icons.dashboard_rounded, color: Colors.blue),
            label: 'Home',
          ),
          NavigationDestination(
            icon: Icon(Icons.calendar_month_rounded),
            selectedIcon: Icon(Icons.calendar_month_rounded, color: Colors.blue),
            label: 'Matches',
          ),
          NavigationDestination(
            icon: Icon(Icons.chat_bubble_rounded),
            selectedIcon: Icon(Icons.chat_bubble_rounded, color: Colors.blue),
            label: 'AI Chat',
          ),
          NavigationDestination(
            icon: Icon(Icons.stadium_rounded),
            selectedIcon: Icon(Icons.stadium_rounded, color: Colors.blue),
            label: 'Stadiums',
          ),
          NavigationDestination(
            icon: Icon(Icons.card_travel_rounded),
            selectedIcon: Icon(Icons.card_travel_rounded, color: Colors.blue),
            label: 'Planner',
          ),
        ],
      ),
    );
  }
}
