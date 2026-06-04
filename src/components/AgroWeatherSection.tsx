import React from "react";
import { CloudSun, CheckCircle2, AlertTriangle, Volume2, Thermometer, Droplets, CloudRain } from "lucide-react";
import { WeatherTipsResponse } from "../types";
import { REGIONS_DB } from "../data";

interface AgroWeatherProps {
  language: string;
  selectedRegion: typeof REGIONS_DB[0];
  setSelectedRegion: (region: typeof REGIONS_DB[0]) => void;
  customTemp: number;
  setCustomTemp: (temp: number) => void;
  customHum: number;
  setCustomHum: (hum: number) => void;
  customRain: number;
  setCustomRain: (rain: number) => void;
  weatherLoading: boolean;
  weatherTips: WeatherTipsResponse | null;
  handleGetWeatherTips: () => void;
  speakTextInBrowser: (text: string) => void;
}

export default function AgroWeatherSection({
  language,
  selectedRegion,
  setSelectedRegion,
  customTemp,
  setCustomTemp,
  customHum,
  setCustomHum,
  customRain,
  setCustomRain,
  weatherLoading,
  weatherTips,
  handleGetWeatherTips,
  speakTextInBrowser,
}: AgroWeatherProps) {
  return (
    <div className="space-y-8 animate-fade-in text-zinc-800">
      <div className="border-b border-emerald-100 pb-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-100 text-emerald-800 rounded-2xl">
            <CloudSun className="w-7 h-7" />
          </div>
          <div>
            <h4 className="text-2xl font-bold font-display text-emerald-950">
              Climate Adaptation Intelligence
            </h4>
            <p className="text-zinc-500 text-sm mt-1">
              Analyze localized monsoonal forecasts, soil retention, and humidity indices to prevent crop mold and secure correct harvest hours.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* SETTING METRICS CARD */}
        <div className="lg:col-span-5 bg-emerald-50/30 border border-emerald-100/60 p-6 rounded-3xl space-y-6">
          <h5 className="text-sm font-bold text-emerald-900 uppercase tracking-widest font-mono">
            Simulate Agrarian Microclimate:
          </h5>
          
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wide">
              Agro-Climatic Zone
            </label>
            <select
              onChange={(e) => {
                const regName = e.target.value;
                const matched = REGIONS_DB.find((r) => r.name === regName);
                if (matched) {
                  setSelectedRegion(matched);
                  setCustomTemp(matched.defaultTemp);
                  setCustomHum(matched.defaultHum);
                }
              }}
              className="w-full bg-white border border-zinc-200 text-zinc-800 rounded-xl px-3 py-2.5 text-xs focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none"
            >
              {REGIONS_DB.map((r, idx) => (
                <option key={idx} value={r.name}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-zinc-700">
              <span className="flex items-center gap-1">
                <Thermometer className="w-3.5 h-3.5 text-orange-500" />
                Ambient Temperature:
              </span>
              <span className="text-emerald-700 font-mono font-bold">{customTemp}°C</span>
            </div>
            <input
              type="range"
              min="10"
              max="48"
              value={customTemp}
              onChange={(e) => setCustomTemp(parseInt(e.target.value))}
              className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-emerald-600 focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-zinc-700">
              <span className="flex items-center gap-1">
                <Droplets className="w-3.5 h-3.5 text-blue-500" />
                Soil Humid Index:
              </span>
              <span className="text-emerald-700 font-mono font-bold">{customHum}%</span>
            </div>
            <input
              type="range"
              min="15"
              max="98"
              value={customHum}
              onChange={(e) => setCustomHum(parseInt(e.target.value))}
              className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-emerald-600 focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-zinc-700">
              <span className="flex items-center gap-1">
                <CloudRain className="w-3.5 h-3.5 text-indigo-500" />
                Rainfall Threat Level:
              </span>
              <span className="text-emerald-700 font-mono font-bold">{customRain}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={customRain}
              onChange={(e) => setCustomRain(parseInt(e.target.value))}
              className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-emerald-600 focus:outline-none"
            />
          </div>

          <button
            onClick={handleGetWeatherTips}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-3 rounded-xl transition duration-200 transform active:scale-98"
          >
            Query Intelligent Adaptations
          </button>
        </div>

        {/* ADAPTER RECOMMENDATIONS CARD */}
        <div className="lg:col-span-7 bg-white border border-zinc-200 p-6 rounded-3xl relative min-h-[300px] shadow-sm">
          {weatherLoading && (
            <div className="absolute inset-0 bg-white/95 flex flex-col items-center justify-center rounded-3xl z-10">
              <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-xs text-emerald-800 font-bold mt-4 animate-pulse">
                Analyzing microclimatic indices with regional agriculture matrices...
              </p>
            </div>
          )}

          <div className="flex items-center justify-between border-b border-zinc-100 pb-4 mb-5">
            <div>
              <span className="block text-[10px] text-zinc-400 font-bold uppercase tracking-wider font-mono">
                Advisory Warning Banner:
              </span>
              <span className="text-base font-extrabold text-zinc-900 uppercase tracking-tight">
                {weatherTips?.conditionWarning || "Verifying Atmospheric Parameters"}
              </span>
            </div>
            <span className="text-[11px] bg-emerald-50 text-emerald-800 border border-emerald-100 px-3 py-1.5 rounded-xl font-bold font-mono">
              {selectedRegion.defaultCond}
            </span>
          </div>

          {weatherTips && (
            <div className="space-y-5">
              <div className="flex gap-3.5">
                <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-xl h-fit border border-emerald-100/50">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-zinc-800 uppercase tracking-wide">
                    Irrigation & Soil Moisture Protocol
                  </span>
                  <p className="text-zinc-600 text-xs leading-relaxed mt-1">
                    {weatherTips.irrigationSchedule}
                  </p>
                </div>
              </div>

              <div className="flex gap-3.5">
                <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-xl h-fit border border-emerald-100/50">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-zinc-800 uppercase tracking-wide">
                    Fertilizer and Spraying Assessment
                  </span>
                  <p className="text-zinc-600 text-xs leading-relaxed mt-1">
                    {weatherTips.pesticideWindow}
                  </p>
                </div>
              </div>

              <div className="flex gap-3.5">
                <div className="p-2.5 bg-amber-50 text-amber-700 rounded-xl h-fit border border-amber-100/50">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-amber-950 uppercase tracking-wide">
                    Immediate Protection Action Plan
                  </span>
                  <p className="text-amber-950 text-xs font-semibold leading-relaxed mt-1 bg-amber-50/50 p-2.5 rounded-lg border border-amber-100/40">
                    {weatherTips.immediateAction}
                  </p>
                </div>
              </div>

              <button
                onClick={() =>
                  speakTextInBrowser(
                    `Weather update. Status is: ${weatherTips.conditionWarning}. Immediate Action required: ${weatherTips.immediateAction}`
                  )
                }
                className="inline-flex items-center gap-1.5 text-xs text-emerald-600 font-bold hover:underline pt-3 border-t border-zinc-100 w-full"
              >
                <Volume2 className="w-4 h-4" />
                <span>Listen to weather advisory bulletin out loud</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
