import 'package:flutter/material.dart';

class NewsScreen extends StatelessWidget {
  const NewsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final newsList = [
      {
        'title': 'MetLife Stadium prepares massive natural grass field rollout for 2026 Final',
        'source': 'FIFA Media',
        'time': '2 hours ago',
        'category': 'Stadiums',
        'content': 'Engineers have begun preparing the state-of-the-art grass system at East Rutherford to comply with FIFA elite tournament specifications...',
      },
      {
        'title': 'How to secure Phase 2 Tickets for regional group stage games starting next week',
        'source': 'FanVerse Tickets',
        'time': '5 hours ago',
        'category': 'Tickets',
        'content': 'The next batch of general public tickets goes on sale with high priority given to registered national supporter club members. Pre-registration steps inside...',
      },
      {
        'title': 'Opening match at Estadio Azteca expects record crowd of over 85,000 fans',
        'source': 'Mexico News',
        'time': '1 day ago',
        'category': 'Matchday',
        'content': 'The historic arena is set to make history as the first stadium to host opening games in three distinct editions of the FIFA World Cup tournament...',
      },
      {
        'title': 'Vancouver host transit lines expanded with dedicated zero-emission shuttle fleets',
        'source': 'Transit Canada',
        'time': '2 days ago',
        'category': 'Transit',
        'content': 'City officials have finalized plans for a 24/7 dedicated shuttle corridor between downtown transit centers and BC Place to ensure seamless fan flow...',
      }
    ];

    return Scaffold(
      appBar: AppBar(
        title: const Text('📰 LATEST NEWS 2026'),
      ),
      body: ListView.builder(
        itemCount: newsList.length,
        padding: const EdgeInsets.all(16),
        itemBuilder: (context, idx) {
          final news = newsList[idx];
          return Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                        decoration: BoxDecoration(
                          color: Colors.blue.withOpacity(0.15),
                          borderRadius: BorderRadius.circular(6),
                        ),
                        child: Text(
                          news['category']!.toUpperCase(),
                          style: const TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: Colors.blue),
                        ),
                      ),
                      Text(
                        news['time']!,
                        style: const TextStyle(fontSize: 11, color: Colors.grey),
                      )
                    ],
                  ),
                  const SizedBox(height: 12),
                  Text(
                    news['title']!,
                    style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
                  ),
                  const SizedBox(height: 8),
                  Text(
                    news['content']!,
                    style: const TextStyle(fontSize: 13, color: Colors.grey, height: 1.4),
                  ),
                  const SizedBox(height: 12),
                  Row(
                    children: [
                      const Icon(Icons.source_rounded, size: 14, color: Colors.grey),
                      const SizedBox(width: 4),
                      Text(
                        news['source']!,
                        style: const TextStyle(fontSize: 11, color: Colors.grey, fontWeight: FontWeight.bold),
                      )
                    ],
                  )
                ],
              ),
            ),
          );
        },
      ),
    );
  }
}
