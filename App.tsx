
import React, { useState, useEffect, useMemo, useCallback } from 'react';

// --- DATA ---
const scheduleData = [
  { date: "RABU, 18 Februari 2026", takjil: "Panitia", tadarus: "Panitia" },
  { date: "KAMIS, 19 Februari 2026", takjil: "Bp. Setyoko, Bp. Enggar", tadarus: "Ibu Yayuk Ruswadi" },
  { date: "JUMAT, 20 Februari 2026", takjil: "Bp. Sarwani, Bp. Roby", tadarus: "Bp. Sugito" },
  { date: "SABTU, 21 Februari 2026", takjil: "Ibu Heri Janarko, Bp. Ikhwan Indra Susilo, Bp. Erwin", tadarus: "Bp. Dwi Saputro" },
  { date: "AHAD, 22 Februari 2026", takjil: "Ibu Fetty Erma Susanto, Bp. Aditya Fernando, Ibu Hj. Nur Chasanah, Bp. Endar, Ibu Rika", tadarus: "Bp. Zainal" },
  { date: "SENIN, 23 Februari 2026", takjil: "Bp. Jumari, Bp. Agung Riyadi, Bp. Sukoco", tadarus: "Bp. Wasis Budi" },
  { date: "SELASA, 24 Februari 2026", takjil: "Ibu Tantin Haryono, Bp. Lilik Guntoro", tadarus: "Bp. Shidiq" },
  { date: "RABU, 25 Februari 2026", takjil: "Bp. Rendra Aji K, Bp. Darohman, Bp. Yulianto", tadarus: "Bp. Hardiyanto" },
  { date: "KAMIS, 26 Februari 2026", takjil: "Bp. Hendri Murti, Ibu Hj. Artiyem", tadarus: "Bp. Sugianto / Nur Janah" },
  { date: "JUMAT, 27 Februari 2026", takjil: "Bp. Sugiyono, Bp. Badiyo, Bp. Subroto", tadarus: "Bp. Anang Harjuno" },
  { date: "SABTU, 28 Februari 2026", takjil: "Bp. Muhjadi, Bp. Mahmud Rt 11, Bp. Hermawan Budianto", tadarus: "Bp. Sunu Sugiri" },
  { date: "AHAD, 01 Maret 2026", takjil: "Bp. Sigit Nuryanto, Bp. Yuni Triyanto, Bp. Agus Nur Winarso, Bp. Widodo, Ibu Siti Rochiatun", tadarus: "Bp. Heri / Ibu Intan" },
  { date: "SENIN, 02 Maret 2026", takjil: "Ibu Wasiah, Bp. Muh Masduki, Bp. Sigit Nur Rahmat", tadarus: "Bp. Muh Hisraw" },
  { date: "SELASA, 03 Maret 2026", takjil: "Ibu Sarinten, Bp. Andi Yulian, Bp. Yatin Supriyadi", tadarus: "Bp. Tasdik" },
  { date: "RABU, 04 Maret 2026", takjil: "Ibu Hj. Munarsih, Ibu Hj. Masriyah", tadarus: "Bp. Akhiriyanto" },
  { date: "KAMIS, 05 Maret 2026", takjil: "Bp. Sunaryo, Ibu Purwanto", tadarus: "Bp. Fatqul Huda" },
  { date: "JUMAT, 06 Maret 2026", takjil: "Bp. Akhyar, Bp. Parjito, Bp. Purno Bahari", tadarus: "Bp. Heri Suryanto" },
  { date: "SABTU, 07 Maret 2026", takjil: "Ibu Sri Dayati, Bp. Paridi, Bp. Rinto", tadarus: "Panitia" },
  { date: "AHAD, 08 Maret 2026", takjil: "Bp. Yuli Romdhoni, Bp. Klara Deki, Bp. Rasdi Wiyanto, Bp. Suparji, Bp. Bambang Sutoto", tadarus: "Bp. Suparjo" },
  { date: "SENIN, 09 Maret 2026", takjil: "Bp. H. Edi Nur Cahyo, Ibu Purwiyati", tadarus: "Bp. Joko Mulyono" },
  { date: "SELASA, 10 Maret 2026", takjil: "Bp. Tris Mulyono, Bp. Mulyadi, Bp. Maryono", tadarus: "Bp. Giyatno" },
  { date: "RABU, 11 Maret 2026", takjil: "Bp. Sugito Kios, Bp. Afandiansyah", tadarus: "Bp. Dullah Hadi" },
  { date: "KAMIS, 12 Maret 2026", takjil: "Bp. Minggir Rahmanto, Bp. Ringga, Bp. Rosian Yuli Setiawan", tadarus: "Bp. Murjito" },
  { date: "JUMAT, 13 Maret 2026", takjil: "Bp. Sudarmin, Bp. Mufid Amrullah, Bp. Dwi Kiswara", tadarus: "Bp. Ekom Daskam" },
  { date: "SABTU, 14 Maret 2026", takjil: "Bp. H. Muh Hasim, Bp. Muhammad Hasnan", tadarus: "Bp. Rezal / Anik" },
  { date: "AHAD, 15 Maret 2026", takjil: "Bp. H. Ardani, Bp. Kusanto, Bp. Arif Fachrudin, Bp. Asep Nur Yamin, Bp. Joni Setiawan", tadarus: "Bp. Basuni" },
  { date: "SENIN, 16 Maret 2026", takjil: "Bp. Eksanudin, Bp. Sugiyanto, Bp. Arif Kurniawan", tadarus: "Ibu Sarah Lutfi" },
  { date: "SELASA, 17 Maret 2026", takjil: "Bp. Dimas, Ibu Sri Rahayu", tadarus: "Bp. Musthofa / Mbak Lis" },
  { date: "RABU, 18 Maret 2026", takjil: "Bp. Tamzis, Bp. Sakim, Bp. Solehul Hadi", tadarus: "Bp. Aris Nugroho" },
  { date: "KAMIS, 19 Maret 2026", takjil: "–", tadarus: "Bp. Edy Syafrudin" }
];

const agendaData = [
  { kegiatan: "TPA / TPQ Anak-Anak", waktu: "Setiap hari, 16.00 WIB – selesai" },
  { kegiatan: "Sholat Tarawih Berjamaah", waktu: "Dilanjutkan tasbih pada malam ganjil 10 hari terakhir" },
  { kegiatan: "Tadarus Al-Qur'an", waktu: "Setelah sholat tarawih" },
  { kegiatan: "Kajian Fiqih", waktu: "Setiap hari, 21.00 WIB – selesai" },
  { kegiatan: "Kultum Subuh", waktu: "Setiap hari" },
  { kegiatan: "Pasar Sore Ramadhan", waktu: "Jumat–Sabtu, 16.30 WIB – selesai" },
  { kegiatan: "Pengajian Menjelang Buka Bersama", waktu: "Setiap Ahad, 16.30 WIB – selesai" },
  { kegiatan: "Peringatan Nuzulul Qur'an", waktu: "7 Maret 2026, setelah sholat tarawih" },
  { kegiatan: "Iktikaf", waktu: "Sepertiga malam terakhir" },
  { kegiatan: "Lomba Anak-Anak & Rihlah", waktu: "11–17 Maret 2026" },
  { kegiatan: "Pengelolaan Zakat Fitrah", waktu: "18–19 Maret 2026" },
  { kegiatan: "Malam Takbiran", waktu: "1 Syawal 1447 H" },
  { kegiatan: "Sholat Idul Fitri", waktu: "1 Syawal 1447 H" }
];

type PageType = 'panitia' | 'agenda' | 'jadwal' | 'saldo';
const PAGES: PageType[] = ['panitia', 'agenda', 'jadwal', 'saldo'];

// --- APP COMPONENT ---
const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageType>('panitia');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [infaqData, setInfaqData] = useState({ today: 500000, total: 1000000 });
  const [scheduleWeekIndex, setScheduleWeekIndex] = useState(0);
  const [weekTimer, setWeekTimer] = useState(15);

  // Grouping schedules by week
  const scheduleWeeks = useMemo(() => {
    let weeks: any[][] = [];
    let currentWeek: any[] = [];
    scheduleData.forEach((day, index) => {
      const dayName = day.date.split(',')[0].trim();
      if (dayName === 'SENIN' || index === 0) {
        if (currentWeek.length > 0) weeks.push(currentWeek);
        currentWeek = [day];
      } else {
        currentWeek.push(day);
      }
    });
    if (currentWeek.length > 0) weeks.push(currentWeek);
    return weeks;
  }, []);

  // Remote Control Navigation
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    const currentIndex = PAGES.indexOf(currentPage);
    if (e.key === 'ArrowRight') {
      const nextIndex = (currentIndex + 1) % PAGES.length;
      setCurrentPage(PAGES[nextIndex]);
    } else if (e.key === 'ArrowLeft') {
      const prevIndex = (currentIndex - 1 + PAGES.length) % PAGES.length;
      setCurrentPage(PAGES[prevIndex]);
    }
  }, [currentPage]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Timers: Clock & Infaq Data Fetching
  useEffect(() => {
    const clockInterval = setInterval(() => setCurrentTime(new Date()), 1000);
    
    const fetchInfaq = async () => {
      try {
        const response = await fetch('https://docs.google.com/spreadsheets/d/e/2PACX-1vTXV1359V0DlxuWPydf02gBNqjSPt0llAM7aZl84MDSx-2IqbwNkTZLhdOSukEQ7ET2dFNFYg7o5RsD/pub?gid=0&single=true&output=csv');
        const csvText = await response.text();
        const lines = csvText.trim().split('\n');
        if (lines.length > 1) {
          const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
          const values = lines[1].split(',').map(v => v.trim());
          const todayIdx = headers.indexOf('infaq hari ini');
          const totalIdx = headers.indexOf('total saldo');
          if (todayIdx !== -1 && totalIdx !== -1) {
            setInfaqData({
              today: parseInt(values[todayIdx].replace(/\D/g, '')) || 0,
              total: parseInt(values[totalIdx].replace(/\D/g, '')) || 0
            });
          }
        }
      } catch (err) {
        console.error("Failed to fetch infaq", err);
      }
    };

    fetchInfaq();
    const infaqInterval = setInterval(fetchInfaq, 10000);

    return () => {
      clearInterval(clockInterval);
      clearInterval(infaqInterval);
    };
  }, []);

  // Slideshow Logic
  useEffect(() => {
    let slideshowTimer: ReturnType<typeof setTimeout>;

    if (currentPage === 'panitia') {
      slideshowTimer = setTimeout(() => setCurrentPage('agenda'), 10000);
    } else if (currentPage === 'agenda') {
      slideshowTimer = setTimeout(() => setCurrentPage('jadwal'), 10000);
    } else if (currentPage === 'jadwal') {
      // Managed by week cycling effect
    } else if (currentPage === 'saldo') {
      slideshowTimer = setTimeout(() => setCurrentPage('panitia'), 10000);
    }

    return () => clearTimeout(slideshowTimer);
  }, [currentPage]);

  // Week Cycling Logic for Jadwal Page
  useEffect(() => {
    if (currentPage !== 'jadwal') {
      setScheduleWeekIndex(0);
      setWeekTimer(15);
      return;
    }

    const interval = setInterval(() => {
      setWeekTimer(prev => {
        if (prev <= 1) {
          if (scheduleWeekIndex >= scheduleWeeks.length - 1) {
            setCurrentPage('saldo');
            return 15;
          } else {
            setScheduleWeekIndex(idx => idx + 1);
            return 15;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentPage, scheduleWeekIndex, scheduleWeeks.length]);

  const dateStr = currentTime.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const timeStr = currentTime.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  const formatIDR = (val: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val);

  return (
    <div className="h-screen w-screen overflow-hidden relative bg-white font-jakarta">
      <div className="islamic-pattern absolute inset-0 pointer-events-none opacity-20"></div>
      
      {/* Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 rounded-full opacity-10 blur-3xl bg-blue-500 -top-20 -right-20 animate-[float_6s_ease-in-out_infinite]"></div>
        <div className="absolute w-96 h-96 rounded-full opacity-10 blur-3xl bg-purple-500 -bottom-20 -left-20 animate-[float_8s_ease-in-out_infinite]"></div>
      </div>

      <div className="relative z-10 h-full w-full flex flex-col">
        {/* --- PANITIA PAGE --- */}
        {currentPage === 'panitia' && (
          <div className="h-full flex flex-col fade-in">
             <header className="flex items-center gap-4 p-8 flex-shrink-0">
               <div className="w-12 h-12 rounded-2xl flex items-center justify-center glow-effect bg-gradient-to-br from-indigo-500 to-purple-600">
                 <img src="https://i.ibb.co.com/RTBfSHMC/al-iman-white.png" className="w-10 h-10 object-contain" alt="logo" />
               </div>
               <h1 className="font-playfair text-3xl font-bold text-slate-800">Panitia Aktivitas Bulan Ramadhan 1447 H</h1>
             </header>
             <div className="flex-1 p-8 grid grid-cols-3 gap-4">
                {[
                  {h: "Ketua", p: "Mufid Amrullah"},
                  {h: "Wakil", p: "Syafei"},
                  {h: "Sekretaris", p: "Kinan, Alfi"},
                  {h: "Bendahara", p: "Dilaa, Nolan"},
                  {h: "Sie Dakwah", p: "Rifqi, Abdad Yaskur"},
                  {h: "Perkap", p: "Hendrawan, Toriq, Bima"},
                  {h: "Sie Lomba", p: "Shesya, Hani, Sintia, Alya"},
                  {h: "Pembantu Umum", p: "Pak Deki, Pak Arif, Pak Sakim"},
                  {h: "Dokumentasi", p: "Shidiq, Abdad Yaskur"},
                ].map((item, i) => (
                  <div key={i} className="bg-white/70 backdrop-blur-md p-6 rounded-2xl border border-indigo-100 shadow-sm">
                    <h3 className="text-indigo-600 font-bold text-xs uppercase tracking-widest mb-2">{item.h}</h3>
                    <p className="text-slate-700 font-semibold text-lg">{item.p}</p>
                  </div>
                ))}
                <div className="bg-white/70 backdrop-blur-md p-6 rounded-2xl border border-indigo-100 shadow-sm">
                    <h3 className="text-indigo-600 font-bold text-xs uppercase tracking-widest mb-2">Humas</h3>
                    <div className="text-slate-700 font-semibold text-sm grid grid-cols-2 gap-2">
                       <div><strong className="text-indigo-400">RT 7:</strong> Dika, Ardian</div>
                       <div><strong className="text-indigo-400">RT 8:</strong> Dirga, Khanza</div>
                       <div><strong className="text-indigo-400">RT 9:</strong> Razan, Febi</div>
                       <div><strong className="text-indigo-400">RT 11:</strong> Aziz, Fahri</div>
                    </div>
                </div>
             </div>
          </div>
        )}

        {/* --- AGENDA PAGE --- */}
        {currentPage === 'agenda' && (
          <div className="h-full flex flex-col fade-in p-8">
            <header className="flex items-center gap-4 mb-6">
               <div className="w-12 h-12 rounded-2xl flex items-center justify-center glow-effect bg-gradient-to-br from-indigo-500 to-purple-600">
                 <img src="https://i.ibb.co.com/RTBfSHMC/al-iman-white.png" className="w-10 h-10 object-contain" />
               </div>
               <h1 className="font-playfair text-3xl font-bold text-slate-800">Agenda Kegiatan Ramadan 1447 H</h1>
            </header>
            <div className="flex-1 grid grid-cols-2 gap-6 bg-white/40 rounded-3xl p-6 border border-white/50 backdrop-blur-sm">
               <div className="space-y-3">
                  {agendaData.slice(0, 7).map((item, i) => (
                    <div key={i} className="p-4 rounded-xl bg-indigo-50/50 border border-indigo-100/50">
                      <h4 className="font-bold text-slate-800"><span className="text-indigo-500 mr-2">{i+1}.</span>{item.kegiatan}</h4>
                      <p className="text-sm text-slate-500 font-medium">{item.waktu}</p>
                    </div>
                  ))}
               </div>
               <div className="space-y-3">
                  {agendaData.slice(7).map((item, i) => (
                    <div key={i} className="p-4 rounded-xl bg-purple-50/50 border border-purple-100/50">
                      <h4 className="font-bold text-slate-800"><span className="text-purple-500 mr-2">{i+8}.</span>{item.kegiatan}</h4>
                      <p className="text-sm text-slate-500 font-medium">{item.waktu}</p>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        )}

        {/* --- JADWAL PAGE --- */}
        {currentPage === 'jadwal' && (
          <div className="h-full flex flex-col fade-in p-8">
            <header className="flex items-center justify-between gap-4 mb-4">
               <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center glow-effect">
                 <img src="https://i.ibb.co.com/RTBfSHMC/al-iman-white.png" className="w-10 h-10 object-contain" />
               </div>
               <h2 className="font-playfair text-2xl font-bold text-slate-800 text-center flex-1 italic">Jadwal Pemberi Snack Takjilan dan Tadarus</h2>
               <div className="flex items-center gap-4 px-4 py-2 rounded-xl bg-white/80 border border-indigo-100 shadow-sm">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">{dateStr}</span>
                  <div className="h-4 w-px bg-slate-200"></div>
                  <span className="text-lg font-black text-indigo-600">{timeStr}</span>
               </div>
            </header>

            <div className="flex items-center gap-4 px-6 py-2 bg-white/60 rounded-xl mb-4 border border-indigo-50">
               <span className="text-xs font-bold text-indigo-500">MINGGU: {scheduleWeekIndex + 1} / {scheduleWeeks.length}</span>
               <div className="flex-1 h-2 bg-indigo-100 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 transition-all duration-300" style={{width: `${((scheduleWeekIndex + 1) / scheduleWeeks.length) * 100}%`}}></div>
               </div>
               <span className="text-xs font-mono font-bold text-slate-400">{weekTimer}s</span>
            </div>

            <div className="flex-1 flex flex-col gap-4 overflow-hidden">
                <div className="grid grid-cols-4 gap-4">
                  {scheduleWeeks[scheduleWeekIndex]?.slice(0, 4).map((day, i) => (
                    <DayCard key={i} day={day} index={i} />
                  ))}
                </div>
                <div className="grid grid-cols-4 gap-4">
                  {scheduleWeeks[scheduleWeekIndex]?.slice(4).map((day, i) => (
                    <DayCard key={i} day={day} index={i+4} isSpan={day.date.includes('AHAD')} />
                  ))}
                </div>
            </div>
          </div>
        )}

        {/* --- SALDO PAGE --- */}
        {currentPage === 'saldo' && (
          <div className="h-full flex flex-col fade-in items-center justify-center p-8 text-center">
             <header className="flex items-center gap-6 mb-16">
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center glow-effect shadow-2xl">
                  <img src="https://i.ibb.co.com/RTBfSHMC/al-iman-white.png" className="w-16 h-16 object-contain" />
                </div>
                <h1 className="font-playfair text-6xl font-bold text-slate-800">Saldo Infaq Ramadhan</h1>
             </header>

             <p className="text-indigo-500 font-bold text-xl mb-12 uppercase tracking-[0.3em]">{dateStr}</p>
             
             <div className="flex flex-col gap-16 w-full max-w-4xl">
                <div className="space-y-4">
                   <div className="text-slate-400 font-bold tracking-widest uppercase text-lg">Perolehan Infaq Hari Ini</div>
                   <div className="text-7xl font-black text-slate-800 tracking-tighter">{formatIDR(infaqData.today)}</div>
                </div>
                <div className="h-px w-full bg-gradient-to-r from-transparent via-indigo-100 to-transparent"></div>
                <div className="space-y-4">
                   <div className="text-indigo-400 font-bold tracking-widest uppercase text-xl">Total Saldo Saat Ini</div>
                   <div className="text-9xl font-black text-indigo-600 tracking-tighter drop-shadow-sm">{formatIDR(infaqData.total)}</div>
                </div>
             </div>
          </div>
        )}
      </div>
      
      {/* Visual Navigation Hint for Remote */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 flex gap-2 opacity-30 hover:opacity-100 transition-opacity">
        {PAGES.map((p, i) => (
           <div key={p} className={`w-2 h-2 rounded-full ${p === currentPage ? 'bg-indigo-600 w-4' : 'bg-slate-300'} transition-all`}></div>
        ))}
      </div>
    </div>
  );
};

interface DayCardProps {
  day: any;
  index: number;
  isSpan?: boolean;
}

const DayCard: React.FC<DayCardProps> = ({ day, index, isSpan = false }) => {
  const [dayName, datePart] = day.date.split(',');
  const takjilList = day.takjil ? day.takjil.split(',').map((n: string) => n.trim()) : [];
  
  return (
    <div className={`slide-in-right bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 flex flex-col ${isSpan ? 'col-span-2' : ''}`} style={{animationDelay: `${index * 0.1}s`}}>
      <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 p-3 text-white">
        <h3 className="text-lg font-black uppercase tracking-tight">{dayName}</h3>
        <p className="text-[10px] opacity-80 font-bold uppercase">{datePart}</p>
      </div>
      
      <div className="flex-1 p-4 bg-white">
        <div className="text-[10px] font-black text-indigo-400 mb-2 uppercase tracking-widest">Takjilan</div>
        <div className={`grid ${isSpan ? 'grid-cols-2' : 'grid-cols-1'} gap-x-4 gap-y-1`}>
          {takjilList.map((name: string, i: number) => (
            <div key={i} className="flex gap-2 items-start">
               <span className="text-xs font-black text-indigo-500 leading-none">{i+1}.</span>
               <span className="text-xs font-semibold text-slate-700 leading-tight">{name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-3 text-white">
         <div className="text-[9px] font-black opacity-70 uppercase tracking-widest mb-1">Tadarus</div>
         <p className="text-xs font-bold truncate">{day.tadarus}</p>
      </div>
    </div>
  );
};

export default App;
