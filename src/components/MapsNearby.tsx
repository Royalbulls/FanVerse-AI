import React, { useState } from 'react';
import { NEARBY_PLACES, STADIUMS } from '../data';
import { HotelRestaurant } from '../types';
import { MapPin, Phone, Star, Coffee, Bed, ArrowRight, Navigation, RefreshCw } from 'lucide-react';

interface MapsNearbyProps {
  translations: any;
}

export default function MapsNearby({ translations }: MapsNearbyProps) {
  const [selectedCity, setSelectedCity] = useState('East Rutherford (NY/NJ)');
  const [filterType, setFilterType] = useState<'all' | 'hotel' | 'restaurant'>('all');
  const [hoveredPlace, setHoveredPlace] = useState<string | null>(null);

  const CITIES = [
    'East Rutherford (NY/NJ)',
    'Inglewood (Los Angeles)',
    'Mexico City'
  ];

  const filteredPlaces = NEARBY_PLACES.filter((place) => {
    const cityMatches = place.city === selectedCity;
    const typeMatches = filterType === 'all' || place.type === filterType;
    return cityMatches && typeMatches;
  });

  const activeStadium = STADIUMS.find(s => s.city.includes(selectedCity.split(' ')[0]) || selectedCity.includes(s.city));

  return (
    <div className="h-full flex flex-col space-y-4">
      {/* Header Controls */}
      <div className="p-4 bg-slate-900 border border-slate-850 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-white text-base mb-1">{translations.nearbyHotels}</h3>
          <p className="text-slate-400 text-xs">Discover highly-vetted places and transport centers closest to your host venue.</p>
        </div>

        {/* City Switcher */}
        <select
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
        >
          {CITIES.map(city => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
      </div>

      {/* Main Map & Places Layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 overflow-hidden min-h-0">
        {/* Left Column: Interactive Map Mockup */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-850 rounded-2xl overflow-hidden relative flex flex-col">
          {/* Header */}
          <div className="p-3 bg-slate-950/80 border-b border-slate-850 flex items-center justify-between z-10">
            <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1">
              <Navigation className="w-3.5 h-3.5 text-emerald-400" />
              Interactive Fan Map
            </span>
            <span className="text-[10px] text-emerald-400 font-medium">Google Maps API Grid</span>
          </div>

          {/* Map canvas container */}
          <div className="flex-1 bg-slate-950 p-4 flex items-center justify-center relative select-none">
            {/* Highly visual map elements representing roads and venues */}
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]" />
            
            {/* Draw Roads */}
            <div className="absolute left-1/4 top-0 bottom-0 w-1 bg-slate-850" />
            <div className="absolute left-0 right-0 top-1/3 h-1 bg-slate-850" />
            <div className="absolute left-0 right-0 top-2/3 h-1 bg-slate-850" />

            {/* Stadium Marker (Centerpiece) */}
            {activeStadium && (
              <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-emerald-500/15 border border-emerald-500 p-2.5 rounded-2xl flex flex-col items-center shadow-lg shadow-emerald-500/10 z-20 animate-pulse">
                <MapPin className="w-6 h-6 text-emerald-400 fill-emerald-400" />
                <span className="text-[10px] font-bold text-white mt-1 uppercase truncate max-w-[120px]">{activeStadium.name}</span>
              </div>
            )}

            {/* Places Markers */}
            {filteredPlaces.map((place, index) => {
              // Distribute markers deterministically on map grid
              const leftPos = `${20 + (index * 25) % 60}%`;
              const topPos = `${55 + (index * 15) % 40}%`;
              const isHovered = hoveredPlace === place.id;

              return (
                <div
                  key={place.id}
                  style={{ left: leftPos, top: topPos }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer z-10"
                  onMouseEnter={() => setHoveredPlace(place.id)}
                  onMouseLeave={() => setHoveredPlace(null)}
                >
                  <div className={`p-2 rounded-xl border flex items-center justify-center transition-all shadow-md ${
                    isHovered 
                      ? 'bg-emerald-400 border-emerald-400 scale-110 text-slate-950 z-30' 
                      : 'bg-slate-900 border-slate-700 text-emerald-400'
                  }`}>
                    {place.type === 'hotel' ? <Bed className="w-4 h-4" /> : <Coffee className="w-4 h-4" />}
                  </div>
                  
                  {/* Tooltip on marker hover */}
                  <div className={`absolute bottom-8 bg-slate-900 border border-slate-800 text-white text-[10px] py-1 px-2 rounded-lg font-bold shadow-xl transition-opacity whitespace-nowrap ${
                    isHovered ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                  }`}>
                    {place.name} ({place.distanceToStadium})
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Route Info */}
          <div className="p-3 bg-slate-950 border-t border-slate-850 flex items-center justify-between text-[11px] text-slate-400 font-mono">
            <span>Stadium Latitude: {activeStadium?.latitude || '40.81'}</span>
            <span>Longitude: {activeStadium?.longitude || '-74.07'}</span>
          </div>
        </div>

        {/* Right Column: Places List */}
        <div className="lg:col-span-5 flex flex-col min-h-0">
          {/* Sub tabs */}
          <div className="flex gap-1.5 p-1 bg-slate-900 rounded-xl mb-3 border border-slate-850">
            <button
              onClick={() => setFilterType('all')}
              className={`flex-1 text-center py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                filterType === 'all' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              All Places
            </button>
            <button
              onClick={() => setFilterType('hotel')}
              className={`flex-1 text-center py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                filterType === 'hotel' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              Hotels
            </button>
            <button
              onClick={() => setFilterType('restaurant')}
              className={`flex-1 text-center py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                filterType === 'restaurant' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              Food & Bars
            </button>
          </div>

          {/* Scrollable list */}
          <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 pb-2">
            {filteredPlaces.length === 0 ? (
              <div className="text-center py-12 bg-slate-900/50 border border-slate-850 rounded-xl text-slate-400 text-xs">
                No nearby spots listed for this area.
              </div>
            ) : (
              filteredPlaces.map((place) => (
                <div
                  key={place.id}
                  onMouseEnter={() => setHoveredPlace(place.id)}
                  onMouseLeave={() => setHoveredPlace(null)}
                  className={`bg-slate-900 border rounded-xl p-3.5 transition-all flex flex-col justify-between cursor-default ${
                    hoveredPlace === place.id ? 'border-emerald-500 shadow-md shadow-emerald-500/5' : 'border-slate-850'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className={`inline-block px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider mb-1.5 ${
                        place.type === 'hotel' 
                          ? 'bg-sky-500/10 border border-sky-500/20 text-sky-400' 
                          : 'bg-amber-500/10 border border-amber-500/20 text-amber-400'
                      }`}>
                        {place.type === 'hotel' ? 'Stay' : 'Dine & Drink'}
                      </span>
                      <h4 className="font-bold text-white text-xs leading-snug">{place.name}</h4>
                      <p className="text-slate-400 text-[10px] mt-1 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className="truncate">{place.address}</span>
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="flex items-center gap-1 text-amber-400 font-bold text-[11px]">
                        <Star className="w-3 h-3 fill-amber-400" />
                        {place.rating}
                      </div>
                      <div className="text-[10px] text-emerald-400 font-bold mt-1">{place.price}</div>
                    </div>
                  </div>

                  <div className="mt-3.5 pt-2.5 border-t border-slate-800/60 flex items-center justify-between text-[10px] text-slate-400 font-medium">
                    <span>Dist: {place.distanceToStadium}</span>
                    <a
                      href={`tel:${place.phone}`}
                      className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
                    >
                      <Phone className="w-3 h-3" />
                      Call Spot
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
