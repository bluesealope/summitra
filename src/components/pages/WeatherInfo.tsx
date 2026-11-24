import React, { useState, useEffect } from 'react';
import { 
  CloudSun, 
  Wind, 
  Droplets, 
  Sun, 
  CloudRain, 
  ShieldAlert, 
  ShieldCheck,
  AlertTriangle,
  RefreshCw,
  Clock,
  Compass,
  MapPin,
  CheckCircle2,
  CloudLightning,
  Eye,
  Info
} from 'lucide-react';
import { INDONESIA_MOUNTAINS } from '../../data/mountains';
import { 
  fetchLiveBMKGWeather, 
  MountainWeatherData, 
  BMKG_MOUNTAIN_LOCATIONS,
  BMKGWeatherSlot 
} from '../../data/mountainWeatherBMKG';

interface WeatherInfoProps {
  initialMountainId?: string;
  setSelectedMountainId?: (id: string) => void;
}

export const WeatherInfo: React.FC<WeatherInfoProps> = ({
  initialMountainId,
  setSelectedMountainId: setGlobalSelectedMountainId
}) => {
  const [selectedMountainId, setSelectedMountainId] = useState<string>(
    initialMountainId || 'semeru'
  );
  const [loading, setLoading] = useState<boolean>(true);
  const [weatherData, setWeatherData] = useState<MountainWeatherData | null>(null);
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);

  const selectedMountain = INDONESIA_MOUNTAINS.find(m => m.id === selectedMountainId) || INDONESIA_MOUNTAINS[0];
  const bmkgLocation = BMKG_MOUNTAIN_LOCATIONS[selectedMountainId] || BMKG_MOUNTAIN_LOCATIONS['semeru'];

  const loadBMKGWeather = async (id: string) => {
    setLoading(true);
    try {
      const data = await fetchLiveBMKGWeather(id);
      setWeatherData(data);
    } catch (err) {
      console.error('Failed to load BMKG weather:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBMKGWeather(selectedMountainId);
  }, [selectedMountainId]);

  const activeDayForecast = weatherData?.forecastDays[selectedDayIndex] || weatherData?.forecastDays[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header & BMKG Official Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2 border-b border-sage-200/50 dark:border-summitDark-border">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Prakiraan Resmi BMKG Terintegrasi</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-black text-forest dark:text-cream uppercase tracking-tight">
            Prakiraan Cuaca Pegunungan
          </h1>
          <p className="text-xs sm:text-sm text-summitDark/70 dark:text-cream/70 max-w-2xl leading-relaxed">
            Data meteorologi real-time dari stasiun pemantau BMKG terdekat dipadukan dengan model lapse-rate ketinggian puncak untuk estimasi suhu summit attack.
          </p>
        </div>

        {/* Source verification pill */}
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-sm text-xs">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Logo_Badan_Meteorologi%2C_Klimatologi%2C_dan_Geofisika_%28BMKG%29.png/120px-Logo_Badan_Meteorologi%2C_Klimatologi%2C_dan_Geofisika_%28BMKG%29.png" 
            alt="Logo BMKG" 
            className="w-7 h-7 object-contain"
          />
          <div>
            <p className="font-bold text-forest dark:text-cream">Badan Meteorologi, Klimatologi, dan Geofisika</p>
            <p className="text-[10px] text-summitDark/50 dark:text-cream/50">API Terbuka Data Cuaca Indonesia</p>
          </div>
        </div>
      </div>

      {/* Mountain Selector Bar */}
      <div className="p-5 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="w-10 h-10 rounded-xl bg-forest/10 dark:bg-forest-900/40 text-forest dark:text-sage flex items-center justify-center shrink-0">
            <MapPin className="w-5 h-5" />
          </div>
          <div className="w-full">
            <span className="text-[10px] text-summitDark/50 dark:text-cream/50 uppercase font-bold tracking-wider block">
              Pilih Titik Gunung Pantauan
            </span>
            <select
              value={selectedMountainId}
              onChange={(e) => {
                const val = e.target.value;
                setSelectedMountainId(val);
                if (setGlobalSelectedMountainId) {
                  setGlobalSelectedMountainId(val);
                }
              }}
              className="w-full sm:w-80 px-3.5 py-2 rounded-xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border font-display font-bold text-sm text-forest dark:text-cream focus:ring-2 focus:ring-sage"
            >
              {INDONESIA_MOUNTAINS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.heightMdpl} MDPL) — {m.province}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
          <div className="text-right hidden sm:block">
            <span className="text-[10px] text-summitDark/50 dark:text-cream/50 block font-mono">Kode Wilayah BMKG</span>
            <span className="font-mono text-xs font-bold text-forest dark:text-cream">{bmkgLocation.adm4}</span>
          </div>
          <button
            onClick={() => loadBMKGWeather(selectedMountainId)}
            disabled={loading}
            className="px-4 py-2.5 rounded-xl border border-sage-200 dark:border-summitDark-border bg-white dark:bg-summitDark-card hover:bg-forest/5 dark:hover:bg-summitDark-light text-forest dark:text-cream font-bold text-xs uppercase flex items-center gap-2 transition-all shadow-sm"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-sage ${loading ? 'animate-spin' : ''}`} />
            <span>{loading ? 'Menghubungkan...' : 'Sinkronkan BMKG'}</span>
          </button>
        </div>
      </div>

      {/* Main Weather Highlights: Hero Card & Summit Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Card (1 Col): Main BMKG Hero Card */}
        <div className="p-8 rounded-3xl bg-gradient-to-br from-forest-800 via-forest-900 to-forest-950 dark:from-summitDark-card dark:to-summitDark border border-forest-600 dark:border-summitDark-border text-cream space-y-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-sage/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />

          {/* Top Mountain & Location */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-sage-300 block">
                {selectedMountain.province}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
                {selectedMountain.name}
              </h2>
              <p className="text-xs text-cream/70 mt-0.5">
                Puncak: {selectedMountain.heightMdpl} MDPL • Basecamp: ~{bmkgLocation.basecampElevationMdpl} MDPL
              </p>
            </div>

            {/* Official BMKG Weather Icon */}
            <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center p-2 shrink-0 border border-white/10">
              {weatherData?.current.iconUrl ? (
                <img 
                  src={weatherData.current.iconUrl} 
                  alt={weatherData.current.weatherDesc}
                  className="w-12 h-12 object-contain"
                  onError={(e) => {
                    // Fallback if SVG fails to load
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              ) : (
                <CloudSun className="w-8 h-8 text-amber-300" />
              )}
            </div>
          </div>

          {/* Temperatures Display: Summit Attack vs Basecamp */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm space-y-3">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-sage-300 block">
                  Estimasi Suhu Puncak
                </span>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="font-display text-5xl font-black text-white">
                    {weatherData?.current.tempSummit ?? '--'}°
                  </span>
                  <span className="text-xl font-bold text-sage-300">C</span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-cream/50 block">
                  Suhu Basecamp
                </span>
                <div className="flex items-baseline gap-1 justify-end mt-0.5">
                  <span className="font-display text-2xl font-bold text-cream/90">
                    {weatherData?.current.tempBase ?? '--'}°
                  </span>
                  <span className="text-sm font-bold text-cream/60">C</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
              <span className="font-bold text-amber-300">
                {weatherData?.current.weatherDesc || 'Memuat BMKG...'}
              </span>
              <span className="text-[10px] text-cream/60">
                {weatherData?.current.updatedAt}
              </span>
            </div>
          </div>

          {/* Atmospheric Parameters Grid */}
          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="p-3 rounded-2xl bg-white/5 border border-white/5">
              <Wind className="w-4 h-4 text-sage mx-auto mb-1" />
              <span className="text-[9px] text-cream/60 uppercase block">Angin</span>
              <span className="font-mono text-xs font-bold text-white">
                {weatherData?.current.windSpeed ?? '--'} km/h
              </span>
              <span className="text-[8px] text-cream/40 block mt-0.5 truncate">
                {weatherData?.current.windDirection ?? 'Punggungan'}
              </span>
            </div>

            <div className="p-3 rounded-2xl bg-white/5 border border-white/5">
              <Droplets className="w-4 h-4 text-blue-400 mx-auto mb-1" />
              <span className="text-[9px] text-cream/60 uppercase block">Kelembaban</span>
              <span className="font-mono text-xs font-bold text-white">
                {weatherData?.current.humidity ?? '--'}%
              </span>
              <span className="text-[8px] text-cream/40 block mt-0.5">Lembab Tinggi</span>
            </div>

            <div className="p-3 rounded-2xl bg-white/5 border border-white/5">
              <Sun className="w-4 h-4 text-amber-400 mx-auto mb-1" />
              <span className="text-[9px] text-cream/60 uppercase block">Tutupan Awan</span>
              <span className="font-mono text-xs font-bold text-white">
                {weatherData?.current.cloudCover ?? 50}%
              </span>
              <span className="text-[8px] text-cream/40 block mt-0.5">Visibilitas Baik</span>
            </div>
          </div>

          {/* BMKG Station Geolocation Details */}
          <div className="p-3.5 rounded-2xl bg-black/20 border border-white/5 text-[11px] text-cream/70 space-y-1">
            <p className="font-semibold text-white flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-sage" />
              <span>Stasiun Pantau BMKG:</span>
            </p>
            <p className="pl-5 text-cream/60">
              Desa {weatherData?.locationInfo.desa}, Kec. {weatherData?.locationInfo.kecamatan}, {weatherData?.locationInfo.kotkab}, {weatherData?.locationInfo.provinsi}
            </p>
          </div>

        </div>

        {/* Right Card (2 Cols): Summit Attack Safety & Forecast by Day */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Safety Recommendation Banner */}
          <div className={`p-6 rounded-3xl border shadow-soft flex flex-col sm:flex-row items-start gap-4 ${
            weatherData?.current.safetyStatus === 'Bahaya Badai'
              ? 'bg-rose-500/10 border-rose-500/40 text-rose-900 dark:text-rose-200'
              : weatherData?.current.safetyStatus === 'Waspada Angin' || weatherData?.current.safetyStatus === 'Waspada Kabut'
              ? 'bg-amber-500/10 border-amber-500/40 text-amber-900 dark:text-amber-200'
              : 'bg-emerald-500/10 border-emerald-500/40 text-emerald-900 dark:text-emerald-200'
          }`}>
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
              weatherData?.current.safetyStatus === 'Bahaya Badai'
                ? 'bg-rose-500 text-white'
                : weatherData?.current.safetyStatus === 'Waspada Angin' || weatherData?.current.safetyStatus === 'Waspada Kabut'
                ? 'bg-amber-500 text-white'
                : 'bg-emerald-600 text-white'
            }`}>
              {weatherData?.current.safetyStatus === 'Bahaya Badai' ? (
                <CloudLightning className="w-6 h-6" />
              ) : weatherData?.current.safetyStatus === 'Waspada Angin' || weatherData?.current.safetyStatus === 'Waspada Kabut' ? (
                <ShieldAlert className="w-6 h-6" />
              ) : (
                <ShieldCheck className="w-6 h-6" />
              )}
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-display text-sm font-black uppercase tracking-wider">
                  Status Evaluasi Summit: {weatherData?.current.safetyStatus || 'Analisis BMKG...'}
                </span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed opacity-90">
                {weatherData?.current.safetyNote}
              </p>
            </div>
          </div>

          {/* 3-Day Forecast Day Selector */}
          <div className="p-6 rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-lg font-bold uppercase text-forest dark:text-cream">
                  Prakiraan Cuaca 3 Hari BMKG
                </h3>
                <p className="text-xs text-summitDark/50 dark:text-cream/50">
                  Pilih hari untuk melihat rincian jam-ke-jam summit attack
                </p>
              </div>
            </div>

            {/* Day Selector Buttons */}
            <div className="grid grid-cols-3 gap-3">
              {weatherData?.forecastDays.map((fDay, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedDayIndex(idx)}
                  className={`p-3.5 rounded-2xl border text-left transition-all ${
                    selectedDayIndex === idx
                      ? 'bg-forest text-cream border-forest shadow-md'
                      : 'bg-cream/40 dark:bg-summitDark-light border-sage-200/50 dark:border-summitDark-border text-forest dark:text-cream hover:bg-forest/5'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-xs uppercase block">
                      {fDay.dayName}
                    </span>
                    <span className="text-[10px] opacity-70 font-mono">
                      {fDay.date}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-1.5">
                      <img src={fDay.dominantIcon} alt={fDay.dominantWeather} className="w-5 h-5 object-contain" />
                      <span className="text-xs font-semibold truncate max-w-[80px]">
                        {fDay.dominantWeather}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-bold">
                      {fDay.tempSummitMax}° / {fDay.tempSummitMin}°C
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Hourly Timeline for the selected day */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-forest dark:text-cream uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-sage" />
                  <span>Jadwal Waktu & Jam Krusial Pendakian ({activeDayForecast?.dayName})</span>
                </span>
                <span className="text-[10px] text-amber-600 dark:text-amber-400 font-bold">
                  *Kuning: Waktu Emas Summit Attack (02:00 - 05:00)
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-1">
                {activeDayForecast?.hourlySlots.map((slot: BMKGWeatherSlot, sIdx: number) => (
                  <div
                    key={sIdx}
                    className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between ${
                      slot.isSummitWindow
                        ? 'bg-amber-500/10 border-amber-500/40 dark:bg-amber-500/5'
                        : 'bg-cream/30 dark:bg-summitDark-light border-sage-200/40 dark:border-summitDark-border'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white dark:bg-summitDark-card border border-sage-200/40 dark:border-summitDark-border flex items-center justify-center p-1.5 shrink-0">
                        <img src={slot.iconUrl} alt={slot.weather_desc} className="w-full h-full object-contain" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-display font-bold text-xs text-forest dark:text-cream">
                            {slot.timeLabel}
                          </span>
                          {slot.isSummitWindow && (
                            <span className="px-1.5 py-0.5 rounded text-[8px] font-black uppercase bg-amber-500 text-white">
                              Summit Window
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-sage font-medium">
                          {slot.weather_desc} • Angin {slot.windSpeed} km/h {slot.windDirection}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-display text-sm font-black text-forest dark:text-cream block">
                        {slot.tempSummit}°C
                      </span>
                      <span className="text-[9px] text-summitDark/50 dark:text-cream/50 block font-mono">
                        Base: {slot.tempBase}°C
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Hiking Weather Advisory Tips */}
      <div className="p-6 rounded-3xl bg-forest/5 dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-display font-bold text-xs uppercase text-forest dark:text-cream">
              Hipotermia & Wind Chill
            </h4>
            <p className="text-[11px] text-summitDark/70 dark:text-cream/70 leading-relaxed">
              Kecepatan angin 20 km/h di puncak dapat menurunkan suhu yang dirasakan tubuh (*wind chill*) hingga 4°C lebih dingin dari suhu termometer.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <CloudLightning className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-display font-bold text-xs uppercase text-forest dark:text-cream">
              Protokol Badai Petir Puncak
            </h4>
            <p className="text-[11px] text-summitDark/70 dark:text-cream/70 leading-relaxed">
              Jika BMKG mengeluarkan status Hujan Petir di kawasan gunung, segera turun dari punggungan terbuka, matikan alat pemancar logam, dan cari lembah berlindung.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Eye className="w-5 h-5 text-sage shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-display font-bold text-xs uppercase text-forest dark:text-cream">
              Kabut Tebal & Navigasi
            </h4>
            <p className="text-[11px] text-summitDark/70 dark:text-cream/70 leading-relaxed">
              Gunakan fitur Trail Navigator offline di SUMMITRA jika jarak pandang drop akibat kabut tebal agar tidak menyimpang dari jalur pos resmi.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
