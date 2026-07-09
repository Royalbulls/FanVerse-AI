import React, { useState } from 'react';
import { STADIUMS } from '../data';
import { Stadium } from '../types';
import { MapPin, Users, Calendar, ArrowRight, ArrowLeft, Train, HelpCircle, Star } from 'lucide-react';

interface StadiumsProps {
  translations: any;
}

export default function Stadiums({ translations }: StadiumsProps) {
  const [selectedStadium, setSelectedStadium] = useState<Stadium | null>(null);
  const [selectedZone, setSelectedZone] = useState<string>('Category 1 (Sideline Lower)');

  const SEATING_ZONES = [
    { name: 'Category 1 (Sideline Lower)', price: '$250 - $450', view: 'Perfect sideline view at midfield. Highly sought after.', premium: true },
    { name: 'Category 2 (Sideline Upper)', price: '$180 - $280', view: 'Panoramic bird-eye view of the full pitch.', premium: false },
    { name: 'Category 3 (Corners & Behind Goal Lower)', price: '$120 - $190', view: 'Immersive fan-zone. Loud drums and flags.', premium: false },
    { name: 'Category 4 (Behind Goal Upper)', price: '$75 - $110', view: 'Affordable family zone with incredible fan cheers.', premium: false }
  ];

  return (
    <div className="h-full flex flex-col">
      {!selectedStadium ? (
        // Stadium List Grid
        <div className="space-y-4 overflow-y-auto pr-1 flex-1">
          <div className="p-4 bg-slate-900 border border-slate-850 rounded-2xl">
            <h3 className="font-bold text-white text-base mb-1">{translations.stadiumExplorer}</h3>
            <p className="text-slate-400 text-xs">Explore the 16 architectural masterpieces across USA, Mexico, and Canada hosting the matches.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {STADIUMS.map((stadium) => (
              <div
                key={stadium.id}
                onClick={() => setSelectedStadium(stadium)}
                className="group bg-slate-900 border border-slate-850 hover:border-emerald-500/30 rounded-2xl overflow-hidden transition-all duration-350 cursor-pointer flex flex-col shadow-lg"
              >
                <div className="h-44 overflow-hidden relative">
                  <img
                    src={stadium.image}
                    alt={stadium.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  <span className="absolute bottom-3 left-3 bg-emerald-500 text-slate-950 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
                    <MapPin className="w-3.5 h-3.5" />
                    {stadium.city}
                  </span>
                  <span className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-white text-[11px] font-medium px-2 py-1 rounded-md border border-slate-750">
                    {stadium.country}
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-white text-lg group-hover:text-emerald-400 transition-colors leading-tight">
                      {stadium.name}
                    </h4>
                    <p className="text-slate-400 text-xs mt-1.5 line-clamp-2">
                      {stadium.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-slate-400 text-xs">
                    <div className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Cap: {stadium.capacity}</span>
                    </div>
                    <div className="flex items-center gap-1 group-hover:text-emerald-400 transition-colors font-medium">
                      <span>Explore</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // Detailed Stadium View
        <div className="space-y-5 overflow-y-auto pr-1 flex-1 pb-6">
          {/* Back Button */}
          <button
            onClick={() => setSelectedStadium(null)}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-xs font-medium bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 w-max cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Stadiums
          </button>

          {/* Hero Header */}
          <div className="rounded-2xl overflow-hidden relative border border-slate-850 h-52 md:h-64">
            <img
              src={selectedStadium.image}
              alt={selectedStadium.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <span className="bg-emerald-500 text-slate-950 text-xs font-bold px-2.5 py-1 rounded-full inline-block mb-2 shadow">
                {selectedStadium.country} • {selectedStadium.city}
              </span>
              <h3 className="text-xl md:text-2xl font-black text-white leading-tight">
                {selectedStadium.name}
              </h3>
            </div>
          </div>

          {/* Stadium Stats Row */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-slate-900 border border-slate-850 rounded-xl p-3 text-center">
              <Users className="w-5 h-5 text-emerald-400 mx-auto mb-1.5" />
              <div className="text-[10px] text-slate-400 font-medium">Capacity</div>
              <div className="text-xs font-bold text-white mt-0.5">{selectedStadium.capacity}</div>
            </div>
            <div className="bg-slate-900 border border-slate-850 rounded-xl p-3 text-center">
              <Calendar className="w-5 h-5 text-emerald-400 mx-auto mb-1.5" />
              <div className="text-[10px] text-slate-400 font-medium">Opened</div>
              <div className="text-xs font-bold text-white mt-0.5">{selectedStadium.opened}</div>
            </div>
            <div className="bg-slate-900 border border-slate-850 rounded-xl p-3 text-center">
              <Star className="w-5 h-5 text-emerald-400 mx-auto mb-1.5" />
              <div className="text-[10px] text-slate-400 font-medium">Home Club</div>
              <div className="text-xs font-bold text-white mt-0.5 truncate">{selectedStadium.homeTeam}</div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-slate-900 border border-slate-850 rounded-2xl p-4">
            <h4 className="font-bold text-white text-sm mb-2">Stadium Overview</h4>
            <p className="text-slate-300 text-xs leading-relaxed">
              {selectedStadium.description}
            </p>
          </div>

          {/* 3D-Like Seat Layout Visualizer */}
          <div className="bg-slate-900 border border-slate-850 rounded-2xl p-4">
            <h4 className="font-bold text-white text-sm mb-3 flex items-center justify-between">
              <span>Interactive Seating Preview</span>
              <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-medium">Virtual Map</span>
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Animated/Interactive seating chart visualizer using clean HTML/CSS */}
              <div className="bg-slate-950 rounded-xl border border-slate-850 p-4 flex flex-col items-center justify-center relative min-h-[160px]">
                {/* The Pitch */}
                <div className="w-32 h-20 border border-emerald-500/20 bg-emerald-500/5 rounded-sm relative flex items-center justify-center mb-1">
                  <div className="absolute inset-x-0 bottom-0 top-0 w-0.5 bg-emerald-500/20 left-1/2 -translate-x-1/2" />
                  <div className="w-6 h-6 border border-emerald-500/20 rounded-full" />
                  <span className="text-[9px] text-emerald-500/40 font-bold font-mono">PITCH</span>
                </div>

                {/* Seating Rings */}
                {/* Upper Deck */}
                <div className="absolute top-1.5 inset-x-4 h-3 bg-emerald-500/10 hover:bg-emerald-500/25 border border-emerald-500/10 rounded cursor-pointer transition-colors flex items-center justify-center text-[7px] text-slate-400" onClick={() => setSelectedZone('Category 2 (Sideline Upper)')}>UPPER STANDS</div>
                <div className="absolute bottom-1.5 inset-x-4 h-3 bg-emerald-500/10 hover:bg-emerald-500/25 border border-emerald-500/10 rounded cursor-pointer transition-colors flex items-center justify-center text-[7px] text-slate-400" onClick={() => setSelectedZone('Category 2 (Sideline Upper)')}>UPPER STANDS</div>
                
                {/* Behind Goals */}
                <div className="absolute left-1.5 top-8 bottom-8 w-3 bg-amber-500/10 hover:bg-amber-500/25 border border-amber-500/10 rounded cursor-pointer transition-colors flex items-center justify-center text-[7px] text-slate-400" onClick={() => setSelectedZone('Category 3 (Corners & Behind Goal Lower)')}>GOAL L</div>
                <div className="absolute right-1.5 top-8 bottom-8 w-3 bg-amber-500/10 hover:bg-amber-500/25 border border-amber-500/10 rounded cursor-pointer transition-colors flex items-center justify-center text-[7px] text-slate-400" onClick={() => setSelectedZone('Category 3 (Corners & Behind Goal Lower)')}>GOAL R</div>

                <div className="text-[10px] text-slate-400 mt-2 text-center font-medium">Click zones to view price and Pitch angles</div>
              </div>

              {/* Seating Info List */}
              <div className="space-y-2">
                {SEATING_ZONES.map((zone) => (
                  <button
                    key={zone.name}
                    onClick={() => setSelectedZone(zone.name)}
                    className={`w-full text-left p-2.5 rounded-xl border transition-all text-xs flex justify-between items-center ${
                      selectedZone === zone.name
                        ? 'bg-emerald-500/10 border-emerald-500 text-white'
                        : 'bg-slate-950 border-slate-850 hover:border-slate-800 text-slate-300'
                    }`}
                  >
                    <div>
                      <div className="font-bold">{zone.name}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{zone.view}</div>
                    </div>
                    <div className="text-right ml-2 shrink-0">
                      <div className="font-semibold text-emerald-400">{zone.price}</div>
                      <div className="text-[9px] text-slate-500">Ticket Est.</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Transit Guide */}
          <div className="bg-slate-900 border border-slate-850 rounded-2xl p-4">
            <h4 className="font-bold text-white text-sm mb-3 flex items-center gap-2">
              <Train className="w-4 h-4 text-emerald-400" />
              Transit & Transit Passes
            </h4>
            <div className="space-y-2.5">
              {selectedStadium.transitGuide.map((guide, idx) => (
                <div key={idx} className="flex gap-2.5 items-start">
                  <div className="w-5 h-5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg flex items-center justify-center text-xs shrink-0 font-bold font-mono">
                    {idx + 1}
                  </div>
                  <p className="text-slate-300 text-xs leading-normal">{guide}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Matchday Insider Tips */}
          <div className="bg-slate-900 border border-slate-850 rounded-2xl p-4">
            <h4 className="font-bold text-white text-sm mb-3 flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-emerald-400" />
              Matchday Insider Tips
            </h4>
            <div className="space-y-2.5">
              {selectedStadium.tips.map((tip, idx) => (
                <div key={idx} className="flex gap-2.5 items-start">
                  <span className="text-emerald-500 shrink-0 font-bold text-sm select-none">•</span>
                  <p className="text-slate-300 text-xs leading-normal">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
