import React, { useState, useRef, useEffect } from 'react';
import { Camera, Sparkles, Download, Smile, Award, RefreshCw, Layers, Type } from 'lucide-react';

interface FanStudioProps {
  translations: any;
  language: string;
}

export default function FanStudio({ translations, language }: FanStudioProps) {
  const [activeStudioTab, setActiveStudioTab] = useState<'poster' | 'selfie'>('poster');
  
  // Poster Studio states
  const [headline, setHeadline] = useState('VAMOS SELECCION!');
  const [themeCountry, setThemeCountry] = useState('Argentina');
  const [slogan, setSlogan] = useState('UNITED IN FOOTBALL');
  const [bgStyle, setBgStyle] = useState('Electric Emerald Grid');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Selfie/Avatar Studio states
  const [selectedSelfieTemplate, setSelectedSelfieTemplate] = useState('https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600&auto=format&fit=crop&q=60'); // stadium backdrop
  const [facePaintColor, setFacePaintColor] = useState<string>('ARG'); // ARG, USA, MEX, BRA, etc.
  const [hasScarf, setHasScarf] = useState(true);
  const [hasHat, setHasHat] = useState(false);
  const [hasBannerText, setHasBannerText] = useState('FAN NUMBER 1');
  const selfieCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const COUNTRIES = [
    { name: 'Argentina', flag: '🇦🇷', color1: '#74ACDF', color2: '#FFFFFF', accent: '#F6B40E', slogan: 'VAMOS VAMOS!' },
    { name: 'United States', flag: '🇺🇸', color1: '#0A3161', color2: '#B31942', accent: '#FFFFFF', slogan: 'I BELIEVE!' },
    { name: 'Mexico', flag: '🇲🇽', color1: '#006847', color2: '#FFFFFF', accent: '#CE1126', slogan: 'VIVA MEXICO!' },
    { name: 'Canada', flag: '🇨🇦', color1: '#FF0000', color2: '#FFFFFF', accent: '#FF0000', slogan: 'OH CANADA!' },
    { name: 'Brazil', flag: '🇧🇷', color1: '#009739', color2: '#FEDD00', accent: '#002776', slogan: 'ORDEM E PROGRESSO!' },
    { name: 'France', flag: '🇫🇷', color1: '#002395', color2: '#FFFFFF', accent: '#ED2939', slogan: 'ALLEZ LES BLEUS!' }
  ];

  // Draw Poster
  const drawPoster = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const selectedCountry = COUNTRIES.find(c => c.name === themeCountry) || COUNTRIES[0];

    // 1. Clear Canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 2. Draw Background style
    if (bgStyle === 'Electric Emerald Grid') {
      ctx.fillStyle = '#022c22'; // Emerald 950
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw pitch grid lines
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.15)';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < canvas.width; i += 30) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }
      for (let j = 0; j < canvas.height; j += 30) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(canvas.width, j);
        ctx.stroke();
      }
    } else {
      // Midnight Cosmic gradient
      const grad = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 50,
        canvas.width / 2, canvas.height / 2, 250
      );
      grad.addColorStop(0, '#0f172a'); // slate 900
      grad.addColorStop(1, '#020617'); // slate 950
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    // 3. Draw National Theme Borders & Accent circles
    ctx.strokeStyle = selectedCountry.color1;
    ctx.lineWidth = 12;
    ctx.strokeRect(6, 6, canvas.width - 12, canvas.height - 12);

    ctx.strokeStyle = selectedCountry.accent;
    ctx.lineWidth = 4;
    ctx.strokeRect(14, 14, canvas.width - 28, canvas.height - 28);

    // Dynamic decorative starburst
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2 - 30);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 24; i++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -180);
      ctx.stroke();
      ctx.rotate(Math.PI / 12);
    }
    ctx.restore();

    // 4. Large Fanverse Logo background watermark
    ctx.font = 'black 60px system-ui';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
    ctx.textAlign = 'center';
    ctx.fillText('WORLD CUP 2026', canvas.width / 2, canvas.height / 2);

    // 5. Draw Header Text
    ctx.font = 'bold 16px system-ui, -apple-system, BlinkMacSystemFont';
    ctx.fillStyle = selectedCountry.accent;
    ctx.fillText('FIFA WORLD CUP 2026 OFFICIAL FAN PÔSTER', canvas.width / 2, 45);

    // 6. Draw main slogan banner
    ctx.fillStyle = selectedCountry.color1;
    ctx.fillRect(30, canvas.height - 160, canvas.width - 60, 40);
    
    ctx.font = 'black italic 16px sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(slogan.toUpperCase(), canvas.width / 2, canvas.height - 134);

    // 7. Draw core Headline
    ctx.font = '900 italic 36px system-ui, -apple-system';
    
    // Text Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillText(headline.toUpperCase(), canvas.width / 2 + 3, canvas.height / 2 + 13);
    
    ctx.fillStyle = selectedCountry.color2;
    ctx.fillText(headline.toUpperCase(), canvas.width / 2, canvas.height / 2 + 10);

    // 8. Draw Footy details (Host cities stamp)
    ctx.font = 'bold 12px monospace';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.fillText('USA • MEXICO • CANADA', canvas.width / 2, canvas.height - 70);

    ctx.font = 'black 14px sans-serif';
    ctx.fillStyle = '#10b981'; // Emerald accent
    ctx.fillText('FANVERSE AI PLATFORM', canvas.width / 2, canvas.height - 45);
  };

  // Draw Selfie with Stickers
  const drawSelfie = () => {
    const canvas = selfieCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 1. Create a dynamic image object for background
    const bgImg = new Image();
    bgImg.crossOrigin = "anonymous";
    bgImg.src = selectedSelfieTemplate;
    
    bgImg.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw backdrop
      ctx.drawImage(bgImg, 0, 0, canvas.width, canvas.height);

      // Draw a simulated face overlay in the center
      // Face shape
      ctx.fillStyle = 'rgba(245, 158, 11, 0.08)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(canvas.width / 2, canvas.height / 2 - 20, 65, 80, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 2. Draw national face paint! (Diagonal stripes on cheeks)
      ctx.lineWidth = 8;
      if (facePaintColor === 'ARG') {
        ctx.strokeStyle = '#74ACDF'; // Sky Blue
        ctx.beginPath(); ctx.moveTo(canvas.width / 2 - 45, canvas.height / 2 - 25); ctx.lineTo(canvas.width / 2 - 25, canvas.height / 2 - 5); ctx.stroke();
        ctx.strokeStyle = '#ffffff'; // White
        ctx.beginPath(); ctx.moveTo(canvas.width / 2 - 38, canvas.height / 2 - 25); ctx.lineTo(canvas.width / 2 - 18, canvas.height / 2 - 5); ctx.stroke();
      } else if (facePaintColor === 'USA') {
        ctx.strokeStyle = '#B31942'; // Red
        ctx.beginPath(); ctx.moveTo(canvas.width / 2 - 45, canvas.height / 2 - 25); ctx.lineTo(canvas.width / 2 - 25, canvas.height / 2 - 5); ctx.stroke();
        ctx.strokeStyle = '#0A3161'; // Blue
        ctx.beginPath(); ctx.moveTo(canvas.width / 2 - 38, canvas.height / 2 - 25); ctx.lineTo(canvas.width / 2 - 18, canvas.height / 2 - 5); ctx.stroke();
      } else if (facePaintColor === 'MEX') {
        ctx.strokeStyle = '#006847'; // Green
        ctx.beginPath(); ctx.moveTo(canvas.width / 2 - 45, canvas.height / 2 - 25); ctx.lineTo(canvas.width / 2 - 25, canvas.height / 2 - 5); ctx.stroke();
        ctx.strokeStyle = '#CE1126'; // Red
        ctx.beginPath(); ctx.moveTo(canvas.width / 2 - 38, canvas.height / 2 - 25); ctx.lineTo(canvas.width / 2 - 18, canvas.height / 2 - 5); ctx.stroke();
      }

      // 3. Draw Fan Hat if enabled
      if (hasHat) {
        ctx.fillStyle = '#10b981'; // Emerald crown
        ctx.fillRect(canvas.width / 2 - 50, canvas.height / 2 - 120, 100, 30);
        ctx.fillStyle = '#047857'; // Brim
        ctx.fillRect(canvas.width / 2 - 70, canvas.height / 2 - 93, 140, 10);
        ctx.font = 'bold 10px monospace';
        ctx.fillStyle = '#ffffff';
        ctx.fillText('2026', canvas.width / 2 - 12, canvas.height / 2 - 102);
      }

      // 4. Draw Fan Scarf if enabled
      if (hasScarf) {
        ctx.fillStyle = '#0f172a'; // dark base
        ctx.fillRect(canvas.width / 2 - 75, canvas.height / 2 + 55, 150, 22);
        
        ctx.font = 'bold 10px system-ui';
        ctx.fillStyle = '#10b981';
        ctx.textAlign = 'center';
        ctx.fillText('FANVERSE WORLD CUP', canvas.width / 2, canvas.height / 2 + 70);
      }

      // 5. Custom text banner
      if (hasBannerText.trim()) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
        ctx.fillRect(10, canvas.height - 45, canvas.width - 20, 30);
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 1;
        ctx.strokeRect(10, canvas.height - 45, canvas.width - 20, 30);

        ctx.font = 'bold 12px monospace';
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.fillText(hasBannerText.toUpperCase(), canvas.width / 2, canvas.height - 26);
      }
    };
  };

  useEffect(() => {
    if (activeStudioTab === 'poster') {
      drawPoster();
    } else {
      drawSelfie();
    }
  }, [activeStudioTab, headline, themeCountry, slogan, bgStyle, selectedSelfieTemplate, facePaintColor, hasHat, hasScarf, hasBannerText]);

  const downloadCanvas = (canvasType: 'poster' | 'selfie') => {
    const canvas = canvasType === 'poster' ? canvasRef.current : selfieCanvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `fanverse_${canvasType}_2026.png`;
    link.href = url;
    link.click();
  };

  return (
    <div className="h-full overflow-y-auto space-y-5 pr-1 pb-6">
      {/* Tab select banner */}
      <div className="p-4 bg-slate-900 border border-slate-850 rounded-2xl flex items-center justify-between">
        <div>
          <h3 className="font-bold text-white text-base mb-1">{translations.posterCreator}</h3>
          <p className="text-slate-400 text-xs">Unleash your passion. Custom construct professional tournament poster boards and fan selfies!</p>
        </div>

        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveStudioTab('poster')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              activeStudioTab === 'poster' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            Poster Studio
          </button>
          <button
            onClick={() => setActiveStudioTab('selfie')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              activeStudioTab === 'selfie' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            Selfie Studio
          </button>
        </div>
      </div>

      {activeStudioTab === 'poster' ? (
        /* Poster Studio Grid */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Controls */}
          <div className="lg:col-span-5 bg-slate-900 border border-slate-850 rounded-2xl p-4 space-y-4">
            <h4 className="font-bold text-white text-sm flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-400" />
              Customize Layout
            </h4>

            <div className="space-y-3.5">
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Headline Text</label>
                <input
                  type="text"
                  maxLength={25}
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors font-bold uppercase"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Slogan Banner</label>
                <input
                  type="text"
                  maxLength={30}
                  value={slogan}
                  onChange={(e) => setSlogan(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors text-slate-300"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">Country Theme</label>
                  <select
                    value={themeCountry}
                    onChange={(e) => setThemeCountry(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
                  >
                    {COUNTRIES.map(c => (
                      <option key={c.name} value={c.name}>{c.flag} {c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">Background Texture</label>
                  <select
                    value={bgStyle}
                    onChange={(e) => setBgStyle(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
                  >
                    <option value="Electric Emerald Grid">Emerald Pitch</option>
                    <option value="Midnight Cosmic Space">Cosmic Midnight</option>
                  </select>
                </div>
              </div>

              <button
                onClick={() => downloadCanvas('poster')}
                className="w-full bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-slate-950 font-bold rounded-xl py-2.5 text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-500/10"
              >
                <Download className="w-4 h-4" />
                {translations.download}
              </button>
            </div>
          </div>

          {/* Interactive Live Canvas Preview */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-850 rounded-2xl p-5 flex flex-col items-center">
            <h5 className="text-xs text-slate-400 font-semibold mb-3">Live Poster Canvas</h5>
            <div className="border border-slate-950 rounded-2xl overflow-hidden shadow-2xl">
              <canvas
                ref={canvasRef}
                width={360}
                height={500}
                className="w-full max-w-[320px] bg-slate-950 rounded-2xl shadow"
              />
            </div>
          </div>
        </div>
      ) : (
        /* Selfie / Avatar Studio Grid */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Controls */}
          <div className="lg:col-span-5 bg-slate-900 border border-slate-850 rounded-2xl p-4 space-y-4">
            <h4 className="font-bold text-white text-sm flex items-center gap-2">
              <Smile className="w-4 h-4 text-emerald-400" />
              Fan Photo Booth
            </h4>

            <div className="space-y-4">
              {/* Face paint choices */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1.5">Country Face Paint Stripes</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setFacePaintColor('ARG')}
                    className={`p-2 rounded-xl text-center border text-xs font-semibold cursor-pointer ${
                      facePaintColor === 'ARG' ? 'border-emerald-500 bg-emerald-500/10 text-white' : 'border-slate-800 text-slate-400'
                    }`}
                  >
                    🇦🇷 Sky Blue
                  </button>
                  <button
                    onClick={() => setFacePaintColor('USA')}
                    className={`p-2 rounded-xl text-center border text-xs font-semibold cursor-pointer ${
                      facePaintColor === 'USA' ? 'border-emerald-500 bg-emerald-500/10 text-white' : 'border-slate-800 text-slate-400'
                    }`}
                  >
                    🇺🇸 Red & Blue
                  </button>
                  <button
                    onClick={() => setFacePaintColor('MEX')}
                    className={`p-2 rounded-xl text-center border text-xs font-semibold cursor-pointer ${
                      facePaintColor === 'MEX' ? 'border-emerald-500 bg-emerald-500/10 text-white' : 'border-slate-800 text-slate-400'
                    }`}
                  >
                    🇲🇽 Tri-Color
                  </button>
                </div>
              </div>

              {/* Accessories triggers */}
              <div className="grid grid-cols-2 gap-3">
                <label className="flex items-center gap-2.5 bg-slate-950 border border-slate-800 p-2.5 rounded-xl cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasHat}
                    onChange={(e) => setHasHat(e.target.checked)}
                    className="text-emerald-500 focus:ring-emerald-500 bg-slate-900 rounded"
                  />
                  <span className="text-xs text-slate-300 font-medium">Stadium Hat</span>
                </label>

                <label className="flex items-center gap-2.5 bg-slate-950 border border-slate-800 p-2.5 rounded-xl cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasScarf}
                    onChange={(e) => setHasScarf(e.target.checked)}
                    className="text-emerald-500 focus:ring-emerald-500 bg-slate-900 rounded"
                  />
                  <span className="text-xs text-slate-300 font-medium">Torcida Scarf</span>
                </label>
              </div>

              {/* Headline ribbon text */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Overlay Banner Slogan</label>
                <input
                  type="text"
                  maxLength={20}
                  value={hasBannerText}
                  onChange={(e) => setHasBannerText(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors uppercase font-mono"
                />
              </div>

              <button
                onClick={() => downloadCanvas('selfie')}
                className="w-full bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-slate-950 font-bold rounded-xl py-2.5 text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-500/10"
              >
                <Camera className="w-4 h-4" />
                Download Fan Portrait
              </button>
            </div>
          </div>

          {/* Interactive Live Canvas Preview */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-850 rounded-2xl p-5 flex flex-col items-center">
            <h5 className="text-xs text-slate-400 font-semibold mb-3">Live Portrait Canvas</h5>
            <div className="border border-slate-950 rounded-2xl overflow-hidden shadow-2xl">
              <canvas
                ref={selfieCanvasRef}
                width={360}
                height={400}
                className="w-full max-w-[320px] bg-slate-950 rounded-2xl shadow"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
