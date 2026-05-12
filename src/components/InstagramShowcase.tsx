import { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, ChevronLeft, ChevronRight } from 'lucide-react';

const INSTAGRAM_URL = 'https://www.instagram.com/a.c.e._auto/';

const InstagramShowcase = () => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  const images = useMemo(
    () => [
      { src: '/galeria/carro 1.jpeg', alt: 'Oficina - carro em manutenção' },
      { src: '/galeria/motor.jpeg', alt: 'Oficina - motor e diagnóstico' },
      { src: '/galeria/oleo.jpeg', alt: 'Oficina - troca de óleo' },
      { src: '/galeria/peça 1.jpeg', alt: 'Oficina - peças e componentes' },
      { src: '/galeria/interna ajustando.jpeg', alt: 'Oficina - interior ajustando' },
      { src: '/galeria/filtro.jpeg', alt: 'Oficina - filtro e qualidade' },
    ],
    []
  );

  const scrollByAmount = (dir: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const amount = dir === 'left' ? -520 : 520;
    carouselRef.current.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <section className="py-14 md:py-18 bg-[#0A0A0A] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-5 md:px-12">
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
          aria-label="Acompanhe nosso Instagram"
        >
          <div
            className="w-full text-left group relative rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 active:scale-[0.99] transition-transform duration-300"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            {/* Background gradients (Instagram-inspired premium) */}
            <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
              <div className="absolute inset-0 bg-[#0A0A0A]" />

              {/* Soft, vibrant, blurred multi-color gradient mix */}
              <div className="absolute inset-0 opacity-100">
                <div
                  className="absolute inset-0 blur-3xl transition-opacity duration-300"
                  style={{
                    background:
                      'radial-gradient(1100px 420px at 10% 40%, rgba(255, 215, 0, 0.42), transparent 58%),' +
                      'radial-gradient(950px 380px at 28% 15%, rgba(255, 102, 0, 0.30), transparent 60%),' +
                      'radial-gradient(850px 360px at 55% 30%, rgba(239, 68, 68, 0.26), transparent 62%),' +
                      'radial-gradient(900px 420px at 80% 55%, rgba(236, 72, 153, 0.22), transparent 62%),' +
                      'radial-gradient(850px 360px at 55% 95%, rgba(168, 85, 247, 0.20), transparent 62%)',
                  }}
                />

                {/* Light sweep to feel modern */}
                <div
                  className="absolute inset-0 opacity-80 blur-2xl"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(255,215,0,0.16) 0%, rgba(255,102,0,0.12) 25%, rgba(239,68,68,0.10) 50%, rgba(236,72,153,0.10) 75%, rgba(168,85,247,0.12) 100%)',
                  }}
                />

                {/* Subtle neon edge */}
                <div
                  className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background:
                      'conic-gradient(from 180deg, rgba(255,215,0,0.45), rgba(255,102,0,0.35), rgba(239,68,68,0.30), rgba(236,72,153,0.28), rgba(168,85,247,0.32), rgba(255,215,0,0.45))',
                    filter: 'blur(14px)',
                  }}
                />
              </div>

              {/* Glass border */}
              <div className="absolute inset-0 border border-white/10 rounded-3xl" />
              <div
                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  boxShadow:
                    '0 0 0 1px rgba(255,215,0,0.18), 0 0 60px rgba(255,215,0,0.16), 0 0 120px rgba(168,85,247,0.10)',
                }}
              />
            </div>

            <div className="relative flex flex-col lg:flex-row gap-6 lg:items-stretch">
              {/* Left info panel */}
              <div className="lg:w-[320px] xl:w-[360px] flex flex-col justify-center px-6 md:px-8 py-8 lg:py-10">
                <motion.div
                  initial={false}
                  animate={{ x: isHovering ? 2 : 0 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-[0_0_25px_rgba(255,215,0,0.15)]">
                    <Instagram className="w-7 h-7 text-[#FFD700]" />
                  </div>

                  <div>
                    <div className="text-white font-black text-2xl md:text-3xl leading-tight">
                      Acompanhe nosso Instagram!
                    </div>
                    <p className="text-[#B0B0B0] text-sm mt-2 leading-relaxed max-w-[320px]">
                      Veja nossos serviços, backstage, dicas e atualizações da oficina.
                    </p>

                    <div className="mt-5 flex flex-col gap-2">
                      <div className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-white/5 border border-white/10">
                        <span className="text-primary font-black tracking-widest uppercase text-sm">
                          @A.C.E._AUTO
                        </span>
                      </div>
                      <div className="text-[11px] text-[#B0B0B0] uppercase tracking-widest">
                        Clique para abrir o perfil
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Right carousel */}
              <div className="flex-1 px-4 md:px-0 py-6 lg:py-10">
                <div className="relative">
                  <AnimatePresence>
                    <motion.button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        scrollByAmount('left');
                      }}
                      className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#111]/80 border border-white/10 flex items-center justify-center text-white hover:border-primary/50 hover:text-primary transition-all shadow-xl"
                      aria-label="Imagem anterior"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                    >
                      <ChevronLeft size={18} />
                    </motion.button>

                    <motion.button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        scrollByAmount('right');
                      }}
                      className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#111]/80 border border-white/10 flex items-center justify-center text-white hover:border-primary/50 hover:text-primary transition-all shadow-xl"
                      aria-label="Próxima imagem"
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 8 }}
                    >
                      <ChevronRight size={18} />
                    </motion.button>
                  </AnimatePresence>

                  <div
                    ref={carouselRef}
                    className="flex gap-4 md:gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-hide px-4 md:px-0"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => setIsHovering(false)}
                  >
                    {images.map((img, idx) => (
                      <motion.figure
                        key={idx}
                        className="min-w-[240px] sm:min-w-[280px] lg:min-w-[320px] snap-start rounded-2xl overflow-hidden border border-white/10 bg-[#111] group relative"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35, delay: idx * 0.03 }}
                        whileHover={{ y: -4 }}
                      >
                        <img
                          src={img.src}
                          alt={img.alt}
                          className="w-full h-[190px] sm:h-[220px] object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                          loading="lazy"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-90" />

                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <div className="text-white font-black uppercase tracking-widest text-xs">
                            Clique para ver mais
                          </div>
                          <div className="text-[#B0B0B0] text-[11px] mt-1">A.C.E. AUTO • Instagram</div>
                        </div>
                      </motion.figure>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </a>
      </div>
    </section>
  );
};

export default InstagramShowcase;

