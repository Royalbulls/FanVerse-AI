import React, { useState } from 'react';
import { NEWS_ARTICLES } from '../data';
import { NewsArticle } from '../types';
import { Calendar, Tag, ArrowLeft, Globe, Share2 } from 'lucide-react';

interface NewsProps {
  translations: any;
}

export default function News({ translations }: NewsProps) {
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const CATEGORIES = ['All', 'Tournament', 'Teams', 'Host Cities', 'Fan Events'];

  const filteredArticles = NEWS_ARTICLES.filter((art) => {
    return activeCategory === 'All' || art.category === activeCategory;
  });

  return (
    <div className="h-full flex flex-col">
      {!selectedArticle ? (
        // Feed View
        <div className="space-y-4 overflow-y-auto pr-1 flex-1 pb-4">
          <div className="p-4 bg-slate-900 border border-slate-850 rounded-2xl">
            <h3 className="font-bold text-white text-base mb-1">{translations.news}</h3>
            <p className="text-slate-400 text-xs">Stay informed with direct official tournament updates, match alerts, and transit guidelines.</p>
          </div>

          {/* Categories select row */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer border transition-all ${
                  activeCategory === cat
                    ? 'bg-emerald-500 border-emerald-500 text-slate-950'
                    : 'bg-slate-900 border-slate-850 text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Articles Listing */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredArticles.map((art) => (
              <div
                key={art.id}
                onClick={() => setSelectedArticle(art)}
                className="group bg-slate-900 border border-slate-850 hover:border-emerald-500/20 rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="h-40 overflow-hidden relative">
                    <img
                      src={art.image}
                      alt={art.title}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
                    <span className="absolute bottom-3 left-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-md">
                      {art.category}
                    </span>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center gap-2 text-[10px] text-slate-500 font-medium">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{art.date}</span>
                      <span>•</span>
                      <span>{art.source}</span>
                    </div>

                    <h4 className="font-bold text-white text-sm group-hover:text-emerald-400 transition-colors mt-2 leading-snug">
                      {art.title}
                    </h4>
                    <p className="text-slate-400 text-xs mt-1.5 line-clamp-2">
                      {art.summary}
                    </p>
                  </div>
                </div>

                <div className="p-4 pt-0 text-[10px] text-emerald-400 font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read Article
                  <span>➔</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // Detailed Article View
        <div className="space-y-4 overflow-y-auto pr-1 flex-1 pb-6">
          <button
            onClick={() => setSelectedArticle(null)}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-xs font-medium bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to News
          </button>

          {/* Banner */}
          <div className="rounded-2xl overflow-hidden h-48 md:h-56 relative border border-slate-850">
            <img
              src={selectedArticle.image}
              alt={selectedArticle.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
            <div className="absolute bottom-4 left-4">
              <span className="bg-emerald-500 text-slate-950 text-[10px] font-extrabold px-2 py-1 rounded uppercase tracking-wider">
                {selectedArticle.category}
              </span>
            </div>
          </div>

          {/* Meta details */}
          <div className="flex items-center justify-between text-xs text-slate-500 border-b border-slate-800/80 pb-3">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-300">{selectedArticle.source}</span>
              <span>•</span>
              <span>{selectedArticle.date}</span>
            </div>

            <div className="flex gap-2">
              <button 
                onClick={() => alert('Link copied to clipboard!')}
                className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Content body */}
          <div className="space-y-4">
            <h3 className="text-xl md:text-2xl font-black text-white leading-tight">
              {selectedArticle.title}
            </h3>
            
            <p className="text-slate-300 text-xs leading-relaxed font-medium bg-emerald-500/5 border-l-2 border-emerald-500 p-3.5 rounded-r-xl">
              {selectedArticle.summary}
            </p>

            <div className="text-slate-300 text-xs leading-relaxed space-y-3 whitespace-pre-line pt-2">
              {selectedArticle.content}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
