import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:intl/intl.dart';
import '../viewmodels/matches_viewmodel.dart';
import 'studio_screen.dart';
import 'news_screen.dart';

class DashboardScreen extends StatelessWidget {
  const DashboardScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final matchesVm = Provider.of<MatchesViewModel>(context);
    final isFavSelected = matchesVm.favoriteTeam != null;
    
    // Calculate countdown to June 11, 2026
    final cupStart = DateTime(2026, 6, 11);
    final now = DateTime.now();
    final difference = cupStart.difference(now);
    final daysLeft = difference.isNegative ? 0 : difference.inDays;

    return Scaffold(
      appBar: AppBar(
        title: const Text('FANVERSE AI 2026'),
        actions: [
          IconButton(
            icon: const Icon(Icons.palette_outlined, color: Colors.blue),
            tooltip: 'AI Fan Studio',
            onPressed: () {
              Navigator.push(
                context,
                MaterialPageRoute(builder: (_) => const StudioScreen()),
              );
            },
          ),
          IconButton(
            icon: const Icon(Icons.newspaper_rounded, color: Colors.emerald),
            tooltip: 'Live News',
            onPressed: () {
              Navigator.push(
                context,
                MaterialPageRoute(builder: (_) => const NewsScreen()),
              );
            },
          ),
        ],
      ),
      body: SingleChildScrollView(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // 1. Interactive Hero Visual Banner
            Container(
              margin: const EdgeInsets.all(16),
              padding: const EdgeInsets.all(24),
              decoration: BoxDecoration(
                gradient: const LinearGradient(
                  colors: [Color(0xFF1E3A8A), Color(0xFF3B82F6)],
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                ),
                borderRadius: BorderRadius.circular(20),
                boxShadow: [
                  BoxShadow(
                    color: Colors.blue.withOpacity(0.3),
                    blurRadius: 12,
                    offset: const Offset(0, 6),
                  )
                ],
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      const Text(
                        'UNITED 2026',
                        style: TextStyle(
                          color: Colors.white,
                          fontSize: 14,
                          fontWeight: FontWeight.w900,
                          letterSpacing: 2,
                        ),
                      ),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                        decoration: BoxDecoration(
                          color: Colors.white24,
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: const Text(
                          'USA • CAN • MEX',
                          style: TextStyle(color: Colors.white, fontSize: 10, fontWeight: FontWeight.bold),
                        ),
                      )
                    ],
                  ),
                  const SizedBox(height: 16),
                  const Text(
                    'FIFA World Cup\n2026 Journey',
                    style: TextStyle(
                      color: Colors.white,
                      fontSize: 28,
                      fontWeight: FontWeight.bold,
                      height: 1.2,
                    ),
                  ),
                  const SizedBox(height: 12),
                  Text(
                    daysLeft > 0 
                      ? '⏱️ $daysLeft days remaining until opening match!' 
                      : '🏆 Tournament is currently underway! Keep up with live stats.',
                    style: const TextStyle(
                      color: Colors.white70,
                      fontWeight: FontWeight.w500,
                    ),
                  ),
                ],
              ),
            ),

            // 2. Favorite Team Dashboard
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: Card(
                child: Padding(
                  padding: const EdgeInsets.all(16),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          const Text(
                            '❤️ My Fan Dashboard',
                            style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
                          ),
                          if (isFavSelected)
                            TextButton(
                              onPressed: () => _showTeamPicker(context, matchesVm),
                              child: const Text('Change Team'),
                            )
                        ],
                      ),
                      const SizedBox(height: 12),
                      if (!isFavSelected) ...[
                        const Text(
                          'Select your favorite national team to unlock custom schedules, live AI statistics, and curated tournament alerts.',
                          style: TextStyle(color: Colors.grey),
                        ),
                        const SizedBox(height: 12),
                        ElevatedButton(
                          onPressed: () => _showTeamPicker(context, matchesVm),
                          child: const Text('Choose Favorite Team'),
                        ),
                      ] else ...[
                        Row(
                          children: [
                            CircleAvatar(
                              backgroundColor: Colors.blue.withOpacity(0.2),
                              radius: 24,
                              child: Text(
                                matchesVm.favoriteTeam!.substring(0, min(3, matchesVm.favoriteTeam!.length)).toUpperCase(),
                                style: const TextStyle(fontWeight: FontWeight.bold, color: Colors.blue),
                              ),
                            ),
                            const SizedBox(width: 16),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(
                                    matchesVm.favoriteTeam!,
                                    style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
                                  ),
                                  const Text('Your selected team for FIFA 2026'),
                                ],
                              ),
                            )
                          ],
                        ),
                        const Divider(height: 24),
                        _buildStatRow(
                          'Next Match', 
                          matchesVm.getFavoriteTeamNextMatch(),
                          Icons.sports_soccer_rounded,
                        ),
                        const SizedBox(height: 10),
                        _buildStatRow(
                          'Completed Games', 
                          '${matchesVm.getFavoriteTeamMatchesPlayed()} match(es) played',
                          Icons.check_circle_outline_rounded,
                        ),
                      ]
                    ],
                  ),
                ),
              ),
            ),

            // 3. Quick Shortcuts Carousel
            Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text(
                    '🌟 Smart AI Experiences',
                    style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
                  ),
                  const SizedBox(height: 12),
                  Row(
                    children: [
                      Expanded(
                        child: _buildActionCard(
                          context,
                          'AI Fan Studio',
                          'Design custom facepaint and outfits.',
                          Icons.face_retouching_natural_rounded,
                          Colors.purpleAccent,
                          () => Navigator.push(context, MaterialPageRoute(builder: (_) => const StudioScreen())),
                        ),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: _buildActionCard(
                          context,
                          'Host Cities Map',
                          'Google Maps locator for 16 stadiums.',
                          Icons.map_rounded,
                          Colors.tealAccent,
                          () {
                            // Tell the user navigation container index is Stadiums
                            ScaffoldMessenger.of(context).showSnackBar(
                              const SnackBar(content: Text('Tap "Stadiums" in the bar below for Maps Explorer!')),
                            );
                          },
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildStatRow(String label, String value, IconData icon) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Icon(icon, size: 20, color: Colors.blue),
        const SizedBox(width: 8),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(label, style: const TextStyle(fontSize: 12, color: Colors.grey)),
              Text(value, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w500)),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildActionCard(
    BuildContext context, 
    String title, 
    String subtitle, 
    IconData icon, 
    Color accentColor,
    VoidCallback onTap,
  ) {
    return Card(
      margin: EdgeInsets.zero,
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(16),
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Icon(icon, size: 32, color: accentColor),
              const SizedBox(height: 12),
              Text(title, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
              const SizedBox(height: 4),
              Text(subtitle, style: const TextStyle(fontSize: 11, color: Colors.grey), maxLines: 2, overflow: TextOverflow.ellipsis),
            ],
          ),
        ),
      ),
    );
  }

  void _showTeamPicker(BuildContext context, MatchesViewModel vm) {
    final teams = ['Argentina', 'Brazil', 'Canada', 'France', 'Germany', 'Mexico', 'United States', 'Spain', 'Portugal', 'England', 'Italy', 'Japan'];
    showModalBottomSheet(
      context: context,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(20))),
      builder: (_) {
        return Container(
          padding: const EdgeInsets.all(20),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text('Select Your Favorite Team', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
              const SizedBox(height: 16),
              Flexible(
                child: ListView.builder(
                  shrinkWrap: true,
                  itemCount: teams.length,
                  itemBuilder: (ctx, i) {
                    final team = teams[i];
                    return ListTile(
                      title: Text(team),
                      trailing: vm.favoriteTeam == team ? const Icon(Icons.check, color: Colors.blue) : null,
                      onTap: () {
                        vm.setFavoriteTeam(team);
                        Navigator.pop(ctx);
                      },
                    );
                  },
                ),
              ),
            ],
          ),
        );
      },
    );
  }

  int min(int a, int b) => a < b ? a : b;
}
