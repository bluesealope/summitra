import React, { useState } from 'react';
import { 
  Calculator, 
  DollarSign, 
  Users, 
  Calendar, 
  Mountain, 
  Plus, 
  Check, 
  ArrowRight,
  TrendingDown,
  Info,
  Save,
  Trash2,
  CheckCircle2
} from 'lucide-react';
import { usePlanner } from '../../context/PlannerContext';
import { INDONESIA_MOUNTAINS } from '../../data/mountains';
import { formatRupiah } from '../../utils/formatters';

export const HikingPlanner: React.FC = () => {
  const { budget, updateBudget, totalBudget, hikingPlans, addHikingPlan } = usePlanner();
  const [teamSize, setTeamSize] = useState<number>(3);
  const [selectedMountainId, setSelectedMountainId] = useState<string>(INDONESIA_MOUNTAINS[0].id);
  const [targetDate, setTargetDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [planTitle, setPlanTitle] = useState<string>('');
  const [presetApplied, setPresetApplied] = useState<string>('Standard');
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  const selectedMountain = INDONESIA_MOUNTAINS.find(m => m.id === selectedMountainId) || INDONESIA_MOUNTAINS[0];
  const costPerPerson = Math.round(totalBudget / (teamSize || 1));

  const applyPreset = (type: 'Ultralight' | 'Standard' | 'Luxury') => {
    setPresetApplied(type);
    if (type === 'Ultralight') {
      updateBudget('transportation', 250000);
      updateBudget('simaksiTicket', selectedMountain.simaksiFee || 35000);
      updateBudget('logistics', 150000);
      updateBudget('gearRental', 0);
      updateBudget('lodging', 0);
      updateBudget('guideOrPorter', 0);
      updateBudget('emergencyFund', 100000);
    } else if (type === 'Standard') {
      updateBudget('transportation', 450000);
      updateBudget('simaksiTicket', selectedMountain.simaksiFee || 50000);
      updateBudget('logistics', 280000);
      updateBudget('gearRental', 150000);
      updateBudget('lodging', 120000);
      updateBudget('guideOrPorter', 350000);
      updateBudget('emergencyFund', 200000);
    } else {
      updateBudget('transportation', 850000);
      updateBudget('simaksiTicket', selectedMountain.simaksiFee || 50000);
      updateBudget('logistics', 450000);
      updateBudget('gearRental', 250000);
      updateBudget('lodging', 300000);
      updateBudget('guideOrPorter', 900000);
      updateBudget('emergencyFund', 400000);
    }
  };

  const handleSavePlan = (e: React.FormEvent) => {
    e.preventDefault();
    addHikingPlan({
      title: planTitle.trim() || `Ekspedisi ${selectedMountain.name}`,
      mountainId: selectedMountain.id,
      mountainName: selectedMountain.name,
      targetDate: targetDate || '2026-12-01',
      durationDays: 3,
      teamSize: teamSize,
      budget: { ...budget },
      checklist: [],
      status: 'Planning'
    });

    setPlanTitle('');
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Header */}
      <div className="space-y-3">
        <span className="text-xs font-black tracking-widest text-sage uppercase">
          Kalkulator Finansial & Logistik
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-black text-forest dark:text-cream uppercase">
          Hiking Budget Calculator
        </h1>
        <p className="text-sm text-summitDark/70 dark:text-cream/70 max-w-2xl leading-relaxed">
          Rencanakan seluruh rincian pengeluaran ekspedisi pendakian secara otomatis dan transparan bersama tim Anda.
        </p>
      </div>

      {saveSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3 text-emerald-700 dark:text-emerald-400 text-xs font-bold animate-fadeIn">
          <CheckCircle2 className="w-5 h-5" />
          <span>Rencana pendakian Anda berhasil disimpan ke daftar target ekspedisi!</span>
        </div>
      )}

      {/* Preset Buttons */}
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-xs font-bold text-summitDark/60 dark:text-cream/60">Pilihan Skema Anggaran:</span>
        <button
          onClick={() => applyPreset('Ultralight')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            presetApplied === 'Ultralight'
              ? 'bg-forest text-cream dark:bg-sage dark:text-summitDark shadow-sm'
              : 'bg-white dark:bg-summitDark-card border border-sage-200 dark:border-summitDark-border text-summitDark dark:text-cream'
          }`}
        >
          Backpacker / Mandiri
        </button>
        <button
          onClick={() => applyPreset('Standard')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            presetApplied === 'Standard'
              ? 'bg-forest text-cream dark:bg-sage dark:text-summitDark shadow-sm'
              : 'bg-white dark:bg-summitDark-card border border-sage-200 dark:border-summitDark-border text-summitDark dark:text-cream'
          }`}
        >
          Standar Ekspedisi
        </button>
        <button
          onClick={() => applyPreset('Luxury')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            presetApplied === 'Luxury'
              ? 'bg-forest text-cream dark:bg-sage dark:text-summitDark shadow-sm'
              : 'bg-white dark:bg-summitDark-card border border-sage-200 dark:border-summitDark-border text-summitDark dark:text-cream'
          }`}
        >
          Full Porter & Guide Service
        </button>
      </div>

      {/* Main Calculator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (2 Cols): Budget Input Categories */}
        <div className="lg:col-span-2 p-8 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="font-display text-xl font-bold uppercase text-forest dark:text-cream">
              Rincian Pos Anggaran
            </h2>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-summitDark/60 dark:text-cream/60">Gunung Tujuan:</span>
              <select
                value={selectedMountainId}
                onChange={(e) => {
                  setSelectedMountainId(e.target.value);
                  const m = INDONESIA_MOUNTAINS.find(x => x.id === e.target.value);
                  if (m) updateBudget('simaksiTicket', m.simaksiFee);
                }}
                className="px-3 py-1.5 rounded-lg bg-cream/50 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-xs font-bold text-forest dark:text-cream"
              >
                {INDONESIA_MOUNTAINS.map((m) => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
            {/* 1. Transportasi */}
            <div className="space-y-1.5">
              <label className="font-bold text-summitDark dark:text-cream block">
                1. Transportasi (Tiket Kereta / Bus / Bensin / Ojek Basecamp)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-sage">Rp</span>
                <input
                  type="number"
                  value={budget.transportation}
                  onChange={(e) => updateBudget('transportation', Number(e.target.value) || 0)}
                  className="w-full pl-12 pr-4 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border font-mono font-bold text-sm text-forest dark:text-cream"
                />
              </div>
              <div className="flex justify-between items-center text-[10px] text-sage font-mono font-semibold pt-0.5">
                <span>Format Standar:</span>
                <span className="font-bold text-forest dark:text-cream">{formatRupiah(budget.transportation)}</span>
              </div>
            </div>

            {/* 2. Simaksi */}
            <div className="space-y-1.5">
              <label className="font-bold text-summitDark dark:text-cream block">
                2. Tiket Masuk & Asuransi (Simaksi Resmi {selectedMountain.name})
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-sage">Rp</span>
                <input
                  type="number"
                  value={budget.simaksiTicket}
                  onChange={(e) => updateBudget('simaksiTicket', Number(e.target.value) || 0)}
                  className="w-full pl-12 pr-4 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border font-mono font-bold text-sm text-forest dark:text-cream"
                />
              </div>
              <div className="flex justify-between items-center text-[10px] text-sage font-mono font-semibold pt-0.5">
                <span>Format Standar:</span>
                <span className="font-bold text-forest dark:text-cream">{formatRupiah(budget.simaksiTicket)}</span>
              </div>
            </div>

            {/* 3. Logistik */}
            <div className="space-y-1.5">
              <label className="font-bold text-summitDark dark:text-cream block">
                3. Logistik Makanan, Air Mineral & Gas Kompor
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-sage">Rp</span>
                <input
                  type="number"
                  value={budget.logistics}
                  onChange={(e) => updateBudget('logistics', Number(e.target.value) || 0)}
                  className="w-full pl-12 pr-4 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border font-mono font-bold text-sm text-forest dark:text-cream"
                />
              </div>
              <div className="flex justify-between items-center text-[10px] text-sage font-mono font-semibold pt-0.5">
                <span>Format Standar:</span>
                <span className="font-bold text-forest dark:text-cream">{formatRupiah(budget.logistics)}</span>
              </div>
            </div>

            {/* 4. Sewa Peralatan */}
            <div className="space-y-1.5">
              <label className="font-bold text-summitDark dark:text-cream block">
                4. Sewa Peralatan (Tenda, Matras, SB, Carrier)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-sage">Rp</span>
                <input
                  type="number"
                  value={budget.gearRental}
                  onChange={(e) => updateBudget('gearRental', Number(e.target.value) || 0)}
                  className="w-full pl-12 pr-4 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border font-mono font-bold text-sm text-forest dark:text-cream"
                />
              </div>
              <div className="flex justify-between items-center text-[10px] text-sage font-mono font-semibold pt-0.5">
                <span>Format Standar:</span>
                <span className="font-bold text-forest dark:text-cream">{formatRupiah(budget.gearRental)}</span>
              </div>
            </div>

            {/* 5. Penginapan */}
            <div className="space-y-1.5">
              <label className="font-bold text-summitDark dark:text-cream block">
                5. Penginapan / Homestay Basecamp Pra-Pendakian
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-sage">Rp</span>
                <input
                  type="number"
                  value={budget.lodging}
                  onChange={(e) => updateBudget('lodging', Number(e.target.value) || 0)}
                  className="w-full pl-12 pr-4 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border font-mono font-bold text-sm text-forest dark:text-cream"
                />
              </div>
              <div className="flex justify-between items-center text-[10px] text-sage font-mono font-semibold pt-0.5">
                <span>Format Standar:</span>
                <span className="font-bold text-forest dark:text-cream">{formatRupiah(budget.lodging)}</span>
              </div>
            </div>

            {/* 6. Guide / Porter */}
            <div className="space-y-1.5">
              <label className="font-bold text-summitDark dark:text-cream block">
                6. Jasa Guide Lokal & Porter
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-sage">Rp</span>
                <input
                  type="number"
                  value={budget.guideOrPorter}
                  onChange={(e) => updateBudget('guideOrPorter', Number(e.target.value) || 0)}
                  className="w-full pl-12 pr-4 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border font-mono font-bold text-sm text-forest dark:text-cream"
                />
              </div>
              <div className="flex justify-between items-center text-[10px] text-sage font-mono font-semibold pt-0.5">
                <span>Format Standar:</span>
                <span className="font-bold text-forest dark:text-cream">{formatRupiah(budget.guideOrPorter)}</span>
              </div>
            </div>

            {/* 7. Dana Darurat */}
            <div className="sm:col-span-2 space-y-1.5">
              <label className="font-bold text-summitDark dark:text-cream block">
                7. Dana Darurat & Biaya Tak Terduga (Wajib dicadangkan)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-sage">Rp</span>
                <input
                  type="number"
                  value={budget.emergencyFund}
                  onChange={(e) => updateBudget('emergencyFund', Number(e.target.value) || 0)}
                  className="w-full pl-12 pr-4 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border font-mono font-bold text-sm text-forest dark:text-cream"
                />
              </div>
              <div className="flex justify-between items-center text-[10px] text-sage font-mono font-semibold pt-0.5">
                <span>Format Standar:</span>
                <span className="font-bold text-forest dark:text-cream">{formatRupiah(budget.emergencyFund)}</span>
              </div>
            </div>
          </div>

          {/* Save Plan Section */}
          <div className="pt-4 border-t border-sage-100 dark:border-summitDark-border flex flex-col sm:flex-row items-center gap-3">
            <input
              type="text"
              placeholder={`Nama Rencana (misal: Ekspedisi ${selectedMountain.name} Bareng Tim)...`}
              value={planTitle}
              onChange={(e) => setPlanTitle(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-xs text-forest dark:text-cream focus:ring-2 focus:ring-sage"
            />
            <button
              onClick={handleSavePlan}
              className="px-5 py-2.5 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-forest-600 transition-colors shrink-0 shadow-sm"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Rencana</span>
            </button>
          </div>
        </div>

        {/* Right Column (1 Col): Total Calculation & Team Split */}
        <div className="space-y-6">
          <div className="p-8 rounded-3xl bg-forest dark:bg-summitDark-card border-2 border-forest-600 dark:border-summitDark-border text-cream space-y-6 shadow-xl">
            <div>
              <span className="text-[10px] text-sage-300 font-bold uppercase tracking-widest block">
                Total Estimasi Anggaran
              </span>
              <p className="font-display text-3xl sm:text-4xl font-black text-white mt-1">
                {formatRupiah(totalBudget)}
              </p>
            </div>

            {/* Team Size Slider */}
            <div className="space-y-2 pt-4 border-t border-forest-600 dark:border-summitDark-border">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-sage-200">Jumlah Anggota Tim:</span>
                <span className="font-bold text-white text-sm">{teamSize} Orang</span>
              </div>
              <input
                type="range"
                min="1"
                max="12"
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="w-full accent-sage cursor-pointer"
              />
            </div>

            {/* Cost Per Person */}
            <div className="p-4 rounded-2xl bg-forest-900/80 dark:bg-summitDark-light border border-sage/20 space-y-1">
              <span className="text-[10px] text-sage-300 uppercase tracking-wider block">
                Estimasi Patungan Per Orang
              </span>
              <p className="font-display text-2xl font-bold text-amber-300">
                {formatRupiah(costPerPerson)}
              </p>
              <p className="text-[10px] text-cream/70">
                *Dihitung dari total keseluruhan dibagi {teamSize} pendaki.
              </p>
            </div>

            <div className="text-[11px] text-cream/80 leading-relaxed flex items-start gap-2 pt-2 border-t border-forest-600">
              <Info className="w-4 h-4 text-sage shrink-0 mt-0.5" />
              <span>
                Selalu siapkan uang tunai (*cash*) cadangan, karena sebagian besar warung dan loket basecamp gunung di Indonesia tidak memiliki sinyal EDC / QRIS.
              </span>
            </div>
          </div>

          {/* Saved Plans Preview */}
          {hikingPlans.length > 0 && (
            <div className="p-6 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft space-y-4">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-forest dark:text-cream">
                Rencana Tersimpan ({hikingPlans.length})
              </h3>
              <div className="space-y-2.5">
                {hikingPlans.map((plan) => (
                  <div
                    key={plan.id}
                    className="p-3 rounded-xl bg-cream/40 dark:bg-summitDark-light text-xs flex items-center justify-between"
                  >
                    <div>
                      <p className="font-bold text-forest dark:text-cream">{plan.title}</p>
                      <p className="text-[10px] text-sage">{plan.teamSize} Orang • {plan.targetDate}</p>
                    </div>
                    <span className="font-mono font-bold text-forest dark:text-cream text-xs">
                      {formatRupiah(plan.budget.transportation + plan.budget.simaksiTicket + plan.budget.logistics + plan.budget.gearRental + plan.budget.lodging + plan.budget.guideOrPorter + plan.budget.emergencyFund)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
