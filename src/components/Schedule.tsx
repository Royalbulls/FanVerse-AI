import React, { useState } from 'react';
import { MATCH_SCHEDULE } from '../data';
import { Calendar, MapPin, Award, CheckCircle2, Star } from 'lucide-react';

interface ScheduleProps {
  favoriteTeam: string | null;
  translations: any;
}

export default function Schedule({ favoriteTeam, translations }: ScheduleProps) {
  const [filterCity, setFilterCity] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const CITIES = ['All', 'Los Angeles', 'Toronto', 'New York/New Jersey', 'Atlanta', 'Mexico City', 'Miami'];

  const filteredMatches = MATCH_SCHEDULE.filter((match) => {
    const matchesCity = filterCity === 'All' || match.city === filterCity;
    const matchesSearch = 
      match.teamA.toLowerCase().includes(searchQuery.toLowerCase()) || 
      match.teamB.toLowerCase().includes(searchQuery.toLowerCase()) || 
      match.stadium.toLowerCase().includes(searchQuery.toLowerCase()) || 
      match.group.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCity && matchesSearch;
  });

  return (
    <div className="h-full flex flex-col space-y-4">
      {/* Header */}
      <div className="p-4 bg-slate-900 border border-slate-850 rounded-2xl">
        <h3 className="font-bold text-white text-base mb-1">{translations.schedule}</h3>
        <p className="text-slate-400 text-xs">Official fixtures and matches. Favorite team games are starred for quick access.</p>
      </div>

      {/* Filter and Search controls */}
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={translations.searchPlaceholder}
          className="flex-1 bg-slate-900 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
        />
        
        <select
          value={filterCity}
          onChange={(e) => setFilterCity(e.target.value)}
          className="bg-slate-900 border border-slate-850 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
        >
          {CITIES.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      {/* Match Listing */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1 scrollbar-thin">
        {filteredMatches.length === 0 ? (
          <div className="text-center py-12 bg-slate-900/50 border border-slate-850 rounded-2xl">
            <Calendar className="w-10 h-10 text-slate-600 mx-auto mb-2" />
            <p className="text-slate-400 text-sm font-medium">No matches found matching filters</p>
          </div>
        ) : (
          filteredMatches.map((match) => {
            const isFavA = favoriteTeam && match.teamA.toLowerCase().includes(favoriteTeam.toLowerCase());
            const isFavB = favoriteTeam && match.teamB.toLowerCase().includes(favoriteTeam.toLowerCase());
            const isFavoriteMatch = isFavA || isFavB;

            return (
              <div
                key={match.id}
                className={`bg-slate-900 border rounded-2xl p-4 transition-all hover:scale-[1.01] ${
                  isFavoriteMatch
                    ? 'border-emerald-500 shadow-md shadow-emerald-500/5'
                    : 'border-slate-850'
                }`}
              >
                {/* Match Info Header */}
                <div className="flex items-center justify-between text-[11px] mb-3">
                  <span className="text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                    {match.group}
                  </span>
                  
                  <div className="flex items-center gap-2 text-slate-400">
                    <span className="font-semibold">{match.date}</span>
                    <span className="text-slate-600">•</span>
                    <span>{match.time}</span>
                  </div>
                </div>

                {/* Main Matchup Arena */}
                <div className="grid grid-cols-7 items-center my-2">
                  {/* Team A */}
                  <div className="col-span-3 text-center flex flex-col items-center">
                    <div className="w-12 h-12 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-center text-2xl shadow-sm">
                      {/* Simulated Team Badge using text flags */}
                      {match.codeA === 'USA' ? '🇺🇸' : 
                       match.codeA === 'MEX' ? '🇲🇽' : 
                       match.codeA === 'CAN' ? '🇨🇦' : 
                       match.codeA === 'ITA' ? '🇮🇹' : 
                       match.codeA === 'ARG' ? '🇦🇷' : 
                       match.codeA === 'FRA' ? '🇫🇷' : 
                       match.codeA === 'BRA' ? '🇧🇷' : 
                       match.codeA === 'GER' ? '🇩🇪' : 
                       match.codeA === 'ESP' ? '🇪🇸' : 
                       match.codeA === 'POR' ? '🇵🇹' : 
                       match.codeA === 'ENG' ? '🇬🇧' : 
                       match.codeA === 'JPN' ? '🇯🇵' : '🏆'}
                    </div>
                    <span className={`text-xs font-bold mt-2 leading-snug truncate w-full ${isFavA ? 'text-emerald-400' : 'text-white'}`}>
                      {match.teamA}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">{match.codeA}</span>
                  </div>

                  {/* VS */}
                  <div className="col-span-1 text-center">
                    <span className="text-xs font-black text-slate-500 bg-slate-950 border border-slate-850 px-2 py-1 rounded-lg">
                      VS
                    </span>
                  </div>

                  {/* Team B */}
                  <div className="col-span-3 text-center flex flex-col items-center">
                    <div className="w-12 h-12 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-center text-2xl shadow-sm">
                      {match.codeB === 'USA' ? '🇺🇸' : 
                       match.codeB === 'MEX' ? '🇲🇽' : 
                       match.codeB === 'CAN' ? '🇨🇦' : 
                       match.codeB === 'ITA' ? '🇮🇹' : 
                       match.codeB === 'ARG' ? '🇦🇷' : 
                       match.codeB === 'FRA' ? '🇫🇷' : 
                       match.codeB === 'BRA' ? '🇧🇷' : 
                       match.codeB === 'GER' ? '🇩🇪' : 
                       match.codeB === 'ESP' ? '🇪🇸' : 
                       match.codeB === 'POR' ? '🇵🇹' : 
                       match.codeB === 'ENG' ? '🇬🇧' : 
                       match.codeB === 'JPN' ? '🇯🇵' : '🏆'}
                    </div>
                    <span className={`text-xs font-bold mt-2 leading-snug truncate w-full ${isFavB ? 'text-emerald-400' : 'text-white'}`}>
                      {match.teamB}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">{match.codeB}</span>
                  </div>
                </div>

                {/* Arena/Stadium Details Footer */}
                <div className="mt-4 pt-3 border-t border-slate-800/50 flex items-center justify-between text-[11px] text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate">{match.stadium} • {match.city}</span>
                  </div>

                  {isFavoriteMatch && (
                    <div className="flex items-center gap-1 text-emerald-400 font-semibold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-lg shrink-0">
                      <Star className="w-3 h-3 fill-emerald-400" />
                      <span>{translations.favorites}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
