import React, { useState } from 'react';
import { 
  CheckSquare, 
  Square, 
  Plus, 
  Trash2, 
  RotateCcw, 
  Weight, 
  ShieldCheck, 
  Sparkles,
  Layers,
  CheckCheck,
  XCircle
} from 'lucide-react';
import { usePlanner } from '../../context/PlannerContext';
import { GearItem } from '../../types';

export const SmartGearChecklist: React.FC = () => {
  const { gearList, toggleGearItem, addGearItem, deleteGearItem, resetGearToDefault } = usePlanner();
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newItemName, setNewItemName] = useState('');
  const [newItemCategory, setNewItemCategory] = useState<GearItem['category']>('Clothing');
  const [newItemPriority, setNewItemPriority] = useState<GearItem['priority']>('Wajib');
  const [newItemWeight, setNewItemWeight] = useState<number>(200);

  const categories = [
    'Semua',
    'Clothing',
    'Navigation',
    'Camping Equipment',
    'Food & Drink',
    'First Aid',
    'Personal Items'
  ];

  const filteredGear = selectedCategory === 'Semua' 
    ? gearList 
    : gearList.filter(item => item.category === selectedCategory);

  const totalItems = gearList.length;
  const checkedItems = gearList.filter(g => g.isChecked).length;
  const progressPercent = totalItems > 0 ? Math.round((checkedItems / totalItems) * 100) : 0;

  const totalWeightGrams = gearList
    .filter(g => g.isChecked)
    .reduce((acc, curr) => acc + (curr.weightGrams || 0), 0);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;

    addGearItem({
      name: newItemName.trim(),
      category: newItemCategory,
      priority: newItemPriority,
      weightGrams: newItemWeight,
      isChecked: false
    });

    setNewItemName('');
    setShowAddModal(false);
  };

  const markAllChecked = (status: boolean) => {
    gearList.forEach(item => {
      if (item.isChecked !== status) {
        toggleGearItem(item.id);
      }
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Header */}
      <div className="space-y-3">
        <span className="text-xs font-black tracking-widest text-sage uppercase">
          Standar Ekspedisi Alam Bebas
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-black text-forest dark:text-cream uppercase">
          Smart Gear Checklist
        </h1>
        <p className="text-sm text-summitDark/70 dark:text-cream/70 max-w-2xl leading-relaxed">
          Pastikan keselamatan Anda di gunung dengan checklist perlengkapan 6 kategori penting. Pantau kesiapan dan total bobot tas carrier sebelum berangkat.
        </p>
      </div>

      {/* Progress & Weight Stats Banner */}
      <div className="rounded-3xl bg-forest dark:bg-summitDark-card border border-forest-600 dark:border-summitDark-border p-6 sm:p-8 text-cream shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 w-full md:w-2/3">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-sage-300 uppercase tracking-wider">Tingkat Kesiapan Perlengkapan</span>
            <span className="text-white font-mono text-sm">{checkedItems} dari {totalItems} Barang ({progressPercent}%)</span>
          </div>
          <div className="w-full h-3 rounded-full bg-forest-900/60 dark:bg-summitDark-light overflow-hidden p-0.5 border border-sage/30">
            <div 
              className="h-full rounded-full bg-gradient-to-r from-sage-400 to-emerald-400 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-[11px] text-cream/70">
            {progressPercent === 100 
              ? '🎉 Sempurna! Semua perlengkapan sudah siap dikemas ke tas carrier.' 
              : 'Periksa kembali barang prioritas "Wajib" seperti tenda, sleeping bag, jaket gore-tex, dan thermal blanket.'}
          </p>
        </div>

        <div className="flex items-center gap-6 self-start md:self-auto border-t md:border-t-0 md:border-l border-forest-600 dark:border-summitDark-border pt-4 md:pt-0 md:pl-8">
          <div>
            <span className="text-[10px] text-sage-300 uppercase tracking-wider block flex items-center gap-1">
              <Weight className="w-3.5 h-3.5 text-sage" />
              Estimasi Beban Carrier
            </span>
            <p className="font-display text-2xl font-black text-amber-300 mt-0.5">
              {(totalWeightGrams / 1000).toFixed(2)} <span className="text-xs font-normal text-cream">kg</span>
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-3 rounded-xl bg-sage-500 hover:bg-sage-400 text-summitDark font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Item</span>
          </button>
        </div>
      </div>

      {/* Quick Action Toolbar */}
      <div className="flex items-center justify-between flex-wrap gap-4 pt-2">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-forest text-cream dark:bg-sage dark:text-summitDark shadow-sm'
                  : 'bg-white dark:bg-summitDark-card border border-sage-200 dark:border-summitDark-border text-summitDark/70 dark:text-cream/70 hover:bg-cream dark:hover:bg-summitDark-light'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs">
          <button
            onClick={() => markAllChecked(true)}
            className="text-forest dark:text-sage font-bold hover:underline flex items-center gap-1"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            <span>Tandai Semua Siap</span>
          </button>
          <span>•</span>
          <button
            onClick={resetGearToDefault}
            className="text-summitDark/60 dark:text-cream/60 hover:text-rose-500 flex items-center gap-1 font-bold"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Standar</span>
          </button>
        </div>
      </div>

      {/* Gear List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredGear.map((item) => (
          <div
            key={item.id}
            onClick={() => toggleGearItem(item.id)}
            className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 select-none ${
              item.isChecked
                ? 'bg-white/80 dark:bg-summitDark-card border-sage dark:border-sage-600/80 shadow-sm'
                : 'bg-cream/40 dark:bg-summitDark-light/50 border-sage-200/60 dark:border-summitDark-border hover:border-sage'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <button 
                type="button" 
                className="text-forest dark:text-sage"
              >
                {item.isChecked ? (
                  <CheckSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Square className="w-5 h-5 text-summitDark/40 dark:text-cream/40" />
                )}
              </button>
              <div>
                <p className={`text-xs font-bold leading-tight ${
                  item.isChecked 
                    ? 'line-through text-summitDark/50 dark:text-cream/50' 
                    : 'text-forest dark:text-cream'
                }`}>
                  {item.name}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] text-sage font-medium">{item.category}</span>
                  {item.weightGrams && (
                    <span className="text-[10px] font-mono text-summitDark/40 dark:text-cream/40">
                      • {item.weightGrams}g
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                item.priority === 'Wajib' 
                  ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400' 
                  : item.priority === 'Penting' 
                  ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                  : 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
              }`}>
                {item.priority}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteGearItem(item.id);
                }}
                className="text-summitDark/20 hover:text-rose-500 transition-colors p-1"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Tambah Gear Item */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-white dark:bg-summitDark-card rounded-3xl border border-sage-200 dark:border-summitDark-border p-6 sm:p-8 space-y-5 shadow-2xl">
            <h3 className="font-display text-xl font-black uppercase text-forest dark:text-cream">
              Tambah Perlengkapan
            </h3>
            <form onSubmit={handleAddItem} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-summitDark dark:text-cream mb-1">
                  Nama Barang
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Pisau Lipat Multifungsi / Trekking Pole"
                  value={newItemName}
                  onChange={(e) => setNewItemName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream"
                />
              </div>

              <div>
                <label className="block font-bold text-summitDark dark:text-cream mb-1">
                  Kategori
                </label>
                <select
                  value={newItemCategory}
                  onChange={(e) => setNewItemCategory(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream font-bold"
                >
                  <option value="Clothing">Clothing</option>
                  <option value="Navigation">Navigation</option>
                  <option value="Camping Equipment">Camping Equipment</option>
                  <option value="Food & Drink">Food & Drink</option>
                  <option value="First Aid">First Aid</option>
                  <option value="Personal Items">Personal Items</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-summitDark dark:text-cream mb-1">
                    Prioritas
                  </label>
                  <select
                    value={newItemPriority}
                    onChange={(e) => setNewItemPriority(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream font-bold"
                  >
                    <option value="Wajib">Wajib</option>
                    <option value="Penting">Penting</option>
                    <option value="Opsional">Opsional</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-summitDark dark:text-cream mb-1">
                    Bobot (Gram)
                  </label>
                  <input
                    type="number"
                    value={newItemWeight}
                    onChange={(e) => setNewItemWeight(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-forest dark:text-cream font-mono"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-sage-200 dark:border-summitDark-border text-summitDark dark:text-cream font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-forest dark:bg-sage text-cream dark:text-summitDark font-bold uppercase tracking-wider"
                >
                  Simpan Barang
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
