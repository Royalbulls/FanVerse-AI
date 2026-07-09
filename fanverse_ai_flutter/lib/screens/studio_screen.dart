import 'package:flutter/material.dart';
import '../services/gemini_service.dart';

class StudioScreen extends StatefulWidget {
  const StudioScreen({super.key});

  @override
  State<StudioScreen> createState() => _StudioScreenState();
}

class _StudioScreenState extends State<StudioScreen> {
  final GeminiService _geminiService = GeminiService();
  String _selectedTeam = 'Argentina';
  String _selectedStyle = 'Futuristic Cyberpunk';
  String? _generatedConcept;
  bool _isLoading = false;

  final List<String> _teams = ['United States', 'Canada', 'Mexico', 'Argentina', 'Brazil', 'Germany', 'France', 'England'];
  final List<String> _styles = ['Futuristic Cyberpunk', 'Traditional Retro', 'Tribal Warrior', 'Minimalist Modernist', 'Glitch Art'];

  Future<void> _generateConcept() async {
    setState(() {
      _isLoading = true;
      _generatedConcept = null;
    });

    try {
      final res = await _geminiService.generateFanStudioIdeas(_selectedTeam, _selectedStyle);
      setState(() {
        _generatedConcept = res;
      });
    } catch (_) {
      setState(() {
        _generatedConcept = "Unable to process design concept. Please try again.";
      });
    } finally {
      setState(() {
        _isLoading = false;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('🎨 AI FAN STUDIO'),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            const Text(
              'Interactive Match-Day Stylist',
              style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 8),
            const Text(
              'Generate breathtaking custom facepaint styles, makeup highlights, and match-day apparel concept designs matching your team colors.',
              style: TextStyle(color: Colors.grey, fontSize: 13),
            ),
            const SizedBox(height: 20),

            // Select Team
            const Text('Choose Team:', style: TextStyle(fontWeight: FontWeight.bold)),
            const SizedBox(height: 8),
            DropdownButtonFormField<String>(
              value: _selectedTeam,
              items: _teams.map((t) => DropdownMenuItem(value: t, child: Text(t))).toList(),
              onChanged: (val) {
                if (val != null) setState(() => _selectedTeam = val);
              },
              decoration: const InputDecoration(contentPadding: EdgeInsets.symmetric(horizontal: 12)),
            ),
            const SizedBox(height: 16),

            // Select Style Theme
            const Text('Choose Style Vibe:', style: TextStyle(fontWeight: FontWeight.bold)),
            const SizedBox(height: 8),
            DropdownButtonFormField<String>(
              value: _selectedStyle,
              items: _styles.map((s) => DropdownMenuItem(value: s, child: Text(s))).toList(),
              onChanged: (val) {
                if (val != null) setState(() => _selectedStyle = val);
              },
              decoration: const InputDecoration(contentPadding: EdgeInsets.symmetric(horizontal: 12)),
            ),
            const Divider(height: 32),

            ElevatedButton.icon(
              onPressed: _isLoading ? null : _generateConcept,
              icon: _isLoading 
                ? const SizedBox(width: 20, height: 20, child: CircularProgressIndicator(strokeWidth: 2))
                : const Icon(Icons.palette_rounded),
              label: Text(_isLoading ? 'Rendering Style...' : 'Create Style Pattern'),
            ),
            const SizedBox(height: 24),

            if (_generatedConcept != null) ...[
              const Row(
                children: [
                  Icon(Icons.auto_awesome, color: Colors.purpleAccent),
                  SizedBox(width: 8),
                  Text('Custom Stylist Suggestion', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                ],
              ),
              const SizedBox(height: 12),
              Card(
                child: Padding(
                  padding: const EdgeInsets.all(16),
                  child: Text(
                    _generatedConcept!,
                    style: const TextStyle(fontSize: 14, height: 1.5),
                  ),
                ),
              )
            ]
          ],
        ),
      ),
    );
  }
}
