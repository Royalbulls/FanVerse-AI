import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../viewmodels/travel_viewmodel.dart';

class TravelScreen extends StatefulWidget {
  const TravelScreen({super.key});

  @override
  State<TravelScreen> createState() => _TravelScreenState();
}

class _TravelScreenState extends State<TravelScreen> {
  final TextEditingController _cityController = TextEditingController(text: 'Los Angeles');
  int _days = 3;
  String _selectedBudget = 'Medium';
  final List<String> _interests = ['Stadium Visit', 'Food Tours', 'Public Transit', 'Shopping'];
  final List<String> _selectedInterests = ['Stadium Visit'];

  @override
  Widget build(BuildContext context) {
    final travelVm = Provider.of<TravelViewModel>(context);

    return Scaffold(
      appBar: AppBar(
        title: const Text('✈️ AI TRAVEL PLANNER'),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // Informational Intro
            const Text(
              'Plan Your World Cup Adventure',
              style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 8),
            const Text(
              'Input your destination and interests. Gemini AI will calculate the ideal hotels, restaurant picks, transit routes, and match day activities.',
              style: TextStyle(color: Colors.grey, fontSize: 13),
            ),
            const SizedBox(height: 16),

            // Form Fields
            TextField(
              controller: _cityController,
              decoration: const InputDecoration(
                labelText: 'Destination City',
                prefixIcon: Icon(Icons.location_city_rounded),
              ),
            ),
            const SizedBox(height: 12),

            // Duration selector
            Row(
              children: [
                const Icon(Icons.calendar_today_rounded, color: Colors.blue),
                const SizedBox(width: 12),
                const Text('Duration (Days): ', style: TextStyle(fontWeight: FontWeight.bold)),
                Expanded(
                  child: Slider(
                    value: _days.toDouble(),
                    min: 1,
                    max: 7,
                    divisions: 6,
                    label: '$_days days',
                    onChanged: (val) {
                      setState(() {
                        _days = val.toInt();
                      });
                    },
                  ),
                ),
                Text('$_days days', style: const TextStyle(fontWeight: FontWeight.bold)),
              ],
            ),
            const SizedBox(height: 12),

            // Budget Choices
            const Text('Budget tier:', style: TextStyle(fontWeight: FontWeight.bold)),
            const SizedBox(height: 8),
            Row(
              children: ['Budget', 'Medium', 'Premium'].map((budget) {
                final isSelected = _selectedBudget == budget;
                return Expanded(
                  child: Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 4),
                    child: ChoiceChip(
                      label: Text(budget),
                      selected: isSelected,
                      onSelected: (_) {
                        setState(() {
                          _selectedBudget = budget;
                        });
                      },
                    ),
                  ),
                );
              }).toList(),
            ),
            const SizedBox(height: 16),

            // Interests choices
            const Text('Interests / Focus:', style: TextStyle(fontWeight: FontWeight.bold)),
            const SizedBox(height: 8),
            Wrap(
              spacing: 8,
              children: _interests.map((interest) {
                final isSelected = _selectedInterests.contains(interest);
                return FilterChip(
                  label: Text(interest),
                  selected: isSelected,
                  onSelected: (checked) {
                    setState(() {
                      if (checked) {
                        _selectedInterests.add(interest);
                      } else {
                        _selectedInterests.remove(interest);
                      }
                    });
                  },
                );
              }).toList(),
            ),
            const Divider(height: 32),

            // Generate Button
            ElevatedButton.icon(
              onPressed: travelVm.isLoading 
                  ? null 
                  : () {
                      travelVm.generateNewItinerary(
                        city: _cityController.text,
                        days: _days,
                        budget: _selectedBudget,
                        interests: _selectedInterests,
                      );
                    },
              icon: travelVm.isLoading 
                  ? const SizedBox(
                      width: 20,
                      height: 20,
                      child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white),
                    )
                  : const Icon(Icons.rocket_launch_rounded),
              label: Text(travelVm.isLoading ? 'Consulting Gemini...' : 'Generate AI Itinerary'),
            ),
            const SizedBox(height: 24),

            // Display Output
            if (travelVm.lastGeneratedItinerary != null) ...[
              const Row(
                children: [
                  Icon(Icons.auto_awesome, color: Colors.yellow),
                  SizedBox(width: 8),
                  Text('Curated AI Itinerary', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                ],
              ),
              const SizedBox(height: 12),
              Card(
                color: Colors.blue.withOpacity(0.04),
                child: Padding(
                  padding: const EdgeInsets.all(16),
                  child: Text(
                    travelVm.lastGeneratedItinerary!,
                    style: const TextStyle(height: 1.5, fontSize: 14),
                  ),
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }
}
