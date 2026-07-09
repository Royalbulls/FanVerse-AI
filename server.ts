import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Helper to initialize GoogleGenAI client lazily and safely
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim() === '') {
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

// 1. AI Chat Assistant Proxy Route
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, language, favoriteTeam, currentCity } = req.body;
    
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Invalid messages array provided' });
    }

    const ai = getGeminiClient();
    const systemInstruction = `You are "FanVerse AI Assistant", an elite, enthusiastic, bilingual travel and fan companion for the FIFA World Cup 2026 (hosted across USA, Mexico, and Canada).
Your goal is to help football fans with stadium exploration, match schedules, public transport, nearby hotels & food, and general tournament inquiries.
Language context: The user prefers communication in ${language || 'English'}.
User Favorite Team context: ${favoriteTeam || 'None selected'}.
User Current Location context: ${currentCity || 'Unknown / Not provided'}.

Please provide highly specific details. Here is crucial background information about the 16 host stadiums:
- MetLife Stadium in East Rutherford (NY/NJ): Hosts the FINAL on July 19, 2026. Cashless. NJ Transit trains from Secaucus.
- SoFi Stadium in Los Angeles: Hosts opening matches, cutting-edge Infinity Screen, Metro C Line shuttle.
- Estadio Azteca in Mexico City: Historic 3rd opening match stage, altitude 2,240m, delicious street food nearby.
- BMO Field in Toronto: Lakeshore West GO Train to Exhibition, beautiful lake view, expanded capacity.
- Mercedes-Benz Stadium in Atlanta: Cheap concessions ($2 hot dogs), MARTA train, retractable pinwheel roof.
- Hard Rock Stadium in Miami: Art murals, canopy cover, Brightline shuttle.

If the GEMINI_API_KEY is not configured or fails, let the user know they can configure their key in the Secrets Panel of the AI Studio UI to unlock real-time internet search grounding and real AI responses, but still provide helpful static match schedules or local stadium facts.`;

    if (!ai) {
      // Simulate/Fallback Response if no API Key configured
      const lastUserMessage = messages[messages.length - 1]?.content?.toLowerCase() || '';
      let reply = '';

      if (lastUserMessage.includes('stadium') || lastUserMessage.includes('metlife') || lastUserMessage.includes('sofi')) {
        reply = `[Simulated Assistant (Add GEMINI_API_KEY in secrets for live AI)]
MetLife Stadium (NY/NJ) hosts the FIFA World Cup 2026 Final on July 19, 2026! It is 100% cashless. For public transit, use the NJ Transit Meadowlands Rail Line from Secaucus Junction.
SoFi Stadium (LA) hosts USA's opening matches. You can ride the Metro C Line and take the free stadium shuttle.
Would you like me to guide you to hotels or specific transit paths?`;
      } else if (lastUserMessage.includes('hotel') || lastUserMessage.includes('restaurant') || lastUserMessage.includes('food')) {
        reply = `[Simulated Assistant (Add GEMINI_API_KEY in secrets for live AI)]
In NY/NJ, I highly recommend 'The Stadium Sports Grill' (0.8 miles away) and 'Redds Restaurant & Pub' which operates a shuttle.
In CDMX near Estadio Azteca, try 'El Cardenal Cantina Azteca' for authentic fine Mexican dining.
I can help you build an itinerary in the "Travel" tab!`;
      } else if (lastUserMessage.includes('schedule') || lastUserMessage.includes('match') || lastUserMessage.includes('play')) {
        reply = `[Simulated Assistant (Add GEMINI_API_KEY in secrets for live AI)]
Here are some blockbuster matches:
- June 12, 2026: USA vs Mexico at SoFi Stadium, Los Angeles.
- June 14, 2026: Argentina vs France at MetLife Stadium, NY/NJ.
- June 16, 2026: Spain vs Portugal at Estadio Azteca, Mexico City.
Check the "Schedule" tab for full timings!`;
      } else {
        reply = `[Simulated Assistant (Add GEMINI_API_KEY in secrets for live AI)]
Hello! I am your World Cup 2026 companion. I noticed that the GEMINI_API_KEY is not yet set in your environment.
Once configured via the Secrets panel, I can perform live search grounding to provide real-time updates.
Currently, I can recommend host cities (like New York, Los Angeles, Mexico City, Toronto, Atlanta, Miami), details for all 16 stadiums, public transportation, and assist with custom fan posters!`;
      }

      return res.json({ response: reply });
    }

    // Prepare Gemini Content format from client messages
    const formattedContents = messages.map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }));

    // Generate content using gemini-3.5-flash with Google Search grounding enabled!
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: formattedContents,
      config: {
        systemInstruction,
        // Enable Google Search grounding so fans get the absolute latest dates and transit rules!
        tools: [{ googleSearch: {} }],
        temperature: 0.7,
      }
    });

    const replyText = response.text || 'I am sorry, I could not generate a response.';
    return res.json({ response: replyText });

  } catch (error: any) {
    console.error('Gemini chat proxy error:', error);
    return res.status(500).json({ error: error.message || 'Error communicating with Gemini' });
  }
});

// 2. Smart AI Travel Itinerary Route
app.post('/api/generate-itinerary', async (req, res) => {
  try {
    const { origin, destinationCity, startDate, endDate, favoriteTeam, stadium } = req.body;

    if (!origin || !destinationCity) {
      return res.status(400).json({ error: 'Origin and destination are required' });
    }

    const ai = getGeminiClient();

    const prompt = `Create a highly tailored 3-day match-day travel itinerary for a FIFA World Cup 2026 fan.
- Origin City: ${origin}
- Destination City: ${destinationCity}
- Match Venue: ${stadium || 'Host Stadium'}
- Dates: From ${startDate} to ${endDate}
- Favorite Team: ${favoriteTeam || 'None selected'}

Format the output strictly as a JSON list of activities containing exactly 5 items (spread over the days) in this format:
[
  {
    "day": 1,
    "title": "...",
    "description": "...",
    "time": "...",
    "type": "transit" // can be 'match', 'hotel', 'food', 'sightseeing', 'transit'
  }
]
Only output valid JSON. Do not include markdown codeblocks or any additional text.`;

    if (!ai) {
      // Return beautiful simulated itinerary if no API key
      const mockActivities = [
        {
          day: 1,
          title: `Arrival in ${destinationCity} & Hotel Check-in`,
          description: `Fly in from ${origin} and check into a cozy local hotel. Head out to the FIFA Fan Festival to catch other live matches on the giant screens.`,
          time: '14:00',
          type: 'hotel'
        },
        {
          day: 1,
          title: 'Dinner at Stadium Sports Grill',
          description: 'Savor local hospitality, meet fellow fans from both teams, and swap match predictions over amazing food.',
          time: '19:00',
          type: 'food'
        },
        {
          day: 2,
          title: `Matchday Transit to ${stadium || 'World Cup Stadium'}`,
          description: 'Board the complimentary match-day light rail or shuttle with your digital FanTransit Pass. Join the fan march into the stadium!',
          time: '14:30',
          type: 'transit'
        },
        {
          day: 2,
          title: 'FIFA World Cup 2026 Match!',
          description: `Kick-off! Witness world-class action live in the stands. Make sure to wear your favorite ${favoriteTeam || 'national'} team jersey!`,
          time: '18:00',
          type: 'match'
        },
        {
          day: 3,
          title: `Sights of ${destinationCity} & Departure`,
          description: 'Grab breakfast, explore some iconic local sights, buy World Cup merchandise, and head to the airport for your flight back to ' + origin + '.',
          time: '10:00',
          type: 'sightseeing'
        }
      ];
      return res.json({ activities: mockActivities });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.5,
      }
    });

    const rawJson = response.text || '[]';
    // Parse to ensure it is valid
    const cleanJson = JSON.parse(rawJson.replace(/```json|```/g, '').trim());
    return res.json({ activities: cleanJson });

  } catch (error: any) {
    console.error('Gemini itinerary generator error:', error);
    // Return mock on parse error or generic failure to keep app highly usable and bulletproof
    const fallbackActivities = [
      {
        day: 1,
        title: 'Arrival & Hotel Check-in',
        description: `Check into your premium hotel in ${req.body.destinationCity}. Set up your fan base camp and enjoy the vibrant matchday atmosphere.`,
        time: '15:00',
        type: 'hotel'
      },
      {
        day: 2,
        title: 'Stadium Transit & Match Day',
        description: `Take public transportation to ${req.body.stadium || 'the Stadium'} with your digital travel pass. Arrive early for the fan village!`,
        time: '16:00',
        type: 'match'
      },
      {
        day: 3,
        title: 'Sightseeing & Departure',
        description: `Explore the beautiful city and head back to ${req.body.origin} after an unforgettable World Cup experience.`,
        time: '11:00',
        type: 'sightseeing'
      }
    ];
    return res.json({ activities: fallbackActivities });
  }
});


// 3. Mount Vite Dev Middleware or Serve Production Build Assets
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FanVerse AI backend running on http://localhost:${PORT}`);
  });
}

startServer();
