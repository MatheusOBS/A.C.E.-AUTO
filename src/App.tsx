import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useMotionValueEvent } from 'motion/react';
import { Wrench, Settings, Search, Star, MapPin, Phone, Clock, ChevronRight, ChevronLeft, MessageCircle } from 'lucide-react';
import { WhatsAppFloat } from './components/WhatsAppFloat';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      const isClickable = window.getComputedStyle(target).cursor === 'pointer' || target.tagName.toLowerCase() === 'a' || target.tagName.toLowerCase() === 'button';
      setIsHovering(isClickable);
    };

    window.addEventListener('mousemove', updatePosition);
    return () => window.removeEventListener('mousemove', updatePosition);
  }, []);

  return (
    <>
      <div 
        className={`custom-cursor ${isHovering ? 'hovering' : ''} hidden md:block`}
        style={{ left: `${position.x}px`, top: `${position.y}px` }}
      />
      <div 
        className="cursor-dot hidden md:block"
        style={{ left: `${position.x}px`, top: `${position.y}px` }}
      />
    </>
  );
};

const Logo = ({ className = "w-16 h-16" }: { className?: string }) => (
  <img 
    src="/logo-ace-auto.png" 
    alt="A.C.E. AUTO - Excelência em Manutenção Automotiva"
    className={className}
    style={{ 
      objectFit: 'contain',
      borderRadius: '50%',
      clipPath: 'circle(50%)',
    }}
  />
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  // Seg a Sáb: 08:00–20:00 | Dom e feriado: fechado
  // A partir das 20:01: fechado até 08:00
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(t);
  }, []);

  const isOpenNow = (() => {
    const day = now.getDay(); // 0=Dom ... 6=Sáb
    if (day === 0) return false;

    // feriados: ajustar aqui se você tiver uma lista
    // por padrão: não considera nenhum feriado específico

    const minutes = now.getHours() * 60 + now.getMinutes();
    return minutes >= 8 * 60 && minutes <= 20 * 60;
  })();


  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > 100 && latest > previous) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setScrolled(latest > 20);
    if (latest > 100) setMobileMenuOpen(false);
  });

  const navItems = ['Serviços', 'Sobre', 'Avaliações', 'Localização'];

  return (
    <motion.nav 
      variants={{ visible: { y: 0 }, hidden: { y: '-100%' } }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 w-full z-50 transition-colors duration-300 border-b ${
        scrolled || mobileMenuOpen
          ? 'bg-[#0A0A0A]/95 backdrop-blur-md border-[#FFD700]/20 py-3 md:py-4 shadow-lg' 
          : 'bg-transparent border-transparent py-4 md:py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-2 md:gap-4">
          	<Logo className="w-20 h-20 md:w-28 md:h-28 drop-shadow-[0_0_20px_rgba(255,215,0,0.4)]" />
          		<div
          			className="leading-none"
          			style={{
          				lineHeight: 1,
          				fontFamily: 'Arial Black, sans-serif',
          				fontWeight: 900,
          				letterSpacing: '0.10em'
          			}}
          		>
          			<span className="block text-lg md:text-5xl font-black tracking-[0.24em] uppercase text-white italic whitespace-nowrap">
          				𝘼. 𝘾. 𝙀.
          			</span>
          			<span className="block -mt-1 text-lg md:text-5xl font-black tracking-[0.24em] uppercase text-primary italic whitespace-nowrap">
          				𝘼𝙐𝙏𝙊
          			</span>
          	</div>
        </div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex gap-6 text-sm font-semibold uppercase tracking-widest text-[#B0B0B0]">
            {navItems.map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`} 
                className="hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
          <div
            className={`px-4 py-1.5 rounded-full border text-xs font-bold uppercase flex items-center shadow-[0_0_15px rgba(0,0,0,0.1)] transition-colors`}
            style={{
              borderColor: isOpenNow ? '#25D366' : '#FF4D4D',
              backgroundColor: isOpenNow ? 'rgba(37,211,102,0.10)' : 'rgba(255,77,77,0.10)',
              color: isOpenNow ? '#25D366' : '#FF4D4D'
            }}
          >
            <span
              className="inline-block w-1.5 h-1.5 rounded-full mr-2 animate-pulse"
              style={{ backgroundColor: isOpenNow ? '#25D366' : '#FF4D4D' }}
            />
            {isOpenNow ? 'Aberto até 20:00' : 'Fechado até 08:00'}
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 rounded-lg border border-white/10 bg-white/5 active:bg-white/10 transition-colors"
          aria-label="Menu"
        >
          <span className={`w-5 h-[2px] bg-white transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-[5px]' : ''}`} />
          <span className={`w-5 h-[2px] bg-white transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
          <span className={`w-5 h-[2px] bg-white transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-[5px]' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#0A0A0A]/98 backdrop-blur-xl border-t border-white/5 overflow-hidden"
          >
            <div className="px-5 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-semibold uppercase tracking-widest text-[#B0B0B0] py-3 px-4 rounded-xl bg-white/5 border border-white/5 active:bg-primary/20 active:text-primary active:border-primary/30 transition-all"
                >
                  {item}
                </a>
              ))}
              <div className="mt-2 px-4 py-3 rounded-full border border-primary/30 bg-primary/5 text-xs font-bold text-primary uppercase flex items-center justify-center shadow-[0_0_15px_rgba(255,215,0,0.1)]">
                <span className="inline-block w-2 h-2 rounded-full bg-primary animate-pulse mr-2" />
                Aberto até 20:00
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

const HeroSection = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-20 md:pt-32 pb-12 md:pb-16">
      <div className="absolute inset-0 z-0 bg-[#0A0A0A]">
        <div className="absolute inset-0 opacity-10 bg-grid" />
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-primary/10 to-transparent blur-[120px] max-md:opacity-50" />
      </div>

      <motion.div 
        style={{ y: y1, opacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-12 flex flex-col justify-center text-center items-center md:items-start md:text-left mt-0 md:mt-12 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12"
      >
        <div className="col-span-1 md:col-span-7 flex flex-col justify-center items-center md:items-start order-2 md:order-1 mt-2 md:mt-0">
          <div className="mb-3 flex items-center gap-2">
            <div className="h-[1px] w-6 md:w-12 bg-primary" />
            <span className="text-primary font-bold text-[10px] md:text-xs tracking-widest uppercase">Performance & Tecnologia</span>
          </div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[2.2rem] leading-[1.05] w-full sm:text-5xl md:text-6xl lg:text-[5.5rem] font-black md:leading-[0.9] tracking-tight md:tracking-tighter uppercase mb-3 md:mb-6"
          >
            Precisão <br className="hidden md:block" />
            <span className="text-primary glow-text">Automotiva</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm md:text-lg lg:text-xl text-[#B0B0B0] max-w-lg mb-6 md:mb-10 leading-relaxed px-2 md:px-0"
          >
Manutenção especializada com o mecânico Edson. Atendimento honesto, preço justo e carro na hora certa.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col items-center gap-4 w-full md:w-auto md:flex-row md:items-center"
          >
            <a href="https://wa.me/5511950546346" target="_blank" rel="noreferrer" className="w-full md:w-auto text-center px-8 py-4 md:px-10 md:py-5 bg-[#25D366] text-black font-black text-sm uppercase tracking-widest rounded-xl shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:shadow-[0_0_30px_rgba(37,211,102,0.6)] hover:bg-[#1ebe57] active:scale-[0.98] transition-all duration-300 inline-flex items-center justify-center gap-3">
              <MessageCircle size={16} className="fill-black text-black" />
              Agendar Serviço
            </a>
            
            <div className="flex items-center gap-3 md:flex-col md:items-start md:mt-0 mt-1">
              <div className="flex text-primary text-base tracking-widest">
                ★★★★★ <span className="ml-2 text-white font-black italic">5.0</span>
              </div>
              <span className="text-xs text-[#B0B0B0] uppercase font-semibold">18 Avaliações reais</span>
            </div>
          </motion.div>
        </div>

        <div className="col-span-1 md:col-span-5 relative flex flex-col justify-center order-1 md:order-2 w-full max-w-[200px] md:max-w-none mx-auto h-[160px] md:h-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
            className="relative w-full h-full md:h-[320px] lg:h-[400px] mb-0 md:mb-8 group flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent blur-3xl rounded-full" />
            <svg className="w-full h-full text-[#333] drop-shadow-[0_0_20px_rgba(255,215,0,0.3)] min-h-[120px] md:min-h-[160px]" viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <motion.path 
                d="M20 70C20 70 30 65 50 65C100 65 130 35 180 40C190 41 195 50 195 50L195 70H20Z" 
                stroke="currentColor" 
                strokeWidth="0.5" 
              />
              <motion.path 
                d="M40 70C40 78.2843 33.2843 85 25 85C16.7157 85 10 78.2843 10 70" 
                stroke="#FFD700" 
                strokeWidth="1" 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: 0.5 }}
              />
              <motion.path 
                d="M170 70C170 78.2843 163.2843 85 155 85C146.716 85 140 78.2843 140 70" 
                stroke="#FFD700" 
                strokeWidth="1" 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: 0.7 }}
              />
              <motion.path 
                d="M50 65L80 40H110L130 55" 
                stroke="#FFD700" 
                strokeWidth="2" 
                strokeDasharray="4 4" 
                opacity="0.5" 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 1 }}
              />
            </svg>
            <div className="absolute bottom-0 right-0 md:-bottom-4 md:right-0 p-2 md:p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl hover:border-primary/50 transition-colors shadow-xl">
              <p className="text-[8px] md:text-[10px] text-[#B0B0B0] uppercase font-bold mb-0.5 md:mb-1">Diagnostic System</p>
              <p className="text-primary font-mono text-xs md:text-xl font-bold">99.8% ACCURACY</p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

const AboutSection = () => {
  const imgScrollRef = useRef<HTMLDivElement>(null);

  const scrollImages = (dir: 'left' | 'right') => {
    if (!imgScrollRef.current) return;
    const amount = dir === 'left' ? -400 : 400;
    imgScrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
  };

  const mechanicImages = [
    { src: "/galeria/carro 1.jpeg", alt: "Carro branco na elevação da oficina A.C.E.AUTO" },
    { src: "/galeria/carro 2.jpeg", alt: "Veículo em manutenção - Vista lateral" },
    { src: "/galeria/carro 3.jpeg", alt: "Carro elevado para inspeção completa" },
    { src: "/galeria/interna ajustando.jpeg", alt: "Interior da oficina A.C.E.AUTO em funcionamento" },
    { src: "/galeria/motor.jpeg", alt: "Motor detalhado - Diagnóstico eletrônico" },
    { src: "/galeria/oleo.jpeg", alt: "Peças de manutenção e componentes automotivos" },
    { src: "/galeria/peça 1.jpeg", alt: "Sensores e componentes eletrônicos de precisão" },
    { src: "/galeria/filtro.jpeg", alt: "Radiador novo - Qualidade premium" },
    { src: "/galeria/filtro 1.jpeg", alt: "Filtros e peças de reposição original" },
    { src: "/galeria/peça 2.jpeg", alt: "Radiador - Antes e depois da manutenção" },
    { src: "/galeria/painel de peça.jpeg", alt: "Ferramentas profissionais da oficina" },
    { src: "/galeria/peça 3.jpeg", alt: "Componentes do motor - Precisão técnica" },
    { src: "/galeria/peça 4.jpeg", alt: "Motor com diagnóstico avançado OBD2" }
  ];

  return (
    <section id="sobre" className="py-20 md:py-24 bg-[#0A0A0A] relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <div className="mb-4 flex items-center gap-2">
              <div className="h-[1px] w-8 md:w-12 bg-primary" />
              <span className="text-primary font-bold text-[10px] md:text-sm tracking-widest uppercase">Sobre a Oficina</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter uppercase mb-4 md:mb-6 leading-[0.9]">
              Sobre a <br/> <span className="text-primary glow-text">Oficina</span>
            </h2>

            <div className="mb-6 p-5 md:p-6 bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 rounded-2xl">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center text-primary font-black text-xl border-2 border-primary/40">
                  E
                </div>
                <div>
<h3 className="text-white font-black text-lg uppercase tracking-wider">Edson</h3>
                  <p className="text-primary text-xs font-bold uppercase tracking-widest">Fundador</p>
                </div>
              </div>

              <p className="text-[#B0B0B0] text-sm leading-relaxed">
                A A.C.E.AUTO foi construída com propósito: um atendimento claro, técnico e sem enrolação. 
                A frente da oficina está o <span className="text-primary font-bold">Edson</span>, que atua há <span className="text-primary font-bold">25 anos</span> no mercado automotivo.
              </p>

              <div className="mt-3 flex flex-col gap-2">
                <div className="flex items-start gap-3">
                  <div className="mt-1 w-2.5 h-2.5 rounded-full bg-primary flex-shrink-0" />
                  <p className="text-[#B0B0B0] text-sm leading-relaxed">
                    <span className="text-white font-bold">19 anos de oficina</span>, acompanhando a evolução do diagnóstico e da tecnologia do veículo.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 w-2.5 h-2.5 rounded-full bg-primary flex-shrink-0" />
                  <p className="text-[#B0B0B0] text-sm leading-relaxed">
                    Agora mais <span className="text-white font-bold">tecnológica</span>: com foco em leituras eletrônicas, revisão e confiabilidade.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 w-2.5 h-2.5 rounded-full bg-primary flex-shrink-0" />
                  <p className="text-[#B0B0B0] text-sm leading-relaxed">
                    <span className="text-white font-bold">Dúvida comum</span>: “O que tem no meu carro e quanto custa?”
                    Você recebe explicação objetiva e transparência no caminho da solução.
                  </p>
                </div>
              </div>
            </div>

            <p className="text-[#B0B0B0] text-base md:text-lg leading-relaxed mb-8 max-w-lg">
              Na A.C.E.AUTO, você recebe um diagnóstico claro, opções transparentes e prazos realistas. 
              O <span className="text-primary font-bold">atendimento é direto com a oficina</span>, para evitar intermediários e agilizar a solução.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
              <div className="flex-1 p-5 md:p-6 bg-gradient-to-br from-[#111] to-[#0A0A0A] border border-white/5 rounded-xl border-l-2 border-l-primary hover:bg-[#151515] transition-all">
                <div className="text-2xl md:text-3xl font-black text-white mb-1 md:mb-2 tracking-tighter">19</div>
                <div className="text-[10px] md:text-xs text-[#B0B0B0] uppercase font-bold tracking-widest">Anos de Oficina</div>
              </div>
              <div className="flex-1 p-5 md:p-6 bg-gradient-to-br from-[#111] to-[#0A0A0A] border border-white/5 rounded-xl hover:bg-[#151515] transition-all group hover:border-[#FFD700]/30">
                <div className="text-2xl md:text-3xl font-black text-white mb-1 md:mb-2 tracking-tighter group-hover:text-primary transition-colors">25+</div>
                <div className="text-[10px] md:text-xs text-[#B0B0B0] uppercase font-bold tracking-widest">Anos no Mercado</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden bg-[#111] border border-white/5 relative group p-2">
              <div className="w-full h-full rounded-2xl overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay" />
                <img 
                  src="/galeria/interna ajustando.jpeg" 
                  alt="Oficina A.C.E.AUTO" 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100"
                  loading="lazy"
                />
              </div>
            </div>
            
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 -bottom-4 bg-white/5 backdrop-blur-xl border border-white/10 p-5 rounded-2xl hidden md:flex items-center gap-4 shadow-2xl"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Settings className="text-primary w-6 h-6 animate-spin" style={{ animationDuration: '6s' }} />
              </div>
              <div>
                <div className="text-[10px] text-[#B0B0B0] uppercase font-bold tracking-widest mb-1">Equipamento</div>
                <div className="text-white font-mono font-bold">OBD2 V-8.0</div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <div className="mt-16">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="h-[1px] w-8 md:w-12 bg-primary" />
              <span className="text-primary font-bold text-[10px] md:text-sm tracking-widest uppercase">Galeria da Oficina</span>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => scrollImages('left')}
                className="w-9 h-9 rounded-full bg-[#111] border border-white/10 flex items-center justify-center text-white hover:border-primary/50 hover:text-primary transition-all"
                aria-label="Imagem anterior"
              >
                <ChevronLeft size={18} />
              </button>
              <button 
                onClick={() => scrollImages('right')}
                className="w-9 h-9 rounded-full bg-[#111] border border-white/10 flex items-center justify-center text-white hover:border-primary/50 hover:text-primary transition-all"
                aria-label="Próxima imagem"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div 
            ref={imgScrollRef}
            className="flex overflow-x-auto gap-4 md:gap-5 pb-4 snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {mechanicImages.map((img, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="min-w-[280px] md:min-w-[380px] snap-start aspect-[4/3] rounded-2xl overflow-hidden border border-white/5 group relative"
              >
                <img 
                  src={img.src} 
                  alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white text-xs font-bold uppercase tracking-widest">{img.alt}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ServicesSection = () => {
  const services = [
    { title: 'Manutenção', icon: Wrench, desc: 'Corretiva e preventiva especializada para todos os tipos de veículos.' },
    { title: 'Revisão', icon: Settings, desc: 'Checklist completo de segurança com relatório detalhado.' },
    { title: 'Diagnóstico', icon: Search, desc: 'Scaner eletrônico avançado para identificar falhas rapidamente.' }
  ];

  return (
    <section id="serviços" className="py-16 md:py-24 relative bg-[#0A0A0A] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 md:px-12 relative z-10">
        <div className="mb-4 md:mb-6 flex items-center gap-2">
          <div className="h-[1px] w-6 md:w-12 bg-primary" />
          <span className="text-primary font-bold text-[10px] md:text-sm tracking-widest uppercase">Especialidades</span>
        </div>
        <h2 className="text-3xl md:text-5xl lg:text-7xl font-black tracking-tighter uppercase mb-6 md:mb-12">
          Nossos <span className="text-primary">Serviços</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="group p-4 md:p-6 lg:p-8 bg-gradient-to-br from-[#111] to-[#0A0A0A] border border-white/5 rounded-2xl flex flex-row md:flex-row lg:flex-col items-center gap-3 md:gap-5 hover:border-primary/50 transition-all hover:bg-[#151515]"
            >
              <div className="w-10 h-10 md:w-14 md:h-14 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-5 h-5 md:w-6 md:h-6 text-primary" strokeWidth={2} />
              </div>
              <div className="flex flex-col justify-center text-left md:text-left lg:text-center">
                <h3 className="text-sm font-black uppercase tracking-wider mb-0.5 md:mb-1 group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="text-xs text-[#B0B0B0] leading-relaxed">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ReviewsSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const amount = dir === 'left' ? -300 : 300;
    scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
  };

  const reviews = [
    { name: "Matheus Silva", text: "O melhor da região.", time: "um dia atrás" },
    { name: "Ronaldo De Petroleo", text: "Boa mecânica, com atendimento honesto, serviço bem feito e prazos respeitados. Passa confiança e resolve o problema sem enrolação.", time: "3 dias atrás" },
    { name: "Andre Santos", text: "Oficina espetacular com um atendimento especial, recomendo a todos.", time: "5 dias atrás" },
    { name: "Max Douglas", text: "Recomendo. Levei meu carro 2x já. Rápido, resolutivo e limpo, confio.", time: "uma semana atrás" },
    { name: "Edna Pereira da Silva", text: "Super recomendo. Muito cuidado e carinho com o carro. Serviço ótimo, rápido e de qualidade.", time: "uma semana atrás" },
    { name: "Rogerio Jose", text: "Ótimo atendimento!! Resolveu meu problema rápido e entrego dentro do prazo, voltarei e indico para o pessoal, mecânico de confiança gostei do trabalho!", time: "uma semana atrás" },
    { name: "edivangela Queiroz", text: "Super indico !!! Entrega rápido preço justo atendimento excelente toda vez que precisar voltarei.", time: "uma semana atrás" },
    { name: "Rafaella Gomes", text: "Atendimento excelente! Fui muito bem atendida desde o início, explicaram tudo com clareza e fizeram o serviço com rapidez. O preço foi justo e o carro ficou perfeito. Dá pra ver que trabalham com honestidade e qualidade. Com certeza voltarei e recomendo!", time: "uma semana atrás" },
    { name: "Jr Manutenção", text: "Muito bom levei meu carro lá e foi resolvido o problema rápido e preço justo.", time: "2 semanas atrás" },
    { name: "Matheus Dutra", text: "Excelente atendimento, serviço honesto e de qualidade. Resolveram meu problema rápido e com preço justo. Recomendo!", time: "2 semanas atrás" }
  ];

  return (
    <section id="avaliações" className="py-16 md:py-24 bg-[#050505] relative border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-12 relative z-10">
        <div className="text-center mb-6 md:mb-8 flex flex-col items-center">
          <div className="mb-3 md:mb-4 flex items-center gap-2">
            <div className="h-[1px] w-6 md:w-12 bg-primary" />
            <span className="text-primary font-bold text-[10px] md:text-sm tracking-widest uppercase">Reputação</span>
            <div className="h-[1px] w-6 md:w-12 bg-primary" />
          </div>
          <h2 className="text-3xl md:text-6xl font-black tracking-tighter uppercase text-white mb-3 md:mb-4">Nível <span className="text-primary">Elite</span> Aprovado</h2>
          <a 
            href="https://www.google.com/maps/place/A.C.E.AUTO/@-23.7457278,-46.7092369,17z/data=!4m8!3m7!1s0x94ce4f0692d7435d:0xcf536a54bb079b0d!8m2!3d-23.7457278!4d-46.706662!9m1!1b1!16s%2Fg%2F11nbl5bg4x!5m1!1e2!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDQyMS4wIKXMDSoASAFQAw%3D%3D" 
            target="_blank" 
            rel="noreferrer" 
            className="mt-2 md:mt-4 inline-flex items-center gap-2 px-5 md:px-6 py-3 bg-[#4285F4] text-white font-black text-[10px] md:text-xs uppercase tracking-widest rounded-lg hover:bg-[#3367d6] transition-all shadow-[0_0_15px_rgba(66,133,244,0.4)]"
          >
            <Star size={14} className="fill-white text-white" /> Deixar avaliação no Google
          </a>
        </div>

        <div className="relative">
          <button 
            onClick={() => scroll('left')}
            className="absolute -left-1 md:left-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#111] border border-white/10 flex items-center justify-center text-white hover:border-primary/50 hover:text-primary transition-all shadow-xl"
            aria-label="Anterior"
          >
            <ChevronLeft size={18} />
          </button>
          <button 
            onClick={() => scroll('right')}
            className="absolute -right-1 md:right-0 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#111] border border-white/10 flex items-center justify-center text-white hover:border-primary/50 hover:text-primary transition-all shadow-xl"
            aria-label="Próximo"
          >
            <ChevronRight size={18} />
          </button>

          <div 
            ref={scrollRef}
            className="flex overflow-x-auto gap-3 md:gap-6 pb-4 px-2 snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {reviews.map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="min-w-[280px] md:min-w-[360px] snap-start p-4 md:p-6 bg-gradient-to-br from-[#111] to-[#0A0A0A] border border-white/5 rounded-2xl hover:border-primary/50 transition-all duration-300 flex flex-col"
              >
                <div className="flex gap-1 mb-2 md:mb-3">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 md:w-4 md:h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-[#B0B0B0] text-xs md:text-sm leading-relaxed mb-4 md:mb-6 italic flex-1">"{review.text}"</p>
                <div className="flex items-center justify-between border-t border-white/5 pt-3">
                  <div className="flex items-center gap-2 md:gap-3">
                    <div className="w-7 h-7 md:w-8 md:h-8 bg-primary/20 rounded-full flex items-center justify-center text-primary font-black text-xs">
                      {review.name.charAt(0)}
                    </div>
                    <p className="font-bold text-white text-[10px] md:text-xs uppercase tracking-widest truncate max-w-[140px] md:max-w-none">{review.name}</p>
                  </div>
                  <span className="text-[10px] text-[#666] font-semibold shrink-0 ml-2">{review.time}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactLocationSection = () => {
  return (
    <section id="localização" className="py-16 md:py-24 relative bg-[#0A0A0A] border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-12 relative z-10 flex flex-col lg:flex-row items-center gap-6 md:gap-12 w-full">
        <div className="flex-1 w-full flex flex-col justify-center order-2 lg:order-1">
          <div className="mb-3 md:mb-4 flex items-center gap-2">
            <div className="h-[1px] w-6 md:w-12 bg-primary" />
            <span className="text-primary font-bold text-[10px] md:text-sm tracking-widest uppercase">Facilidade</span>
          </div>
          <h2 className="text-3xl md:text-5xl lg:text-7xl font-black tracking-tighter uppercase mb-6 md:mb-8">
            Encontre a <span className="text-primary glow-text">A.C.E.</span>
          </h2>
          
          <div className="p-5 md:p-8 lg:p-10 bg-[#111] border-l-4 border-primary rounded-xl lg:rounded-l-none lg:rounded-r-xl w-full max-w-lg shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <h4 className="text-[10px] md:text-xs font-black text-[#B0B0B0] uppercase tracking-widest mb-3 md:mb-4">Localização</h4>
            <p className="text-sm md:text-lg text-white font-medium mb-0.5">Rua Melanésia, 92 - Jardim Icaraí</p>
            <p className="text-xs md:text-sm text-[#B0B0B0] mb-6 md:mb-8">São Paulo - SP, 04837-175</p>
            
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <a href="https://www.google.com/maps/place/A.C.E.AUTO/@-23.7457278,-46.706662,17z/data=!4m6!3m5!1s0x94ce4f0692d7435d:0xcf536a54bb079b0d!8m2!3d-23.7457278!4d-46.706662!16s%2Fg%2F11nbl5bg4x!5m1!1e2!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDQyMS4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noreferrer" className="flex-1 py-3.5 md:py-4 bg-[#4285F4] border border-[#4285F4] rounded-lg text-center text-xs md:text-xs font-black uppercase tracking-widest text-white hover:bg-[#3367d6] hover:border-[#3367d6] active:scale-[0.98] transition-all shadow-[0_0_15px_rgba(66,133,244,0.4)]">
                Abrir Maps
              </a>
              <a href="https://wa.me/5511950546346" target="_blank" rel="noreferrer" className="flex-1 py-3.5 md:py-4 bg-[#25D366] border border-[#25D366] rounded-lg text-center text-xs md:text-xs font-black uppercase tracking-widest text-black hover:bg-[#1ebe57] hover:border-[#1ebe57] active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(37,211,102,0.4)]">
                 <MessageCircle size={16} className="fill-black text-black" /> WhatsApp
              </a>
            </div>
            
            <div className="mt-6 md:mt-8 flex items-center gap-3 md:gap-4 pt-4 md:pt-6 border-t border-white/5">
              <Clock className="w-5 h-5 text-primary shrink-0" />
              <div className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-[#B0B0B0]">
                Aberto <span className="text-white mx-1">•</span> Fecha às 20:00
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 w-full h-[280px] md:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden relative group border border-white/5 shadow-2xl order-1 lg:order-2">
          <div className="absolute inset-0 bg-[#0A0A0A] z-0" />
          
          <iframe 
            title="Google Maps A.C.E.AUTO"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.0!2d-46.706662!3d-23.7457278!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce4f0692d7435d%3A0xcf536a54bb079b0d!2sA.C.E.AUTO!5e0!3m2!1spt-BR!2sbr!4v1716380000000!5m2!1spt-BR!2sbr"
            className="w-full h-full border-0 absolute inset-0 z-10 opacity-70 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
            style={{ filter: "invert(100%) hue-rotate(180deg) brightness(85%) contrast(110%) grayscale(20%)" }}
            loading="lazy"
            allowFullScreen
          />
          
          <div className="absolute inset-0 shadow-[inset_0_0_50px_#0A0A0A] z-20 pointer-events-none" />
          
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 bg-[#111]/90 backdrop-blur-md border border-primary/30 px-4 md:px-5 py-2 md:py-2.5 rounded-lg text-white font-black tracking-widest uppercase text-[10px] md:text-xs whitespace-nowrap pointer-events-none shadow-xl">
             MAPA INTERATIVO
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="relative z-10 px-5 md:px-12 py-6 md:py-8 bg-[#0A0A0A] border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6 text-[10px] text-[#666] font-bold uppercase tracking-widest">
      <div className="text-center md:text-left">© {new Date().getFullYear()} A.C.E.AUTO</div>
      <div className="flex gap-4 md:gap-6">
        <span className="hover:text-primary cursor-pointer transition-colors">Instagram</span>
        <span className="hover:text-primary cursor-pointer transition-colors">Facebook</span>
        <span className="hover:text-primary cursor-pointer transition-colors">Google Reviews</span>
      </div>
      <div className="text-primary hidden md:block">Made for High Performance</div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="bg-dark text-white min-h-screen font-sans selection:bg-primary selection:text-dark">
      <CustomCursor />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ReviewsSection />
        <ContactLocationSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

