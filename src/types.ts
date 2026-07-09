export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  favoriteTeam: string | null;
  language: 'en' | 'es' | 'pt' | 'fr' | 'de';
  savedStadiums: string[];
  savedHotels: string[];
}

export interface Match {
  id: string;
  teamA: string;
  teamB: string;
  codeA: string;
  codeB: string;
  date: string;
  time: string;
  stadium: string;
  city: string;
  group: string;
  stage: 'Group Stage' | 'Round of 32' | 'Round of 16' | 'Quarter-finals' | 'Semi-finals' | 'Third-place play-off' | 'Final';
}

export interface Stadium {
  id: string;
  name: string;
  city: string;
  country: 'USA' | 'Mexico' | 'Canada';
  capacity: string;
  opened: string;
  homeTeam: string;
  latitude: number;
  longitude: number;
  description: string;
  image: string;
  transitGuide: string[];
  tips: string[];
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: 'Tournament' | 'Teams' | 'Tickets' | 'Host Cities' | 'Fan Events';
  date: string;
  image: string;
  source: string;
}

export interface TravelItinerary {
  id: string;
  userId: string;
  origin: string;
  destinationCity: string;
  startDate: string;
  endDate: string;
  favoriteTeam: string;
  stadium: string;
  hotelName: string;
  activities: {
    day: number;
    title: string;
    description: string;
    time: string;
    type: 'match' | 'hotel' | 'food' | 'sightseeing' | 'transit';
  }[];
}

export interface HotelRestaurant {
  id: string;
  name: string;
  type: 'hotel' | 'restaurant';
  city: string;
  rating: number;
  price: '$$' | '$$$' | '$$$$';
  cuisineOrAmenity: string;
  address: string;
  phone: string;
  distanceToStadium: string;
  latitude: number;
  longitude: number;
}
