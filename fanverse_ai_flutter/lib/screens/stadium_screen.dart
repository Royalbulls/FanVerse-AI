import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:url_launcher/url_launcher.dart';
import '../viewmodels/matches_viewmodel.dart';
import '../models/stadium_model.dart';

class StadiumScreen extends StatelessWidget {
  const StadiumScreen({super.key});

  /// Opens standard navigation with coordinates using url_launcher
  Future<void> _launchNavigation(double lat, double lng, String name) async {
    final googleMapsUrl = Uri.parse('https://www.google.com/maps/search/?api=1&query=$lat,$lng');
    final appleMapsUrl = Uri.parse('maps://?q=$name&saddr=$lat,$lng');
    
    try {
      if (await canLaunchUrl(googleMapsUrl)) {
        await launchUrl(googleMapsUrl, mode: LaunchMode.externalApplication);
      } else if (await canLaunchUrl(appleMapsUrl)) {
        await launchUrl(appleMapsUrl);
      }
    } catch (_) {
      // Handle navigation load failure
    }
  }

  @override
  Widget build(BuildContext context) {
    final matchesVm = Provider.of<MatchesViewModel>(context);

    return Scaffold(
      appBar: AppBar(
        title: const Text('🏟️ STADIUM EXPLORER'),
      ),
      body: matchesVm.isLoading
          ? const Center(child: CircularProgressIndicator())
          : ListView.builder(
              itemCount: matchesVm.stadiums.length,
              padding: const EdgeInsets.symmetric(vertical: 8),
              itemBuilder: (context, index) {
                final stadium = matchesVm.stadiums[index];
                return _buildStadiumCard(context, stadium);
              },
            ),
    );
  }

  Widget _buildStadiumCard(BuildContext context, StadiumModel stadium) {
    return Card(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          // Stadium Image
          ClipRRect(
            borderRadius: const BorderRadius.vertical(top: Radius.circular(16)),
            child: Image.network(
              stadium.imageUrl,
              height: 180,
              fit: BoxFit.cover,
              errorBuilder: (context, error, stackTrace) {
                return Container(
                  height: 180,
                  color: Colors.blue.withOpacity(0.1),
                  child: const Icon(Icons.stadium_rounded, size: 48, color: Colors.blue),
                );
              },
            ),
          ),

          // Details Panel
          Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Expanded(
                      child: Text(
                        stadium.name,
                        style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
                      ),
                    ),
                    Text(
                      '👥 ${stadium.capacity}',
                      style: const TextStyle(fontWeight: FontWeight.bold, color: Colors.grey),
                    ),
                  ],
                ),
                const SizedBox(height: 4),
                Row(
                  children: [
                    const Icon(Icons.location_on_rounded, size: 14, color: Colors.blue),
                    const SizedBox(width: 4),
                    Text(
                      '${stadium.city}, ${stadium.country}',
                      style: const TextStyle(color: Colors.grey, fontSize: 13),
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                Text(
                  stadium.description,
                  style: const TextStyle(fontSize: 13, height: 1.4),
                ),
                const SizedBox(height: 12),
                
                // Matches Tags
                Wrap(
                  spacing: 8,
                  children: stadium.matches.map((matchTag) {
                    return Chip(
                      label: Text(matchTag, style: const TextStyle(fontSize: 10)),
                      backgroundColor: Colors.blue.withOpacity(0.08),
                      padding: EdgeInsets.zero,
                      materialTapTargetSize: MaterialTapTargetSize.shrinkWrap,
                    );
                  }).toList(),
                ),
                const Divider(height: 24),

                // Map & Travel Planner buttons
                Row(
                  children: [
                    Expanded(
                      child: OutlinedButton.icon(
                        onPressed: () => _launchNavigation(stadium.latitude, stadium.longitude, stadium.name),
                        icon: const Icon(Icons.directions_rounded),
                        label: const Text('Directions'),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
