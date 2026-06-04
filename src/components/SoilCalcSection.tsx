import React from "react";
import { Calculator } from "lucide-react";

interface SoilCalcProps {
  calcForm: {
    crop: string;
    area: string;
    nitrogen: string;
    phosphor: string;
    potass: string;
  };
  setCalcForm: React.Dispatch<React.SetStateAction<{
    crop: string;
    area: string;
    nitrogen: string;
    phosphor: string;
    potass: string;
  }>>;
  calcResult: {
    urea: string;
    superPhosphate: string;
    potash: string;
    organicCompost: string;
  } | null;
  handleSoilCalculate: (e: React.FormEvent) => void;
}

export default function SoilCalcSection({
  calcForm,
  setCalcForm,
  calcResult,
  handleSoilCalculate,
}: SoilCalcProps) {
  return (
    <div className="bg-white border border-zinc-200 shadow-sm rounded-3xl p-6 md:p-8">
      <div className="flex flex-col lg:flex-row items-center gap-8">
        <div className="lg:w-2/3 space-y-4">
          <h4 className="text-xs font-mono font-bold text-emerald-600 uppercase tracking-widest flex items-center gap-1.5">
            <Calculator className="w-4.5 h-4.5" />
            <span>Soil health chemistry adviser</span>
          </h4>
          <h2 className="text-2xl font-bold font-display text-emerald-950 leading-tight">
            Fertilizer and Organic Slurry Calculator
          </h2>
          <p className="text-zinc-600 text-xs md:text-sm leading-relaxed font-semibold">
            Evaluate balanced Nitrogen, Phosphorus, and Potassium requirements for your crop. This module computes correct organic bio-manure weights to maintain humus levels and avoid toxic nitrate poisoning.
          </p>

          <form onSubmit={handleSoilCalculate} className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div>
              <label className="block text-[10px] font-bold text-zinc-650 mb-1.5 uppercase font-mono tracking-wide">
                Target Crop
              </label>
              <input
                type="text"
                value={calcForm.crop}
                onChange={(e) => setCalcForm((p) => ({ ...p, crop: e.target.value }))}
                className="w-full bg-[#fcfbf7] border border-zinc-200 text-zinc-900 rounded-xl px-3.5 py-2.5 text-xs outline-none focus:border-emerald-500 font-bold"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-zinc-650 mb-1.5 uppercase font-mono tracking-wide">
                Land Area (Acres)
              </label>
              <input
                type="number"
                value={calcForm.area}
                onChange={(e) => setCalcForm((p) => ({ ...p, area: e.target.value }))}
                className="w-full bg-[#fcfbf7] border border-zinc-200 text-zinc-900 rounded-xl px-3.5 py-2.5 text-xs outline-none focus:border-emerald-500 font-bold"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-zinc-650 mb-1.5 uppercase font-mono tracking-wide">
                Soil Nitrogen Level
              </label>
              <select
                value={calcForm.nitrogen}
                onChange={(e) => setCalcForm((p) => ({ ...p, nitrogen: e.target.value }))}
                className="w-full bg-[#fcfbf7] border border-zinc-200 text-[#222] rounded-xl px-3 py-2.5 text-xs outline-none focus:border-emerald-500"
              >
                <option value="Low">Low (Depleted)</option>
                <option value="Medium">Medium (Ideal)</option>
                <option value="High">High (Favorable)</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-3 rounded-xl cursor-pointer text-center transition"
              >
                Estimate Balanced Dosage
              </button>
            </div>
          </form>
        </div>

        <div className="lg:w-1/3 bg-emerald-50/20 border border-emerald-100 rounded-2xl p-5 w-full space-y-4">
          <span className="block text-xs font-bold text-emerald-900 uppercase tracking-widest font-mono">
            Suggested nutritional inputs:
          </span>

          {calcResult && (
            <div className="space-y-4">
              <div className="flex justify-between text-xs pb-2 border-b border-zinc-200/60">
                <span className="text-zinc-500 font-semibold font-sans">Urea Granules:</span>
                <span className="text-zinc-900 font-extrabold text-right font-sans">{calcResult.urea}</span>
              </div>
              <div className="flex justify-between text-xs pb-2 border-b border-zinc-200/60">
                <span className="text-zinc-500 font-semibold font-sans">Superphosphate:</span>
                <span className="text-zinc-900 font-extrabold text-right font-sans">{calcResult.superPhosphate}</span>
              </div>
              <div className="flex justify-between text-xs pb-2 border-b border-zinc-200/60">
                <span className="text-zinc-500 font-semibold font-sans">Muriate of Potash:</span>
                <span className="text-zinc-900 font-extrabold text-right font-sans">{calcResult.potash}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-emerald-900 font-semibold font-sans">Bio-Vermicompost slurry:</span>
                <span className="text-emerald-700 font-extrabold text-right font-mono font-sans">
                  {calcResult.organicCompost}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
