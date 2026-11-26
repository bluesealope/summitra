import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Send, 
  Mountain, 
  Bot, 
  User, 
  Compass, 
  HelpCircle, 
  Flame, 
  ShieldCheck,
  RefreshCw
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { INDONESIA_MOUNTAINS } from '../../data/mountains';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export const AIAssistant: React.FC = () => {
  const { profile } = useAuth();
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm-1',
      sender: 'ai',
      text: `Halo ${profile?.fullName?.split(' ')[0] || 'Penjelajah'}! Saya **SUMMITRA AI Assistant**, asisten cerdas spesialis pendakian gunung dan alam bebas Indonesia. \n\nAda yang bisa saya bantu hari ini? Anda bisa menanyakan rekomendasi jalur, estimasi logistik, hitungan biaya Simaksi, tips pencegahan hipotermia, atau perlengkapan wajib untuk gunung tujuan Anda.`,
      timestamp: 'Baru saja'
    }
  ]);

  const quickPrompts = [
    'Rekomendasi gear penting untuk Gunung Rinjani 3H2M',
    'Berapa estimasi biaya Simaksi & logistik Gunung Kerinci?',
    'Gunung terbaik untuk pemula di Jawa Tengah dengan golden sunrise',
    'Protokol darurat jika rekan pendaki terkena hipotermia di tenda',
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const generateAIResponse = (userQuery: string): string => {
    const q = userQuery.toLowerCase();

    if (q.includes('rinjani')) {
      return `Untuk **Gunung Rinjani (3.726 MDPL)** di Pulau Lombok:\n
1. **Jalur Terbaik:** Rekomendasi naik via Sembalun (savana terbuka & landai di awal) dan turun via Senaru atau Torean (sumber air & pemandangan air terjun melimpah).\n
2. **Durasi Ideal:** 3 Hari 2 Malam (3D2N) atau 4 Hari 3 Malam.\n
3. **Logistik Air:** Tersedia melimpah di Danau Segara Anak dan Pos 2 Sembalun.\n
4. **Perlengkapan Wajib:** Jaket windproof tebal (suhu Plawangan mencapai 3°C - 7°C), gaiter pasir untuk summit attack, headlamp min. 300 lumens, dan trekking pole ganda.\n
5. **Tiket Simaksi:** Booking wajib online via aplikasi e-Rinjani resmi Balai TNGR (Rp 50.000/hari domestik).`;
    }

    if (q.includes('semeru') || q.includes('mahameru')) {
      return `Untuk ekspedisi **Gunung Semeru (3.676 MDPL)**:\n
- **Rute:** Ranupani -> Ranu Kumbolo -> Oro-oro Ombo -> Cemoro Kandang -> Jambangan -> Kalimati -> Arcopodo -> Puncak Mahameru.\n
- **Titik Air:** Ranu Kumbolo (air bersih) & Sumber Mani (dekat Kalimati, wajib saring).\n
- **Aturan Krusial:** Batas aman pendakian rekomendasi PVMBG adalah Kalimati saat status vulkanik waspada. Dilarang berenang di Ranu Kumbolo demi menjaga kesucian air.`;
    }

    if (q.includes('biaya') || q.includes('budget') || q.includes('ongkos')) {
      return `Berikut panduan **Estimasi Budget Pendakian Gunung di Indonesia**:\n
- **Backpacker / Mandiri:** Rp 250.000,00 - Rp 450.000,00 / orang (Transportasi lokal, Simaksi Rp 25.000,00 - Rp 50.000,00, logistik mandiri).\n
- **Standar Tim (3-4 orang):** Rp 600.000,00 - Rp 950.000,00 / orang (Sewa mobil/carter, homestay basecamp, makanan bergizi, gas kompor).\n
- **Luar Pulau (Kerinci / Rinjani / Binaiya):** Rp 2.500.000,00 - Rp 6.000.000,00 / orang (Termasuk tiket pesawat, charter kendaraan, dan jasa porter).\n\nAnda juga bisa menggunakan fitur **Hiking Budget Calculator** di menu Planner untuk rincian otomatis dengan format standar perbankan Indonesia!`;
    }

    if (q.includes('pemula') || q.includes('beginner')) {
      return `Rekomendasi gunung terbaik dan ramah pemula di Indonesia:\n
1. **Gunung Prau (2.590 MDPL - Dieng, Jateng):** Trek 3-4 jam via Patakbanteng, pemandangan Golden Sunrise terindah se-Asia.\n
2. **Gunung Papandayan (2.665 MDPL - Garut, Jabar):** Jalur landai, kawah belerang eksotis, dan camping ground Pondok Saladah yang nyaman.\n
3. **Gunung Andong (1.726 MDPL - Magelang, Jateng):** Waktu tempuh hanya 1,5 - 2 jam, trek bertangga rapi.\n
4. **Gunung Batur (1.717 MDPL - Kintamani, Bali):** Trek santai 2 jam untuk melihat sunrise di atas danau Batur.`;
    }

    if (q.includes('hipo') || q.includes('hipotermia') || q.includes('darurat') || q.includes('kram')) {
      return `**PROTOKOL MEDIS DARURAT HIPOTERMIA:**\n
1. Segera masukkan korban ke dalam tenda tertutup dari angin & hujan.\n
2. Lepaskan pakaian yang basah, ganti dengan pakaian kering tebal & jaket thermal.\n
3. Bungkus dengan **Emergency Thermal Blanket** (foil menghadap ke dalam tubuh).\n
4. Berikan minuman teh manis hangat HANYA jika korban sadar penuh. **JANGAN berikan alkohol.**\n
5. Lakukan skin-to-skin di dalam sleeping bag jika korban dalam kondisi delirium / menggigil parah.\n
6. Hubungi tim SAR Basecamp terdekat atau nomor darurat 115 jika korban kehilangan kesadaran.`;
    }

    return `Pertanyaan yang sangat bagus seputar pendakian! Berdasarkan standar mountaineering SUMMITRA:\n
- Selalu patuhi prinsip **Leave No Trace (Zero Waste)** dengan membawa turun seluruh sampah kemasan plastik.\n
- Cek prakiraan cuaca di menu **Weather Information** sebelum summit attack dini hari.\n
- Pastikan checklist di menu **Smart Gear Checklist** sudah terisi minimal 90% sebelum memulai perjalanan.\n
- Jika Anda memiliki pertanyaan tentang gunung tertentu se-Indonesia (seperti Slamet, Kerinci, Ciremai, Arjuno, atau Carstensz), sebutkan nama gunungnya untuk panduan mendalam!`;
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: 'msg-' + Date.now(),
      sender: 'user',
      text: text.trim(),
      timestamp: 'Baru saja'
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsTyping(true);

    setTimeout(() => {
      const responseText = generateAIResponse(text);
      const aiMsg: ChatMessage = {
        id: 'msg-' + (Date.now() + 1),
        sender: 'ai',
        text: responseText,
        timestamp: 'Baru saja'
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-black tracking-widest text-sage uppercase flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-400" />
            AI Outdoor Intelligence
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-black text-forest dark:text-cream uppercase mt-1">
            SUMMITRA AI Assistant
          </h1>
          <p className="text-xs text-summitDark/70 dark:text-cream/70">
            Konsultan cerdas perencanaan pendakian, kalkulasi logistik, dan SOP darurat.
          </p>
        </div>

        <button
          onClick={() => setMessages([messages[0]])}
          className="text-xs font-bold text-summitDark/60 dark:text-cream/60 hover:text-forest dark:hover:text-cream flex items-center gap-1 self-start sm:self-auto"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Percakapan</span>
        </button>
      </div>

      {/* Chat Container */}
      <div className="rounded-3xl bg-white dark:bg-summitDark-card border border-sage-200/60 dark:border-summitDark-border shadow-soft flex flex-col h-[600px] overflow-hidden">
        
        {/* Messages Stream */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3.5 max-w-3xl ${
                msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
              }`}
            >
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                msg.sender === 'user'
                  ? 'bg-sage-600 text-white'
                  : 'bg-forest dark:bg-forest-700 text-cream'
              }`}>
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-sage-300" />}
              </div>

              <div className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-line shadow-sm ${
                msg.sender === 'user'
                  ? 'bg-forest text-cream dark:bg-sage-600 dark:text-white rounded-tr-none'
                  : 'bg-cream/50 dark:bg-summitDark-light text-forest dark:text-cream rounded-tl-none border border-sage-200/50 dark:border-summitDark-border'
              }`}>
                {msg.text}
                <span className="block text-[9px] mt-2 opacity-60 font-mono">
                  {msg.timestamp}
                </span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-sage font-medium animate-pulse">
              <Bot className="w-4 h-4" />
              <span>SUMMITRA AI sedang menyusun analisis rute...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Pills */}
        <div className="p-3 bg-cream/30 dark:bg-summitDark-light/40 border-t border-sage-100 dark:border-summitDark-border flex items-center gap-2 overflow-x-auto scrollbar-none text-xs">
          {quickPrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(prompt)}
              className="px-3 py-1.5 rounded-xl bg-white dark:bg-summitDark-card border border-sage-200 dark:border-summitDark-border text-summitDark/80 dark:text-cream/80 hover:border-forest whitespace-nowrap text-[11px] font-medium transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Message Input Box */}
        <div className="p-4 bg-white dark:bg-summitDark-card border-t border-sage-200/50 dark:border-summitDark-border">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-3"
          >
            <input
              type="text"
              placeholder="Tanyakan apapun tentang pendakian gunung di Indonesia..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              className="flex-1 px-4 py-3 rounded-2xl bg-cream/40 dark:bg-summitDark-light border border-sage-200 dark:border-summitDark-border text-xs sm:text-sm text-forest dark:text-cream placeholder-summitDark/40 dark:placeholder-cream/40 focus:outline-none focus:ring-2 focus:ring-sage"
            />
            <button
              type="submit"
              disabled={!inputMessage.trim() || isTyping}
              className="p-3 rounded-2xl bg-forest dark:bg-sage text-cream dark:text-summitDark hover:bg-forest-600 disabled:opacity-40 transition-colors shadow-md"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};
