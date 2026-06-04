import React from "react";
import { ShoppingBag, ShoppingCart, Store, ShieldAlert, BadgePercent, ArrowUpRight, TrendingUp, Phone, Ban } from "lucide-react";
import { MarketplaceItem } from "../types";

interface MarketplaceProps {
  language: string;
  cartCount: number;
  setCartCount: React.Dispatch<React.SetStateAction<number>>;
  marketplaceList: MarketplaceItem[];
  setMarketplaceList: React.Dispatch<React.SetStateAction<MarketplaceItem[]>>;
  addCropForm: {
    cropName: string;
    quantity: string;
    listedPrice: string;
    category: string;
  };
  setAddCropForm: React.Dispatch<React.SetStateAction<{
    cropName: string;
    quantity: string;
    listedPrice: string;
    category: string;
  }>>;
  handleAddCropListing: (e: React.FormEvent) => void;
}

export default function MarketplaceSection({
  language,
  cartCount,
  setCartCount,
  marketplaceList,
  setMarketplaceList,
  addCropForm,
  setAddCropForm,
  handleAddCropListing,
}: MarketplaceProps) {
  return (
    <div className="space-y-8 animate-fade-in text-zinc-800">
      <div className="border-b border-emerald-100 pb-5 flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-100 text-emerald-800 rounded-2xl">
            <ShoppingBag className="w-7 h-7" />
          </div>
          <div>
            <h4 className="text-2xl font-bold font-display text-emerald-950">
              Direct-To-Buyer P2P Marketplace
            </h4>
            <p className="text-zinc-500 text-sm mt-1">
              Bypass exploitative middlemen commissions. Sell organic rice, dry chillies, and potatoes directly to wholesale cooperations.
            </p>
          </div>
        </div>

        {/* CART CHIP */}
        <div className="flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-100/60 px-4 py-2 rounded-2xl font-bold text-xs h-fit w-fit">
          <ShoppingCart className="w-4 h-4 text-emerald-600" />
          <span>Active Bids Requested: {cartCount}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* HARVEST LISTING FORM */}
        <div className="lg:col-span-4 bg-emerald-50/20 border border-emerald-100/60 p-5 rounded-3xl space-y-4">
          <h5 className="text-xs font-bold text-emerald-950 uppercase tracking-widest font-mono">
            List Your Bulk Harvest:
          </h5>

          <form onSubmit={handleAddCropListing} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-zinc-700 block uppercase tracking-wide">
                Yield Details:
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Organic Kurnool Sona Masuri Paddy"
                value={addCropForm.cropName}
                onChange={(e) =>
                  setAddCropForm((p) => ({ ...p, cropName: e.target.value }))
                }
                className="w-full bg-white border border-zinc-200 text-zinc-900 rounded-xl px-3.5 py-2.5 text-xs outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-700 block uppercase tracking-wide">
                  Available Qty (Tons):
                </label>
                <input
                  type="number"
                  required
                  step="0.1"
                  placeholder="3.5"
                  value={addCropForm.quantity}
                  onChange={(e) =>
                    setAddCropForm((p) => ({ ...p, quantity: e.target.value }))
                  }
                  className="w-full bg-white border border-zinc-200 text-zinc-900 rounded-xl px-3 py-2 text-xs outline-none focus:border-emerald-600"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-700 block uppercase tracking-wide">
                  Your Quote (₹ / Kg):
                </label>
                <input
                  type="number"
                  required
                  placeholder="30"
                  value={addCropForm.listedPrice}
                  onChange={(e) =>
                    setAddCropForm((p) => ({ ...p, listedPrice: e.target.value }))
                  }
                  className="w-full bg-white border border-zinc-200 text-zinc-900 rounded-xl px-3 py-2 text-xs outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-zinc-700 block uppercase tracking-wide">
                Crop Category:
              </label>
              <select
                value={addCropForm.category}
                onChange={(e) =>
                  setAddCropForm((p) => ({ ...p, category: e.target.value }))
                }
                className="w-full bg-white border border-zinc-200 text-zinc-800 rounded-xl px-3 py-2.5 text-xs outline-none focus:border-emerald-600"
              >
                <option value="Grains">Grain Grains</option>
                <option value="Vegetables">Fresh Vegetables</option>
                <option value="Fruits">Orchard Fruits</option>
                <option value="Spices">Spices & Pepper</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-3 rounded-xl cursor-pointer transition active:scale-98"
            >
              List Crop in Wholesale Index
            </button>
          </form>
        </div>

        {/* FEED GRID LISTINGS */}
        <div className="lg:col-span-8 space-y-4">
          <span className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">
            Active cooperative and wholesale entries in your region:
          </span>

          <div className="grid grid-cols-1 gap-4">
            {marketplaceList.map((item) => (
              <div
                key={item.id}
                className="p-5 bg-white border border-zinc-200 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-sm hover:border-emerald-200 transition"
              >
                <div className="flex items-start gap-4">
                  <img
                    src={item.images}
                    alt={item.cropName}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-2xl object-cover border border-zinc-100"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] bg-emerald-50 text-emerald-800 border border-emerald-100 font-extrabold px-2 py-0.5 rounded-full font-mono">
                        {item.category}
                      </span>
                      <h6 className="text-sm font-extrabold text-zinc-900 leading-none">
                        {item.cropName}
                      </h6>
                    </div>
                    <p className="text-xs text-zinc-500 font-medium leading-none">
                      Farmer: <span className="text-zinc-800 font-semibold">{item.farmerName}</span> • {item.location}
                    </p>
                    <p className="text-[11px] text-emerald-700 font-medium">
                      Matched distributors: <span className="font-bold underline">{item.buyersMatchedCount} companies ready to purchase</span>
                    </p>
                  </div>
                </div>

                <div className="flex md:flex-col justify-between items-end gap-2 border-t md:border-t-0 pt-3 md:pt-0 border-zinc-100">
                  <div className="text-right">
                    <span className="text-[9px] text-zinc-400 uppercase font-mono block">Yield Available</span>
                    <span className="text-sm font-extrabold text-zinc-800">{item.quantity}</span>
                  </div>

                  <div className="text-right">
                    <span className="text-[9px] text-zinc-400 uppercase font-mono block">Direct Price Quote</span>
                    <div className="flex items-center gap-1.5 justify-end">
                      <span className="text-base font-extrabold text-emerald-600">₹{item.listedPrice}/Kg</span>
                      <span className="text-xs text-zinc-400 line-through">₹{item.marketAveragePrice}/Kg</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setCartCount((prev) => prev + 1);
                      alert(
                        "Interest registered directly. We will match your contact details over regional SMS within minutes."
                      );
                    }}
                    className="text-[11px] bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl transition duration-150 transform active:scale-95"
                  >
                    Send Direct Deal Proposal
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* DIRECT PROCUREMENT & BETTER PRICE MODULE */}
      <div className="p-6 md:p-8 bg-[#fdfdfb] rounded-3xl border border-zinc-200 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h4 className="text-xs font-mono font-bold text-emerald-600 uppercase tracking-widest flex items-center gap-1.5">
              <Store className="w-4.5 h-4.5" />
              <span>Certified direct buyers matching</span>
            </h4>
            <h3 className="text-xl font-bold font-display text-emerald-950 mt-1">
              Bypass Middlemen: Direct Procurement Contract Center
            </h3>
            <p className="text-zinc-500 text-xs mt-1">
              Bypass high wholesale broker commissions, unreasonable weight deductions, and payment delays by contracting directly with high-volume buyers.
            </p>
          </div>

          <div className="p-3 bg-rose-50 border border-rose-100/60 rounded-2xl flex items-center gap-2 text-rose-800 text-[10px] font-bold font-mono">
            <Ban className="w-4 h-4 text-rose-600" />
            <span>COMMISSION SAVED: UP TO 25% BROKER FEE</span>
          </div>
        </div>

        {/* PRICE COMPARISON CALCULATOR INFO WINDOW */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          <div className="md:col-span-4 bg-zinc-50 p-5 rounded-2xl border border-zinc-200/60 flex flex-col justify-between space-y-4">
            <h5 className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider font-mono">
              Broker Brokerage Deductions Analysis:
            </h5>

            <div className="space-y-2.5 font-sans">
              <div className="flex justify-between items-center text-xs pb-1.5 border-b border-zinc-200/65">
                <span className="text-zinc-500 font-semibold">Traditional Mandi Broker:</span>
                <span className="text-rose-600 font-extrabold">12% - 15% Comm.</span>
              </div>
              <div className="flex justify-between items-center text-xs pb-1.5 border-b border-zinc-200/65">
                <span className="text-zinc-500 font-semibold">Arbitrary Wetness Cuts:</span>
                <span className="text-rose-600 font-extrabold">Auto 5% Weight loss</span>
              </div>
              <div className="flex justify-between items-center text-xs pb-1.5 border-b border-zinc-200/65">
                <span className="text-zinc-500 font-semibold">Payment Waiting Cycle:</span>
                <span className="text-rose-600 font-extrabold">10 - 20 Postponed Days</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-emerald-900 font-bold">FarmCare Direct Deal:</span>
                <span className="text-emerald-700 font-extrabold">0% Fees, Bank Instant Transfer</span>
              </div>
            </div>

            <div className="p-3.5 bg-[#fcfbf7] border border-orange-100 rounded-xl space-y-1 text-[10px] text-zinc-650 font-semibold leading-relaxed">
              <ShieldAlert className="w-4 h-4 text-orange-600 inline mr-1.5" />
              <span>Middlemen usually cheat crop weight measurements by altering sorting scales in rural checkposts. Use our verified weigh-bridge checklist inside.</span>
            </div>
          </div>

          {/* ACTIVE DIRECT PURCHASER GRID */}
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                buyer: "Tata SmartAgrarian Procurement Corp",
                category: "Grains & Paddy",
                offers: 31500, // Per Ton
                mandiRate: 26000,
                rating: 4.9,
                location: "Secunderabad Depot (Regional Hub)",
                phone: "+91 94411 20042"
              },
              {
                buyer: "Organic Spices Export Ltd (Cochin Hub)",
                category: "Dry Chilli / Spices",
                offers: 210000,
                mandiRate: 180000,
                rating: 4.8,
                location: "Cochin Port Terminal Office",
                phone: "+91 98402 31109"
              },
              {
                buyer: "Reliance Retail Cooperative Ltd",
                category: "Potatoes & Root Crops",
                offers: 34000,
                mandiRate: 28500,
                rating: 4.7,
                location: "Coimbatore Industrial Cold Chain Hub",
                phone: "+91 97204 45520"
              },
              {
                buyer: "Kisan Sathi Wheat Export Consortium",
                category: "Grains & Cereals",
                offers: 23500,
                mandiRate: 19800,
                rating: 4.9,
                location: "Indore Grain Port Terminus",
                phone: "+91 88120 44231"
              }
            ].map((buyer, idx) => {
              const diffSavings = buyer.offers - buyer.mandiRate;
              return (
                <div key={idx} className="bg-white p-4 rounded-2xl border border-zinc-200 hover:border-emerald-200 hover:shadow-xs transition flex flex-col justify-between space-y-3.5">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] bg-emerald-50 text-emerald-800 border border-emerald-100 px-2 py-0.5 rounded-full font-mono font-bold">
                        {buyer.category}
                      </span>
                      <span className="text-[10px] text-zinc-400 font-bold font-mono">★ {buyer.rating} Rating</span>
                    </div>

                    <h6 className="text-xs font-extrabold text-zinc-900 leading-snug">
                      {buyer.buyer}
                    </h6>
                    <p className="text-[10px] text-zinc-500 leading-tight">
                      📍 {buyer.location}
                    </p>

                    <div className="p-2.5 bg-emerald-50/40 rounded-xl space-y-1">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="text-zinc-500 font-semibold font-sans">Direct Offer:</span>
                        <span className="text-emerald-700 font-extrabold">₹{(buyer.offers/1000).toFixed(1)}/Kg</span>
                      </div>
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="text-zinc-500 font-semibold font-sans">Traditional Mandi Limit:</span>
                        <span className="text-rose-500 font-bold">₹{(buyer.mandiRate/1000).toFixed(1)}/Kg</span>
                      </div>
                      <div className="flex justify-between items-center text-[10px] pt-1.5 border-t border-emerald-100/30">
                        <span className="text-[#111] font-bold font-sans">Net Revenue Gain:</span>
                        <span className="text-emerald-800 font-extrabold">+₹{(diffSavings/1000).toFixed(1)} / Kg (+{(diffSavings/buyer.mandiRate * 100).toFixed(0)}%)</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 font-mono">
                    <a
                      href={`tel:${buyer.phone}`}
                      onClick={() => alert(`Calling verified procurement buyer direct line: ${buyer.phone}`)}
                      className="flex-1 bg-zinc-50 hover:bg-zinc-100 text-[#111] border border-zinc-200 rounded-xl py-2 text-[10px] font-extrabold flex items-center justify-center gap-1.5 transition"
                    >
                      <Phone className="w-3 h-3 text-emerald-700" />
                      <span>Direct GSM Call</span>
                    </a>
                    <button
                      onClick={() => {
                        setCartCount(prev => prev + 1);
                        alert(`Direct agreement generated successfully with ${buyer.buyer}! Direct transaction code: DC-${Math.floor(Math.random() * 89999 + 10000)}. No broker or mandi commission will apply.`);
                      }}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl px-3.5 py-2 text-[10px] font-extrabold flex items-center justify-center transition active:scale-95 cursor-pointer"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                      <span>Lock Best Rate</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
