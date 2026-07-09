import React, { useState, useEffect } from 'react';
import { auth, db } from './lib/firebase';
import { onAuthStateChanged, signOut, signInAnonymously } from 'firebase/auth';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

// Subcomponents
import AuthModal from './components/AuthModal';
import AiChat from './components/AiChat';
import Stadiums from './components/Stadiums';
import Schedule from './components/Schedule';
import TravelPlanner from './components/TravelPlanner';
import MapsNearby from './components/MapsNearby';
import FanStudio from './components/FanStudio';
import News from './components/News';

// Static Data / Types
import { TRANSLATIONS, TEAMS } from './data';
import { UserProfile } from './types';

// Icons
import { 
  Home, 
  MessageSquare, 
  Calendar, 
  Compass, 
  Map, 
  Sparkles, 
  Newspaper, 
  Settings, 
  LogOut, 
  User, 
  Star, 
  Languages, 
  AlertCircle,
  Clock,
  MapPin,
  Trophy,
  ChevronRight,
  Flame,
  Globe
} from 'lucide-react';

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  // App States
  const [activeTab, setActiveTab] = useState<'home' | 'chat' | 'schedule' | 'stadiums' | 'travel' | 'maps' | 'studio' | 'news'>('home');
  const [language, setLanguage] = useState<'en' | 'es' | 'pt' | 'fr' | 'de'>('en');
  const [favoriteTeam, setFavoriteTeam] = useState<string>('United States');
  const [currentCity, setCurrentCity] = useState('New York/New Jersey');

  // Multi-lingual translations
  const t = TRANSLATIONS[language] || TRANSLATIONS['en'];

  // World Cup 2026 Final Countdown (July 19, 2026)
  const [countdown, setCountdown] = useState({ days: 10, hours: 0, mins: 0 });

  useEffect(() => {
    // Live countdown calculations to the Final on July 19, 2026
    const finalDate = new Date('2026-07-19T17:00:00-04:00').getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const diff = finalDate - now;

      if (diff <= 0) {
        setCountdown({ days: 0, hours: 0, mins: 0 });
        clearInterval(interval);
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        setCountdown({ days, hours, mins });
      }
    }, 60000);

    // Initial calculation
    const now = new Date().getTime();
    const diff = finalDate - now;
    if (diff > 0) {
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      setCountdown({ days, hours, mins });
    }

    return () => clearInterval(interval);
  }, []);

  // Firebase Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Authenticated. Load user profile from firestore if exists
        try {
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          if (userDoc.exists()) {
            const data = userDoc.data() as UserProfile;
            setUser(data);
            if (data.language) setLanguage(data.language);
            if (data.favoriteTeam) setFavoriteTeam(data.favoriteTeam);
          } else {
            // Fallback default
            const fallbackProfile: UserProfile = {
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              displayName: firebaseUser.displayName || 'Guest Fan',
              favoriteTeam: 'United States',
              language: 'en',
              savedStadiums: [],
              savedHotels: []
            };
            setUser(fallbackProfile);
          }
        } catch (err) {
          console.error('Error loading Firestore profile:', err);
        }
      } else {
        setUser(null);
      }
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Sync profile language changes
  const handleLanguageChange = async (newLang: 'en' | 'es' | 'pt' | 'fr' | 'de') => {
    setLanguage(newLang);
    if (user && !user.uid.startsWith('anonymous_')) {
      try {
        await updateDoc(doc(db, 'users', user.uid), { language: newLang });
      } catch (err) {
        console.error('Error updating language in Firestore:', err);
      }
    }
  };

  // Sync favorite team change
  const handleFavoriteTeamChange = async (newTeam: string) => {
    setFavoriteTeam(newTeam);
    if (user && !user.uid.startsWith('anonymous_')) {
      try {
        await updateDoc(doc(db, 'users', user.uid), { favoriteTeam: newTeam });
      } catch (err) {
        console.error('Error updating favorite team in Firestore:', err);
      }
    }
  };

  const handleGuestMode = async () => {
    try {
      setAuthLoading(true);
      const res = await signInAnonymously(auth);
      const guestProfile: UserProfile = {
        uid: res.user.uid,
        email: null,
        displayName: 'Guest Fan',
        favoriteTeam: 'United States',
        language: 'en',
        savedStadiums: [],
        savedHotels: []
      };
      setUser(guestProfile);
    } catch (err) {
      console.error(err);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
  };

  // Safe successes from sign in modal
  const handleAuthSuccess = (loadedUser: any) => {
    setUser(loadedUser);
  };

  return (
    <div id="app-root" className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row font-sans">
      
      {/* 1. Left Sidebar: Standard desktop navigation (hidden on mobile) */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 border-r border-slate-800 shrink-0 select-none">
        {/* App Branding */}
        <div className="p-5 border-b border-slate-800 flex items-center gap-3 bg-slate-950/40">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-emerald-300 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-emerald-500/20">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-extrabold text-white text-base tracking-tight leading-tight">FanVerse AI</h1>
            <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">FIFA 2026 Companion</span>
          </div>
        </div>

        {/* User Account Bar */}
        <div className="p-4 mx-3 my-4 bg-slate-950 border border-slate-800 rounded-2xl">
          {authLoading ? (
            <div className="h-10 flex items-center justify-center">
              <span className="w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : user ? (
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 text-xs font-bold">
                  {user.displayName?.[0] || <User className="w-4 h-4" />}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white truncate leading-tight">{user.displayName}</div>
                  <div className="text-[9px] text-slate-500 mt-0.5 truncate">{user.email || 'Guest Member'}</div>
                </div>
              </div>
              <button 
                onClick={handleLogout}
                className="p-1 text-slate-400 hover:text-rose-400 transition-colors cursor-pointer"
                title={t.logout}
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <button
                onClick={() => setShowAuthModal(true)}
                className="w-full bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-slate-950 font-bold py-2 rounded-xl text-xs transition-colors cursor-pointer text-center"
              >
                {t.login} / {t.signup}
              </button>
              <button
                onClick={handleGuestMode}
                className="w-full bg-slate-900 hover:bg-slate-800 text-slate-300 font-semibold py-1.5 rounded-xl text-[10px] transition-colors cursor-pointer border border-slate-850"
              >
                {t.guestMode}
              </button>
            </div>
          )}
        </div>

        {/* Desktop Sidebar Tabs */}
        <nav className="flex-1 px-3 space-y-1">
          <button
            onClick={() => setActiveTab('home')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'home' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white hover:bg-slate-850'
            }`}
          >
            <Home className="w-4 h-4" />
            <span>{t.home}</span>
          </button>

          <button
            onClick={() => setActiveTab('chat')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'chat' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white hover:bg-slate-850'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>{t.chatTitle}</span>
          </button>

          <button
            onClick={() => setActiveTab('schedule')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'schedule' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white hover:bg-slate-850'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>{t.schedule}</span>
          </button>

          <button
            onClick={() => setActiveTab('stadiums')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'stadiums' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white hover:bg-slate-850'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>{t.stadiums}</span>
          </button>

          <button
            onClick={() => setActiveTab('travel')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'travel' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white hover:bg-slate-850'
            }`}
          >
            <Map className="w-4 h-4" />
            <span>{t.travel}</span>
          </button>

          <button
            onClick={() => setActiveTab('maps')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'maps' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white hover:bg-slate-850'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>{t.maps}</span>
          </button>

          <button
            onClick={() => setActiveTab('studio')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'studio' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white hover:bg-slate-850'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>{t.fanStudio}</span>
          </button>

          <button
            onClick={() => setActiveTab('news')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'news' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white hover:bg-slate-850'
            }`}
          >
            <Newspaper className="w-4 h-4" />
            <span>{t.news}</span>
          </button>
        </nav>

        {/* Global Language Toggle */}
        <div className="p-4 border-t border-slate-800 flex items-center justify-between">
          <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-1">
            <Languages className="w-3.5 h-3.5 text-emerald-400" />
            Locale
          </span>
          <select
            value={language}
            onChange={(e) => handleLanguageChange(e.target.value as any)}
            className="bg-slate-950 border border-slate-850 text-slate-300 text-xs rounded-lg px-2 py-1 focus:outline-none focus:border-emerald-500 cursor-pointer"
          >
            <option value="en">EN</option>
            <option value="es">ES</option>
            <option value="pt">PT</option>
            <option value="fr">FR</option>
            <option value="de">DE</option>
          </select>
        </div>
      </aside>

      {/* 2. Mobile Header Bar (hidden on desktop) */}
      <header className="md:hidden bg-slate-900 border-b border-slate-800 p-4 flex items-center justify-between select-none shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 to-emerald-300 flex items-center justify-center text-slate-950 font-black shadow-md">
            <Trophy className="w-4 h-4" />
          </div>
          <div>
            <h1 className="font-extrabold text-white text-sm">FanVerse AI</h1>
          </div>
        </div>

        {/* Quick mobile language & login shortcut */}
        <div className="flex items-center gap-2">
          <select
            value={language}
            onChange={(e) => handleLanguageChange(e.target.value as any)}
            className="bg-slate-950 border border-slate-850 text-slate-300 text-xs rounded-lg px-1.5 py-1 focus:outline-none"
          >
            <option value="en">EN</option>
            <option value="es">ES</option>
            <option value="pt">PT</option>
            <option value="fr">FR</option>
            <option value="de">DE</option>
          </select>

          {user ? (
            <button
              onClick={handleLogout}
              className="p-1.5 bg-slate-950 rounded-lg text-slate-400 hover:text-white"
            >
              <LogOut className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => setShowAuthModal(true)}
              className="bg-emerald-500 text-slate-950 font-bold px-3 py-1 rounded-lg text-xs"
            >
              {t.login}
            </button>
          )}
        </div>
      </header>

      {/* 3. Main Workspace Area */}
      <main className="flex-1 flex flex-col p-4 md:p-6 overflow-hidden min-h-0">
        {activeTab === 'home' ? (
          /* Personalized Dashboard */
          <div className="h-full overflow-y-auto space-y-6 pr-1 pb-6">
            
            {/* Top Billboard: Countdown & Title */}
            <div className="relative overflow-hidden bg-slate-900 border border-slate-850 rounded-3xl p-6 shadow-xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-teal-500/5 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                <div className="space-y-1.5 max-w-lg">
                  <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 animate-bounce" />
                    World Cup 2026 is LIVE!
                  </span>
                  <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight leading-tight">
                    {t.welcome}, {user?.displayName || 'Fan'}!
                  </h2>
                  <p className="text-slate-400 text-xs md:text-sm">
                    {t.tagline}
                  </p>
                </div>

                {/* Live Countdown Grid to the Final */}
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 shrink-0 min-w-[200px] shadow">
                  <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-1 mb-2">
                    <Clock className="w-3.5 h-3.5 text-emerald-400" />
                    Grand Final July 19
                  </div>
                  <div className="grid grid-cols-3 gap-2.5 text-center">
                    <div>
                      <div className="text-lg font-black text-white">{countdown.days}</div>
                      <div className="text-[9px] text-slate-500 uppercase">{t.days}</div>
                    </div>
                    <div>
                      <div className="text-lg font-black text-white">{countdown.hours}</div>
                      <div className="text-[9px] text-slate-500 uppercase">{t.hours}</div>
                    </div>
                    <div>
                      <div className="text-lg font-black text-white">{countdown.mins}</div>
                      <div className="text-[9px] text-slate-500 uppercase">{t.mins}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Favorite Team Personalization Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-900 border border-slate-850 rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-white text-sm flex items-center gap-2 mb-1">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    {t.favTeam}
                  </h4>
                  <p className="text-slate-400 text-xs">Set your team to highlight games and customize banners.</p>
                </div>

                <div className="mt-4 flex gap-2">
                  <select
                    value={favoriteTeam}
                    onChange={(e) => handleFavoriteTeamChange(e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 cursor-pointer"
                  >
                    {TEAMS.map(team => (
                      <option key={team.code} value={team.name}>{team.flag} {team.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Host City preference / Weather banner */}
              <div className="bg-slate-900 border border-slate-850 rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-white text-sm flex items-center gap-2 mb-1">
                    <MapPin className="w-4 h-4 text-emerald-400" />
                    Your Host City base
                  </h4>
                  <p className="text-slate-400 text-xs">Choose your home-base city for nearby hotels & transit passes.</p>
                </div>

                <div className="mt-4 flex gap-2">
                  <select
                    value={currentCity}
                    onChange={(e) => setCurrentCity(e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 cursor-pointer"
                  >
                    <option value="New York/New Jersey">New York/New Jersey Metro</option>
                    <option value="Los Angeles">Los Angeles (Inglewood)</option>
                    <option value="Mexico City">Mexico City</option>
                    <option value="Toronto">Toronto, Canada</option>
                    <option value="Atlanta">Atlanta, Georgia</option>
                    <option value="Miami">Miami, Florida</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Quick Action Bento Grid Shortcut tiles */}
            <div className="space-y-3">
              <h4 className="font-extrabold text-white text-sm">Explore FanVerse Tools</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                
                <button
                  onClick={() => setActiveTab('chat')}
                  className="bg-slate-900 border border-slate-850 hover:border-emerald-500/20 rounded-2xl p-4 text-left cursor-pointer transition-all duration-300 group hover:-translate-y-0.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3">
                    <MessageSquare className="w-5 h-5 group-hover:rotate-6 transition-transform" />
                  </div>
                  <div className="font-bold text-white text-xs">AI Chatbot</div>
                  <div className="text-[10px] text-slate-500 mt-1">Multi-turn Fan Companion</div>
                </button>

                <button
                  onClick={() => setActiveTab('travel')}
                  className="bg-slate-900 border border-slate-850 hover:border-emerald-500/20 rounded-2xl p-4 text-left cursor-pointer transition-all duration-300 group hover:-translate-y-0.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3">
                    <Compass className="w-5 h-5 group-hover:rotate-6 transition-transform" />
                  </div>
                  <div className="font-bold text-white text-xs">Smart Planner</div>
                  <div className="text-[10px] text-slate-500 mt-1">AI 3-Day Itineraries</div>
                </button>

                <button
                  onClick={() => setActiveTab('studio')}
                  className="bg-slate-900 border border-slate-850 hover:border-emerald-500/20 rounded-2xl p-4 text-left cursor-pointer transition-all duration-300 group hover:-translate-y-0.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3">
                    <Sparkles className="w-5 h-5 group-hover:rotate-6 transition-transform" />
                  </div>
                  <div className="font-bold text-white text-xs">Fan Studio</div>
                  <div className="text-[10px] text-slate-500 mt-1">Custom Posters & Selfies</div>
                </button>

                <button
                  onClick={() => setActiveTab('maps')}
                  className="bg-slate-900 border border-slate-850 hover:border-emerald-500/20 rounded-2xl p-4 text-left cursor-pointer transition-all duration-300 group hover:-translate-y-0.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3">
                    <Globe className="w-5 h-5 group-hover:rotate-6 transition-transform" />
                  </div>
                  <div className="font-bold text-white text-xs">Nearby spots</div>
                  <div className="text-[10px] text-slate-500 mt-1">Food & Hotel Pins</div>
                </button>

              </div>
            </div>

            {/* Stadium highlight cards */}
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <h4 className="font-extrabold text-white text-sm">Host Venues Showcase</h4>
                <button
                  onClick={() => setActiveTab('stadiums')}
                  className="text-emerald-400 hover:text-emerald-300 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                >
                  View All
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div 
                  onClick={() => setActiveTab('stadiums')}
                  className="bg-slate-900 border border-slate-850 hover:border-emerald-500/20 rounded-2xl overflow-hidden cursor-pointer transition-all"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=600&auto=format&fit=crop&q=60" 
                    alt="MetLife" 
                    className="w-full h-32 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-3.5">
                    <h5 className="font-bold text-white text-sm">MetLife Stadium</h5>
                    <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider mt-1">Host of the 2026 Grand Final</p>
                  </div>
                </div>

                <div 
                  onClick={() => setActiveTab('stadiums')}
                  className="bg-slate-900 border border-slate-850 hover:border-emerald-500/20 rounded-2xl overflow-hidden cursor-pointer transition-all"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1518063319789-7217e6706b04?w=600&auto=format&fit=crop&q=60" 
                    alt="SoFi" 
                    className="w-full h-32 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-3.5">
                    <h5 className="font-bold text-white text-sm">SoFi Stadium</h5>
                    <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider mt-1">Hosts Opening US Matches</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        ) : activeTab === 'chat' ? (
          <AiChat language={language} favoriteTeam={favoriteTeam} translations={t} />
        ) : activeTab === 'schedule' ? (
          <Schedule favoriteTeam={favoriteTeam} translations={t} />
        ) : activeTab === 'stadiums' ? (
          <Stadiums translations={t} />
        ) : activeTab === 'travel' ? (
          <TravelPlanner user={user} translations={t} />
        ) : activeTab === 'maps' ? (
          <MapsNearby translations={t} />
        ) : activeTab === 'studio' ? (
          <FanStudio translations={t} language={language} />
        ) : (
          <News translations={t} />
        )}
      </main>

      {/* 4. Mobile Bottom Navigation bar (hidden on desktop) */}
      <nav className="md:hidden bg-slate-900 border-t border-slate-800 px-2 py-1.5 flex justify-between select-none shrink-0">
        <button
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all cursor-pointer ${
            activeTab === 'home' ? 'text-emerald-400' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[9px] font-semibold">{t.home}</span>
        </button>

        <button
          onClick={() => setActiveTab('chat')}
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all cursor-pointer ${
            activeTab === 'chat' ? 'text-emerald-400' : 'text-slate-400 hover:text-white'
          }`}
        >
          <MessageSquare className="w-5 h-5" />
          <span className="text-[9px] font-semibold">AI Chat</span>
        </button>

        <button
          onClick={() => setActiveTab('travel')}
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all cursor-pointer ${
            activeTab === 'travel' ? 'text-emerald-400' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Compass className="w-5 h-5" />
          <span className="text-[9px] font-semibold">{t.travel}</span>
        </button>

        <button
          onClick={() => setActiveTab('studio')}
          className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all cursor-pointer ${
            activeTab === 'studio' ? 'text-emerald-400' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Sparkles className="w-5 h-5" />
          <span className="text-[9px] font-semibold">Studio</span>
        </button>

        {/* More Options Selector Dropdown for other tabs on mobile */}
        <select
          value={activeTab === 'schedule' || activeTab === 'stadiums' || activeTab === 'maps' || activeTab === 'news' ? activeTab : 'more'}
          onChange={(e) => {
            if (e.target.value !== 'more') {
              setActiveTab(e.target.value as any);
            }
          }}
          className="bg-transparent border-none text-slate-400 hover:text-white text-[11px] font-semibold py-1 px-2.5 focus:outline-none"
        >
          <option value="more" disabled>More</option>
          <option value="schedule">{t.schedule}</option>
          <option value="stadiums">{t.stadiums}</option>
          <option value="maps">{t.maps}</option>
          <option value="news">{t.news}</option>
        </select>
      </nav>

      {/* Auth Modal Trigger */}
      {showAuthModal && (
        <AuthModal 
          onClose={() => setShowAuthModal(false)}
          onSuccess={handleAuthSuccess}
          translations={t}
        />
      )}

    </div>
  );
}
