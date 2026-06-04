import React from "react";
import { Sprout, Upload, AlertTriangle, Volume2, CheckCircle2 } from "lucide-react";
import { DiseaseResponse } from "../types";
import { CROP_SAMPLES } from "../data";

interface CropDoctorProps {
  language: string;
  t: (key: string) => string;
  selectedCropCategory: string;
  setSelectedCropCategory: (crop: string) => void;
  uploadedBase64: string | null;
  cropLoading: boolean;
  cropError: string | null;
  diseaseResult: DiseaseResponse | null;
  handleDiseaseSearch: (base64: string, cropName: string) => void;
  handleImageFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  speakTextInBrowser: (text: string) => void;
}

export default function CropDoctorSection({
  language,
  t,
  selectedCropCategory,
  setSelectedCropCategory,
  uploadedBase64,
  cropLoading,
  cropError,
  diseaseResult,
  handleDiseaseSearch,
  handleImageFileChange,
  speakTextInBrowser,
}: CropDoctorProps) {
  return (
    <div className="space-y-8 animate-fade-in text-zinc-800">
      <div className="border-b border-emerald-100 pb-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-100 text-emerald-800 rounded-2xl">
            <Sprout className="w-7 h-7" />
          </div>
          <div>
            <h4 className="text-2xl font-bold font-display text-emerald-950">
              Crop Doctor AI Diagnostics
            </h4>
            <p className="text-zinc-500 text-sm mt-1">
              Check crop illnesses instantly. Upload foliage photography, or tap a sample specimen below to simulate pathological review.
            </p>
          </div>
        </div>
      </div>

      {/* CHOOSE SAMPLE FOR PRESENTATION TEST */}
      <div className="space-y-4">
        <span className="block text-xs font-bold text-emerald-800 uppercase tracking-wider font-mono">
          🌾 Click a sample leaf below for an instant demonstration:
        </span>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CROP_SAMPLES.map((sample) => (
            <button
              key={sample.id}
              onClick={() => {
                setSelectedCropCategory(sample.cropName);
                handleDiseaseSearch(sample.dummyBase64, sample.cropName);
              }}
              className="group text-left relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/60 p-2 transition duration-300 hover:border-emerald-500 hover:shadow-md hover:bg-white focus:outline-none"
            >
              <img
                src={sample.imageUrl}
                alt={sample.cropName}
                className="w-full h-28 object-cover rounded-xl group-hover:scale-102 transition duration-300"
              />
              <div className="p-2 pt-3">
                <span className="block text-xs font-extrabold text-[#111] truncate">{sample.cropName}</span>
                <span className="block text-[11px] text-zinc-500 font-medium truncate mt-0.5">{sample.disease}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* FILE UPLOAD & CUSTOM INPUTS BLOCK */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-6 border-t border-emerald-100">
        
        <div className="lg:col-span-4 space-y-6 bg-emerald-50/40 p-5 rounded-3xl border border-emerald-100/60">
          <div>
            <label className="block text-xs font-bold text-emerald-950 mb-2 uppercase tracking-wide">
              1. Type Plant Genus or Crop:
            </label>
            <input
              type="text"
              value={selectedCropCategory}
              onChange={(e) => setSelectedCropCategory(e.target.value)}
              placeholder="e.g. Tomato, Potato, Groundnut"
              className="w-full bg-white border border-zinc-200 text-zinc-900 rounded-xl px-4 py-3 text-xs focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-emerald-950 mb-2 uppercase tracking-wide">
              2. Upload Photo or Scan Leaf:
            </label>
            <div className="border-2 border-dashed border-emerald-200/80 hover:border-emerald-500 rounded-2xl p-6 text-center transition cursor-pointer relative bg-white hover:shadow-sm">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageFileChange}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <Upload className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
              <span className="block text-xs font-bold text-zinc-700">Drag & Drop Leaf Photo</span>
              <span className="block text-[10px] text-zinc-400 mt-1">Supports JPG or PNG format</span>
            </div>
          </div>
        </div>

        {/* DIAGNOSTIC RESULTS AREA */}
        <div className="lg:col-span-8 bg-white border border-zinc-200/80 p-6 rounded-3xl relative min-h-[260px] shadow-sm">
          {cropLoading && (
            <div className="absolute inset-0 bg-white/95 flex flex-col items-center justify-center rounded-3xl z-10">
              <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-sm text-emerald-800 font-bold mt-4 animate-pulse">
                Pathology specialist AI is diagnosing foliage and spotting pathogens...
              </p>
            </div>
          )}

          {!cropLoading && !diseaseResult && !cropError && (
            <div className="flex flex-col items-center justify-center text-center py-12">
              <div className="p-4 bg-amber-50 text-amber-700 rounded-full mb-3">
                <AlertTriangle className="w-7 h-7" />
              </div>
              <h5 className="text-sm font-bold text-zinc-800">No active scan loaded</h5>
              <p className="text-zinc-500 text-xs mt-1 max-w-sm leading-relaxed">
                Choose a demonstration specimen leaf above or upload your crop's picture. Gemini AI will diagnose health metrics instantly.
              </p>
            </div>
          )}

          {cropError && (
            <div className="border border-rose-100 bg-rose-50/55 p-4 rounded-xl text-xs text-rose-800">
              <strong>Diagnostic Note:</strong> {cropError}
            </div>
          )}

          {diseaseResult && (
            <div className="space-y-5 animate-fade-in">
              <div className="flex flex-wrap justify-between items-center gap-3 border-b border-zinc-100 pb-4">
                <div>
                  <span className={`inline-block text-[10px] uppercase font-extrabold tracking-wider px-2.5 py-1 rounded-full border mb-1.5 ${
                    diseaseResult.severity === 'High' ? 'bg-rose-50 text-rose-700 border-rose-100' : 'bg-amber-50 text-amber-700 border-amber-100'
                  }`}>
                    Pathogen Found: {diseaseResult.severity} severity
                  </span>
                  <h5 className="text-xl md:text-2xl font-bold text-emerald-950 font-display">
                    {diseaseResult.diseaseName}
                  </h5>
                </div>
                <div className="text-right bg-emerald-50 border border-emerald-100/50 px-4 py-2 rounded-2xl">
                  <span className="block text-[9px] text-emerald-800 font-bold uppercase tracking-wider font-mono">
                    {t("confidLevel")}
                  </span>
                  <span className="text-2xl font-extrabold font-mono text-emerald-600">
                    {diseaseResult.confidence}%
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-4 bg-[#fbfbf9] rounded-2xl border border-zinc-200/60 shadow-sm">
                  <span className="block text-xs font-bold text-amber-900 uppercase tracking-wide mb-2">
                    🌾 {t("organicRemedy")}
                  </span>
                  <p className="text-xs text-zinc-700 leading-relaxed font-semibold">
                    {diseaseResult.organicTreatment}
                  </p>
                </div>

                <div className="p-4 bg-[#fbfbf9] rounded-2xl border border-zinc-200/60 shadow-sm">
                  <span className="block text-xs font-bold text-emerald-900 uppercase tracking-wide mb-2">
                    🧪 {t("chemicalRemedy")}
                  </span>
                  <p className="text-xs text-zinc-700 leading-relaxed">
                    {diseaseResult.chemicalTreatment}
                  </p>
                </div>
              </div>

              {/* CHEMICAL REMAINDER & RESIDUE RETAINER HIGHLIGHT */}
              {diseaseResult.chemicalRemainder && (
                <div className="p-4 bg-orange-50 border border-orange-200 rounded-2xl shadow-xs">
                  <div className="flex gap-2.5 items-center mb-1.5Packed">
                    <span className="text-xs font-extrabold text-orange-800 uppercase tracking-wider font-mono bg-orange-100 border border-orange-200 px-2.5 py-0.5 rounded-full">
                      ⚠️ Chemical Safety Remainder
                    </span>
                    <span className="text-[10px] text-orange-600 font-bold font-mono">Residue Protection & Dosing Safeguard</span>
                  </div>
                  <p className="text-xs text-orange-950 font-semibold leading-relaxed mt-2">
                    {diseaseResult.chemicalRemainder}
                  </p>
                </div>
              )}

              <div className="p-4 bg-emerald-50/50 border border-emerald-100/60 rounded-2xl">
                <span className="block text-xs font-bold text-emerald-950 uppercase tracking-wider mb-2 font-mono">
                  📋 {t("preventionSteps")}:
                </span>
                <ul className="space-y-2 text-xs text-zinc-700">
                  {diseaseResult.preventionTips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-emerald-600 font-mono text-sm leading-none">✓</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => speakTextInBrowser(`${diseaseResult.diseaseName}. Organic treatment: ${diseaseResult.organicTreatment}. Chemical safety remainder: ${diseaseResult.chemicalRemainder || ""}`)}
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition duration-200 transform active:scale-98"
              >
                <Volume2 className="w-4.5 h-4.5" />
                <span>Listen to diagnostic results out loud</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
