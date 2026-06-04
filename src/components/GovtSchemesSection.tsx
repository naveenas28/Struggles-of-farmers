import React from "react";
import { Coins, CheckCircle2, ChevronRight, HelpCircle, Play, Landmark, BadgePercent } from "lucide-react";
import { SchemeResponse } from "../types";

interface GovtSchemesProps {
  language: string;
  schemeLoading: boolean;
  schemeForm: {
    landSize: string;
    farmingState: string;
    cropType: string;
    category: string;
  };
  setSchemeForm: React.Dispatch<React.SetStateAction<{
    landSize: string;
    farmingState: string;
    cropType: string;
    category: string;
  }>>;
  schemasResult: SchemeResponse | null;
  handleGetGovernmentSchemes: (e: React.FormEvent) => void;
  watchRecommendedVideo: (videoUrl: string) => void;
}

export default function GovtSchemesSection({
  language,
  schemeLoading,
  schemeForm,
  setSchemeForm,
  schemasResult,
  handleGetGovernmentSchemes,
  watchRecommendedVideo,
}: GovtSchemesProps) {
  return (
    <div className="space-y-8 animate-fade-in text-zinc-800">
      <div className="border-b border-emerald-100 pb-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-100 text-emerald-800 rounded-2xl">
            <Coins className="w-7 h-7" />
          </div>
          <div>
            <h4 className="text-2xl font-bold font-display text-emerald-950">
              Government Schemes & Land Subsidies
            </h4>
            <p className="text-zinc-500 text-sm mt-1">
              Verify your eligibility benefits for PM-Kisan welfare funds, drip irrigation waivers, and state subsidies compiled using modern agronomist models.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* FORM COLUMN */}
        <form
          onSubmit={handleGetGovernmentSchemes}
          className="lg:col-span-4 bg-emerald-50/20 border border-emerald-100/60 p-5 rounded-3xl space-y-4"
        >
          <h5 className="text-xs font-bold text-emerald-950 uppercase tracking-widest font-mono">
            Farmer Profile Metrics:
          </h5>

          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-zinc-700 uppercase tracking-wide">
              State Territory:
            </label>
            <input
              type="text"
              value={schemeForm.farmingState}
              onChange={(e) =>
                setSchemeForm((prev) => ({ ...prev, farmingState: e.target.value }))
              }
              className="w-full bg-white border border-zinc-200 text-zinc-900 rounded-xl px-3.5 py-2.5 text-xs outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10"
            />
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-zinc-700 uppercase tracking-wide">
                Land Size (Acres):
              </label>
              <input
                type="number"
                step="0.1"
                value={schemeForm.landSize}
                onChange={(e) =>
                  setSchemeForm((prev) => ({ ...prev, landSize: e.target.value }))
                }
                className="w-full bg-white border border-zinc-200 text-zinc-900 rounded-xl px-3 py-2 text-xs outline-none focus:border-emerald-600"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-[11px] font-bold text-zinc-700 uppercase tracking-wide">
                Primary Crop:
              </label>
              <input
                type="text"
                value={schemeForm.cropType}
                onChange={(e) =>
                  setSchemeForm((prev) => ({ ...prev, cropType: e.target.value }))
                }
                className="w-full bg-white border border-zinc-200 text-zinc-900 rounded-xl px-3 py-2 text-xs outline-none focus:border-emerald-600"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-zinc-700 uppercase tracking-wide">
              Farmer Category:
            </label>
            <select
              value={schemeForm.category}
              onChange={(e) =>
                setSchemeForm((prev) => ({ ...prev, category: e.target.value }))
              }
              className="w-full bg-white border border-zinc-200 text-zinc-800 rounded-xl px-3 py-2 text-xs outline-none focus:border-emerald-600"
            >
              <option value="Small/Marginal Farmer">Small & Marginal (&lt; 5 Acres)</option>
              <option value="Large Landowner">Large Scale (&gt; 5 Acres)</option>
              <option value="Sharecropper Contract Worker">Tenant Farmer / Sharecropper</option>
              <option value="Cooperative Agrarian Enterprise">Cooperative Farming Union</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={schemeLoading}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-3 rounded-xl transition cursor-pointer"
          >
            {schemeLoading ? "Processing Match Registry..." : "Check Eligible Subsidies"}
          </button>
        </form>

        {/* RESULTS COLUMN */}
        <div className="lg:col-span-8 space-y-5">
          {schemeLoading && (
            <div className="p-12 text-center bg-white border border-zinc-200 rounded-3xl flex flex-col items-center justify-center shadow-sm">
              <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-xs text-emerald-800 font-bold">
                Querying official central schemes and state ministerial agricultural databases...
              </p>
            </div>
          )}

          {!schemeLoading && !schemasResult && (
            <div className="p-8 text-center bg-zinc-50 border border-zinc-200 rounded-3xl flex flex-col items-center justify-center shadow-xs">
              <Landmark className="w-10 h-10 text-emerald-600 mb-3" />
              <h5 className="text-sm font-bold text-zinc-850">Interactive Eligibility Evaluator</h5>
              <p className="text-xs text-zinc-500 max-w-md mt-1.5 leading-relaxed font-semibold">
                Submit your land dimensions and crop type in the left panel to scan real-time welfare catalogs. Or check persistent rural banking credit below.
              </p>
            </div>
          )}

          {!schemeLoading && schemasResult && (
            <div className="space-y-5 animate-fade-in">
              <div className="p-5 bg-emerald-50/50 border border-emerald-100/60 rounded-3xl">
                <h5 className="text-xs font-bold text-emerald-950 uppercase tracking-wider mb-2 flex items-center gap-2 font-mono">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600" />
                  <span>Agronomist Official Evaluation:</span>
                </h5>
                <p className="text-zinc-700 text-xs leading-relaxed font-medium">
                  {schemasResult.agentAdvice}
                </p>
              </div>

              <div className="space-y-3">
                <span className="block text-xs font-bold text-zinc-500 uppercase tracking-wider font-mono">
                  Matched Policy Benefits Eligible for you:
                </span>

                {schemasResult.eligibleSchemes.map((scheme, idx) => (
                  <div
                    key={idx}
                    className="p-5 bg-white border border-zinc-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm hover:border-emerald-200 transition"
                  >
                    <div className="space-y-1.5Packed font-sans">
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] bg-emerald-100 text-emerald-800 font-semibold border border-emerald-200 px-2 py-0.5 rounded-full font-mono">
                          {scheme.status}
                        </span>
                        <h6 className="text-xs font-extrabold text-zinc-900">{scheme.name}</h6>
                      </div>
                      <p className="text-[11px] text-zinc-500 leading-relaxed font-medium">
                        {scheme.benefit}
                      </p>
                    </div>
                    <a
                      href={scheme.actionLink}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-emerald-600 font-bold flex items-center gap-0.5 hover:underline shrink-0"
                    >
                      <span>Apply Online</span>
                      <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-[#fbfbf9] border border-zinc-200/60 text-[10px] text-zinc-500 rounded-xl leading-relaxed">
                Disclaimer: Subsidies matching parameters represent state guidelines. Contact your local panchayat representative or village officer to finalize paper stamps.
              </div>
            </div>
          )}
        </div>
      </div>

      {/* LOANS & POLICY ENCYCLOPEDIA */}
      <div className="p-6 md:p-8 bg-zinc-50 rounded-3xl border border-zinc-200 shadow-sm space-y-6">
        <div>
          <h4 className="text-xs font-mono font-bold text-emerald-600 uppercase tracking-widest flex items-center gap-1.5">
            <Landmark className="w-4.5 h-4.5" />
            <span>Rural Credit Commission</span>
          </h4>
          <h3 className="text-xl font-bold font-display text-emerald-950 mt-1">
            Official Agricultural Loans & Credit Encyclopedia
          </h3>
          <p className="text-zinc-500 text-xs mt-1">
            Compare premium collateral-free loan rates and state-sponsored interest relief schemes designed to free farmers from commercial middleman interest traps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* LOAN 1: KCC */}
          <div className="bg-white p-5 rounded-2xl border border-zinc-200 hover:border-emerald-250 hover:shadow-xs transition flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-150 px-2 py-0.5 rounded font-mono">
                  INTEREST SUBVENTION
                </span>
                <span className="text-xs font-mono font-bold text-emerald-600">4.0% p.a.</span>
              </div>
              <h5 className="text-xs font-extrabold text-[#111] leading-tight">
                Kisan Credit Card (KCC) Crop Loan
              </h5>
              <p className="text-[10px] text-zinc-500 leading-normal font-semibold">
                Collateral-free loans up to ₹1.6 Lakhs (extends to ₹3 Lakhs with prompt repayment subvention of 3%). Covers crop sowing seed costs, crop maintenance, and household grain bins.
              </p>
            </div>
            <button
              onClick={() => watchRecommendedVideo("https://www.youtube.com/embed/dQw4w9WgXcQ")}
              className="w-full bg-[#fbfbf9] hover:bg-emerald-50 text-emerald-800 border border-zinc-200 hover:border-emerald-100 rounded-xl py-2 text-[10px] font-extrabold flex items-center justify-center gap-1 cursor-pointer transition"
            >
              <Play className="w-3.5 h-3.5 fill-emerald-800 text-emerald-800" />
              <span>How To Apply Video Guide</span>
            </button>
          </div>

          {/* LOAN 2: PM KUSUM */}
          <div className="bg-white p-5 rounded-2xl border border-zinc-200 hover:border-emerald-250 hover:shadow-xs transition flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold text-amber-800 bg-amber-50 border border-amber-150 px-2 py-0.5 rounded font-mono">
                  90% STATE SUBSIDY
                </span>
                <span className="text-xs font-mono font-bold text-amber-600">No Collateral</span>
              </div>
              <h5 className="text-xs font-extrabold text-[#111] leading-tight">
                PM-KUSUM Solar Water Pump Scheme
              </h5>
              <p className="text-[10px] text-zinc-500 leading-normal font-semibold">
                Get up to 90% financial aid to assemble solar-driven water pumps on arid fields. Generates double harvests under hot sunshine without expensive diesel fuels or electricity.
              </p>
            </div>
            <button
              onClick={() => watchRecommendedVideo("https://www.youtube.com/embed/dQw4w9WgXcQ")}
              className="w-full bg-[#fbfbf9] hover:bg-emerald-50 text-emerald-800 border border-zinc-200 hover:border-emerald-100 rounded-xl py-2 text-[10px] font-extrabold flex items-center justify-center gap-1 cursor-pointer transition"
            >
              <Play className="w-3.5 h-3.5 fill-emerald-800 text-emerald-800" />
              <span>Watch Installation Steps Guide</span>
            </button>
          </div>

          {/* LOAN 3: COLD CHAINS */}
          <div className="bg-white p-5 rounded-2xl border border-zinc-200 hover:border-emerald-250 hover:shadow-xs transition flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold text-indigo-800 bg-indigo-50 border border-indigo-150 px-2 py-0.5 rounded font-mono">
                  NHB CO-OP GRANT
                </span>
                <span className="text-xs font-mono font-bold text-indigo-600">50% Grant</span>
              </div>
              <h5 className="text-xs font-extrabold text-[#111] leading-tight">
                Horticulture Cold Storage Credit
              </h5>
              <p className="text-[10px] text-zinc-500 leading-normal font-semibold">
                Capital backing grant for constructing co-operative refrigeration silos and pre-cooling warehouses. Slows potato or fruit rot so you can sell when market prices hit their peak.
              </p>
            </div>
            <button
              onClick={() => watchRecommendedVideo("https://www.youtube.com/embed/dQw4w9WgXcQ")}
              className="w-full bg-[#fbfbf9] hover:bg-emerald-50 text-emerald-800 border border-zinc-200 hover:border-emerald-100 rounded-xl py-2 text-[10px] font-extrabold flex items-center justify-center gap-1 cursor-pointer transition"
            >
              <Play className="w-3.5 h-3.5 fill-emerald-800 text-emerald-800" />
              <span>Play Grant Application Guide</span>
            </button>
          </div>
        </div>

        {/* HELPFUL BANNER IF THEY DON'T KNOW */}
        <div className="bg-emerald-50/50 border border-emerald-150 rounded-2xl p-4 flex flex-col md:flex-row items-center md:justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-emerald-600 text-white rounded-lg mt-0.5 shrink-0">
              <HelpCircle className="w-4.5 h-4.5" />
            </div>
            <div>
              <h6 className="text-xs font-extrabold text-[#111]">
                Are paperwork and portals too complicated for your family?
              </h6>
              <p className="text-[10px] text-zinc-500 font-semibold mt-0.5">
                Don&#39;t worry! All instructions are simplified into local-language voice guides and videos in the Farming Gurukul tab page. Tap below to launch full courses immediately.
              </p>
            </div>
          </div>
          <button
            onClick={() => watchRecommendedVideo("https://www.youtube.com/embed/dQw4w9WgXcQ")}
            className="text-[11px] bg-emerald-600 hover:bg-emerald-750 text-white px-4 py-2.5 rounded-xl font-extrabold transition shrink-0 cursor-pointer flex items-center gap-1"
          >
            <Play className="w-3 h-3 fill-white" />
            <span>Open Recommended Videos</span>
          </button>
        </div>
      </div>
    </div>
  );
}
