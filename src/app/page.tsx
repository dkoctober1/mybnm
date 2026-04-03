'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play, Pause, Heart, Mail, X } from 'lucide-react';

const TARGET_DATE = new Date('2026-04-04T23:00:00').getTime();

export default function Home() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const { scrollYProgress } = useScroll();
  const opacityHero = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const yHero = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = TARGET_DATE - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const memories = [
    { id: 1, caption: "Where it all started", img: "/WhatsApp Unknown 2026-04-03 at 23.11.24/WhatsApp Image 2026-04-03 at 23.10.59.jpeg", rotation: -4 },
    { id: 2, caption: "Lost in the moment", img: "/WhatsApp Unknown 2026-04-03 at 23.11.24/WhatsApp Image 2026-04-03 at 23.10.59 (1).jpeg", rotation: 3 },
    { id: 3, caption: "Just you & me", img: "/WhatsApp Unknown 2026-04-03 at 23.11.24/WhatsApp Image 2026-04-03 at 23.10.59 (2).jpeg", rotation: -2 },
    { id: 4, caption: "Endless smiles", img: "/WhatsApp Unknown 2026-04-03 at 23.11.24/WhatsApp Image 2026-04-03 at 23.11.00.jpeg", rotation: 5 },
  ];

  return (
    <main className="min-h-screen pb-32">
      {/* Audio Player */}
      <audio ref={audioRef} loop preload="auto">
        <source src="/se_orita_instrumental.mp3" type="audio/mpeg" />
      </audio>

      {/* Hero Section */}
      <motion.section
        style={{ opacity: opacityHero, y: yHero }}
        className="h-[100svh] flex flex-col items-center justify-center p-6 text-center relative max-h-screen"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <p className="text-rose-400 font-[family-name:var(--font-caveat)] text-5xl mb-4 tracking-wider">For my love</p>
          <h1 className="text-5xl md:text-[5.5rem] font-serif text-neutral-900 mb-12 font-medium tracking-tight">Bhavana Naineesha</h1>

          <div className="flex gap-6 md:gap-10 justify-center text-neutral-800 backdrop-blur-sm bg-white/40 px-10 py-6 rounded-3xl border border-white/50">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <div key={unit} className="flex flex-col items-center w-16 md:w-20">
                <span className="text-4xl md:text-5xl font-light font-serif">{value.toString().padStart(2, '0')}</span>
                <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] mt-3 text-neutral-500 font-medium">{unit}</span>
              </div>
            ))}
          </div>

          <p className="mt-12 font-[family-name:var(--font-caveat)] tracking-wide text-3xl text-neutral-500">counting the moments...</p>
        </motion.div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-neutral-400 flex flex-col items-center"
        >
          <span className="block text-[10px] tracking-[0.3em] uppercase mb-4">Our Memories</span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-neutral-300 to-transparent mx-auto"></div>
        </motion.div>
      </motion.section>

      {/* Memory Gallery */}
      <section className="max-w-5xl mx-auto px-6 py-32 relative">
        <div className="text-center mb-24">
          <h2 className="font-serif text-5xl text-neutral-800">Memory Lane</h2>
          <p className="font-[family-name:var(--font-caveat)] text-3xl mt-6 text-neutral-400">Every single moment with you.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 relative px-4">
          {memories.map((mem, i) => (
            <motion.div
              key={mem.id}
              initial={{ opacity: 0, y: 30, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: mem.rotation }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              whileHover={{ scale: 1.05, rotate: 0, zIndex: 30, transition: { duration: 0.3 } }}
              className="bg-white p-5 pb-16 polaroid-shadow relative overflow-hidden flex flex-col justify-between cursor-pointer mx-auto w-full max-w-[380px] border border-neutral-100/50"
            >
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-[#f5f0e1] opacity-10 pointer-events-none"></div>

              <div className="w-full aspect-[4/5] bg-neutral-100 overflow-hidden relative">
                <img
                  src={mem.img}
                  alt="Memory"
                  className="w-full h-full object-cover saturate-[0.8] hover:saturate-[1.1] hover:scale-105 transition-all duration-1000 ease-out filter contrast-[0.95]"
                  loading="lazy"
                />
              </div>
              <p className="font-[family-name:var(--font-caveat)] text-4xl text-center text-neutral-700 mt-8 opacity-80">{mem.caption}</p>

              {/* Tape realistic element */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-10 bg-[#e8e4d3] opacity-80 rotate-1 backdrop-blur-sm shadow-sm mix-blend-multiply"></div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Digital Letter Trigger */}
      <section className="flex justify-center mt-32 mb-20">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setIsLetterOpen(true)}
          className="flex items-center gap-4 px-10 py-5 bg-white border border-rose-100 rounded-full shadow-[0_10px_40px_-10px_rgba(225,29,72,0.1)] text-rose-900 group"
        >
          <Mail className="w-5 h-5 text-rose-400 group-hover:-rotate-12 transition-transform duration-300" />
          <span className="font-serif text-xl tracking-wide uppercase">Open Secret Message</span>
        </motion.button>
      </section>

      {/* Bottom Floating Player */}
      <div className="fixed bottom-8 right-8 z-50">
        <button
          onClick={toggleAudio}
          className="w-16 h-16 bg-white/90 backdrop-blur-xl border border-neutral-100 rounded-full shadow-2xl flex items-center justify-center text-neutral-800 hover:scale-105 active:scale-95 transition-all group"
        >
          {isPlaying ? (
            <Pause className="w-6 h-6 text-rose-500" />
          ) : (
            <Play className="w-6 h-6 ml-1 text-rose-400 group-hover:text-rose-500 transition-colors" />
          )}

          <div className="absolute -top-12 opacity-0 group-hover:opacity-100 transition-opacity bg-neutral-900 text-white text-xs px-3 py-1.5 rounded-full pointer-events-none whitespace-nowrap tracking-widest font-mono font-medium shadow-xl">
            OUR SONG
          </div>
        </button>
      </div>

      {/* Floating Hearts Environment */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: ['100vh', '-10vh'],
              x: [Math.sin(i * 123) * 80, Math.cos(i * 321) * -80]
            }}
            transition={{
              duration: 20 + Math.random() * 15,
              repeat: Infinity,
              delay: Math.random() * 20,
              ease: "linear"
            }}
            className="absolute"
            style={{
              left: `${(i / 12) * 100}%`,
              opacity: 0.15 + (Math.random() * 0.15)
            }}
          >
            <Heart className="w-5 h-5 text-rose-300/40" fill="currentColor" />
          </motion.div>
        ))}
      </div>

      {/* Love Letter Modal */}
      {isLetterOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-neutral-900/60 backdrop-blur-md"
            onClick={() => setIsLetterOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10, rotateX: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="w-full max-w-2xl bg-white p-8 md:p-16 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] relative overflow-hidden"
            style={{
              backgroundImage: 'repeating-linear-gradient(transparent, transparent 39px, #e5e5f7 39px, #e5e5f7 40px)',
              backgroundSize: '100% 40px',
              paddingTop: '4rem'
            }}
          >
            {/* Postal stamps decoration */}
            <div className="absolute top-8 right-8 w-16 h-20 border border-[#e2d5c8] bg-[#f9f6f0] flex flex-col justify-between p-1 opacity-50 rotate-3">
              <div className="w-full h-8 border-b border-[#e2d5c8] border-dashed"></div>
              <div className="w-4 h-4 rounded-full border border-rose-300 m-auto"></div>
            </div>

            <button
              onClick={() => setIsLetterOpen(false)}
              className="absolute top-6 left-6 text-neutral-400 hover:text-neutral-800 transition-colors bg-white/50 w-10 h-10 flex items-center justify-center rounded-full hover:bg-white"
            >
              <X className="w-6 h-6" />
            </button>
            <h3 className="font-[family-name:var(--font-caveat)] text-5xl mb-8 text-neutral-800">My Dearest Naineesha,</h3>
            <div className="font-[family-name:var(--font-caveat)] text-3xl text-neutral-600 space-y-4 leading-[40px] tracking-wide relative z-10">
              <p>I built this little place just for you, so we can always look back at these beautiful memories.</p>
              <p>Every second spent with you feels like absolutely magic. "Kannulo Unnavu" always reminds me of the way I look at you.</p>
              <p>I'm constantly counting down the days until our next special moment together on April 4th.</p>
              <p className="mt-12 pt-8 text-4xl text-rose-900/80">— Kundan,</p>
            </div>
          </motion.div>
        </div>
      )}
    </main>
  );
}
