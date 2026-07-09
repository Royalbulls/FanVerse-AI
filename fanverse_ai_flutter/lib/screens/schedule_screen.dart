import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:intl/intl.dart';
import '../viewmodels/matches_viewmodel.dart';
import '../models/match_model.dart';

class ScheduleScreen extends StatelessWidget {
  const ScheduleScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final matchesVm = Provider.of<MatchesViewModel>(context);
    final filters = ['All', 'Live', 'Upcoming', 'Completed', 'Favorite'];

    return Scaffold(
      appBar: AppBar(
        title: const Text('📅 MATCH SCHEDULE 2026'),
      ),
      body: Column(
        children: [
          // Filter Chips list
          Container(
            height: 52,
            margin: const EdgeInsets.symmetric(vertical: 8),
            child: ListView.builder(
              scrollDirection: Axis.horizontal,
              padding: const EdgeInsets.symmetric(horizontal: 16),
              itemCount: filters.length,
              itemBuilder: (context, idx) {
                final f = filters[idx];
                final isSelected = matchesVm.selectedFilter == f;
                return Padding(
                  padding: const EdgeInsets.only(right: 8),
                  child: FilterChip(
                    label: Text(f),
                    selected: isSelected,
                    onSelected: (_) {
                      matchesVm.changeFilter(f);
                    },
                    selectedColor: Colors.blue.withOpacity(0.2),
                    checkmarkColor: Colors.blue,
                  ),
                );
              },
            ),
          ),

          // Matches dynamic list
          Expanded(
            child: matchesVm.isLoading
                ? const Center(child: CircularProgressIndicator())
                : matchesVm.matches.isEmpty
                    ? _buildEmptyState(matchesVm.selectedFilter)
                    : ListView.builder(
                        itemCount: matchesVm.matches.length,
                        padding: const EdgeInsets.only(bottom: 16),
                        itemBuilder: (context, index) {
                          final match = matchesVm.matches[index];
                          return _buildMatchCard(context, match);
                        },
                      ),
          ),
        ],
      ),
    );
  }

  Widget _buildEmptyState(String currentFilter) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(32),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Icon(Icons.sports_soccer_rounded, size: 64, color: Colors.grey),
            const SizedBox(height: 16),
            Text(
              currentFilter == 'Favorite'
                  ? 'No favorite matches found!'
                  : 'No matches found under this filter.',
              style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
              textAlign: Center,
            ),
            const SizedBox(height: 8),
            Text(
              currentFilter == 'Favorite'
                  ? 'Please select your favorite team in the Home screen to view their personalized schedule.'
                  : 'Check back later as new qualifiers are added to the roster!',
              style: const TextStyle(color: Colors.grey),
              textAlign: Center,
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildMatchCard(BuildContext context, MatchModel match) {
    final statusColor = match.status == 'live' 
        ? Colors.red 
        : match.status == 'completed' 
            ? Colors.grey 
            : Colors.blue;

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // Header Row: Round & Status Badge
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  match.round,
                  style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: Colors.grey),
                ),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                  decoration: BoxDecoration(
                    color: statusColor.withOpacity(0.15),
                    borderRadius: BorderRadius.circular(8),
                    border: Border.all(color: statusColor, width: 0.5),
                  ),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      if (match.status == 'live') ...[
                        const Icon(Icons.fiber_manual_record, size: 10, color: Colors.red),
                        const SizedBox(width: 4),
                      ],
                      Text(
                        match.status.toUpperCase(),
                        style: TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: statusColor),
                      ),
                    ],
                  ),
                ),
              ],
            ),
            const SizedBox(height: 16),

            // Main Scoreboard Panel
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceEvenly,
              children: [
                // Team A flag/code
                Expanded(
                  child: Column(
                    children: [
                      const Icon(Icons.flag_rounded, size: 36, color: Colors.blue),
                      const SizedBox(height: 8),
                      Text(
                        match.teamA,
                        style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14),
                        textAlign: TextAlign.center,
                      ),
                      Text(match.codeA, style: const TextStyle(color: Colors.grey, fontSize: 11)),
                    ],
                  ),
                ),

                // Live score or scheduled date
                Expanded(
                  child: Column(
                    children: [
                      if (match.status != 'upcoming')
                        Text(
                          '${match.scoreA ?? 0} - ${match.scoreB ?? 0}',
                          style: const TextStyle(fontSize: 28, fontWeight: FontWeight.w900, letterSpacing: 2),
                        )
                      else
                        const Icon(Icons.access_time_rounded, color: Colors.grey),
                      const SizedBox(height: 4),
                      Text(
                        DateFormat('MMM dd, HH:mm').format(match.dateTime),
                        style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w500),
                        textAlign: TextAlign.center,
                      ),
                    ],
                  ),
                ),

                // Team B flag/code
                Expanded(
                  child: Column(
                    children: [
                      const Icon(Icons.flag_rounded, size: 36, color: Colors.emerald),
                      const SizedBox(height: 8),
                      Text(
                        match.teamB,
                        style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14),
                        textAlign: TextAlign.center,
                      ),
                      Text(match.codeB, style: const TextStyle(color: Colors.grey, fontSize: 11)),
                    ],
                  ),
                ),
              ],
            ),
            const Divider(height: 32),

            // Footer Row: Stadium & City location info
            Row(
              children: [
                const Icon(Icons.stadium_rounded, size: 16, color: Colors.grey),
                const SizedBox(width: 6),
                Expanded(
                  child: Text(
                    '${match.stadiumName} • ${match.city}',
                    style: const TextStyle(fontSize: 11, color: Colors.grey),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}
