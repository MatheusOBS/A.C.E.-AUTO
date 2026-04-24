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

const LogoSVG = ({ className = "w-16 h-16" }: { className?: string }) => (
  <svg viewBox="0 0 500 500" className={className} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <clipPath id="circleClip">
        <circle cx="250" cy="250" r="225" />
      </clipPath>
      <linearGradient id="metalText" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="25%" stopColor="#F0F0F0" />
        <stop offset="50%" stopColor="#BBBBBB" />
        <stop offset="55%" stopColor="#DDDDDD" />
        <stop offset="100%" stopColor="#FFFFFF" />
      </linearGradient>
    </defs>

    <circle cx="250" cy="250" r="238" fill="#0A0A0A" />
    <circle cx="250" cy="250" r="225" fill="none" stroke="#FFD700" strokeWidth="26" />

    <g clipPath="url(#circleClip)">
      <path 
        d="M30,195 C140,155 250,145 350,160 C400,167 440,180 470,190 C450,185 380,170 320,167 C220,163 120,175 30,195 Z" 
        fill="#FFD700"
      />
      <path 
        d="M80,210 L150,205 L245,190 L330,195 L415,210 L400,216 L250,200 L100,216 Z" 
        fill="#FFD700"
      />
      
      <path d="M239,200 L250,210 L261,200 L266,210 L250,222 L234,210 Z" fill="#0A0A0A" />

      <text 
        x="250" 
        y="250" 
        fontFamily="Impact, Arial Black, sans-serif" 
        fontWeight="900" 
        fontStyle="italic" 
        fontSize="110" 
        fill="url(#metalText)" 
        stroke="#0A0A0A"
        strokeWidth="2"
        textAnchor="middle" 
        letterSpacing="-2"
      >
        A.C.E.AUTO
      </text>
    </g>
  </svg>
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > 100 && latest > previous) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setScrolled(latest > 20);
  });

  return (
    <motion.nav 
      variants={{ visible: { y: 0 }, hidden: { y: '-100%' } }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 w-full z-50 transition-colors duration-300 border-b ${
        scrolled 
          ? 'bg-[#0A0A0A]/95 backdrop-blur-md border-[#FFD700]/20 py-4 shadow-lg' 
          : 'bg-transparent border-transparent py-5 md:py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <LogoSVG className="w-14 h-14 md:w-16 md:h-16 drop-shadow-[0_0_15px_rgba(255,215,0,0.3)]" />
          <span className="text-xl md:text-2xl font-black tracking-tighter uppercase text-white hidden sm:block ml-2">
            A.C.E.<span className="text-primary glow-text">AUTO</span>
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <div className="flex gap-6 text-sm font-semibold uppercase tracking-widest text-[#B0B0B0]">
            {['Serviços', 'Sobre', 'Avaliações', 'Localização'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`} 
                className="hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
          <div className="px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-[10px] md:text-xs font-bold text-primary uppercase flex items-center shadow-[0_0_15px_rgba(255,215,0,0.1)]">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary animate-pulse mr-2" />
            Até 20:00
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

const HeroSection = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-24 md:pt-32 pb-16">
      <div className="absolute inset-0 z-0 bg-[#0A0A0A]">
        <div className="absolute inset-0 opacity-10 bg-grid" />
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-primary/10 to-transparent blur-[120px] max-md:opacity-50" />
      </div>

      <motion.div 
        style={{ y: y1, opacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-center text-center items-center md:items-start md:text-left mt-0 md:mt-12 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12"
      >
        <div className="col-span-1 md:col-span-7 flex flex-col justify-center items-center md:items-start order-2 md:order-1 mt-6 md:mt-0">
          <div className="mb-4 flex items-center gap-2">
            <div className="h-[1px] w-8 md:w-12 bg-primary" />
            <span className="text-primary font-bold text-[10px] md:text-xs tracking-widest uppercase">Performance & Tecnologia</span>
          </div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[2.75rem] w-full sm:text-5xl md:text-6xl lg:text-[6rem] font-black leading-[1.1] md:leading-[0.9] tracking-tight md:tracking-tighter uppercase mb-4 md:mb-6"
          >
            Precisão <br className="hidden md:block" />
            <span className="text-primary glow-text">Automotiva</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-sm sm:text-base md:text-lg lg:text-xl text-[#B0B0B0] max-w-lg mb-8 md:mb-10 leading-relaxed px-4 md:px-0"
          >
            Elevando o padrão de manutenção para veículos de alto desempenho com tecnologia de ponta européia.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto px-2 md:px-0 hidden sm:flex"
          >
            <a href="#contato" className="w-full sm:w-auto text-center px-8 py-3.5 md:px-10 md:py-5 bg-primary text-black font-black text-xs md:text-sm uppercase tracking-widest rounded-xl md:rounded-lg shadow-[0_0_20px_rgba(255,215,0,0.4)] hover:shadow-[0_0_30px_rgba(255,215,0,0.6)] hover:-translate-y-1 transition-all duration-300">
              Agendar Serviço
            </a>
            
            <div className="flex flex-col items-center sm:items-start mt-4 sm:mt-0">
              <div className="flex text-primary text-sm tracking-widest">
                ★★★★★ <span className="ml-2 text-white font-black italic">5.0</span>
              </div>
              <span className="text-[10px] md:text-xs text-[#B0B0B0] uppercase font-semibold mt-1">18 Avaliações</span>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:hidden items-center gap-4 w-full mt-2"
          >
             <a href="#contato" className="w-full text-center px-8 py-4 bg-primary text-black font-black text-sm uppercase tracking-widest rounded-xl shadow-[0_0_20px_rgba(255,215,0,0.4)] transition-all duration-300">
               Agendar Serviço
             </a>
             <span className="flex text-primary text-xs mt-2 font-medium tracking-widest">
               ★★★★★ 5.0 (18 AVALIAÇÕES)
             </span>
          </motion.div>
        </div>

        <div className="col-span-1 md:col-span-5 relative flex flex-col justify-center order-1 md:order-2 w-full max-w-[260px] md:max-w-none mx-auto h-[220px] md:h-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
            className="relative w-full h-full md:h-[320px] lg:h-[400px] mb-0 md:mb-8 group flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent blur-3xl rounded-full" />
            <svg className="w-full h-full text-[#333] drop-shadow-[0_0_20px_rgba(255,215,0,0.3)] min-h-[160px]" viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg">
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
            <div className="absolute bottom-0 md:-bottom-4 md:right-0 p-3 md:p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl hover:border-primary/50 transition-colors shadow-xl">
              <p className="text-[8px] md:text-[10px] text-[#B0B0B0] uppercase font-bold mb-1">Diagnostic System</p>
              <p className="text-primary font-mono text-sm md:text-xl font-bold">99.8% ACCURACY</p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

const AboutSection = () => {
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
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter uppercase mb-4 md:mb-6 leading-[0.9]">
              Reescrevendo a <br/> <span className="text-primary">Confiança</span>
            </h2>
            <p className="text-[#B0B0B0] text-base md:text-lg leading-relaxed mb-8 max-w-lg">
              Elevamos o padrão de cuidados automotivos. A A.C.E.AUTO combina o ambiente limpo e tecnológico de uma startup com a experiência de mecânicos master. 
            </p>
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
              <div className="flex-1 p-5 md:p-6 bg-gradient-to-br from-[#111] to-[#0A0A0A] border border-white/5 rounded-xl border-l-2 border-l-primary hover:bg-[#151515] transition-all">
                <div className="text-2xl md:text-3xl font-black text-white mb-1 md:mb-2 tracking-tighter">100%</div>
                <div className="text-[10px] md:text-xs text-[#B0B0B0] uppercase font-bold tracking-widest">Transparência</div>
              </div>
              <div className="flex-1 p-5 md:p-6 bg-gradient-to-br from-[#111] to-[#0A0A0A] border border-white/5 rounded-xl hover:bg-[#151515] transition-all group hover:border-[#FFD700]/30">
                <div className="text-2xl md:text-3xl font-black text-white mb-1 md:mb-2 tracking-tighter group-hover:text-primary transition-colors">24h</div>
                <div className="text-[10px] md:text-xs text-[#B0B0B0] uppercase font-bold tracking-widest">Monitoramento</div>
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
                  src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1000&auto=format&fit=crop" 
                  alt="Oficina Premium" 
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
      </div>
    </section>
  );
};

const ServicesSection = () => {
  const services = [
    { title: 'Manutenção', icon: Wrench, desc: 'Corretiva e preventiva especializada.' },
    { title: 'Revisão', icon: Settings, desc: 'Checklist completo de 50 itens de segurança.' },
    { title: 'Diagnóstico', icon: Search, desc: 'Tecnologia avançada de leitura de falhas.' }
  ];

  return (
    <section id="serviços" className="py-20 md:py-24 relative bg-[#0A0A0A] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="mb-4 md:mb-6 flex items-center gap-2">
          <div className="h-[1px] w-8 md:w-12 bg-primary" />
          <span className="text-primary font-bold text-[10px] md:text-sm tracking-widest uppercase">Especialidades</span>
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter uppercase mb-8 md:mb-12">
          Nossos <span className="text-primary">Serviços</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="group p-5 md:p-6 lg:p-8 bg-gradient-to-br from-[#111] to-[#0A0A0A] border border-white/5 rounded-2xl flex flex-col md:flex-row lg:flex-col items-center md:items-start lg:items-center gap-4 md:gap-5 hover:border-primary/50 transition-all hover:bg-[#151515]"
            >
              <div className="w-12 h-12 md:w-14 md:h-14 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-5 h-5 md:w-6 md:h-6 text-primary" strokeWidth={2} />
              </div>
              <div className="flex flex-col justify-center text-center md:text-left lg:text-center">
                <h3 className="text-sm font-black uppercase tracking-wider mb-1 group-hover:text-primary transition-colors">{service.title}</h3>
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
    const amount = dir === 'left' ? -340 : 340;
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
    <section id="avaliações" className="py-20 md:py-24 bg-[#050505] relative border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-8 flex flex-col items-center">
          <div className="mb-4 flex items-center gap-2">
            <div className="h-[1px] w-8 md:w-12 bg-primary" />
            <span className="text-primary font-bold text-[10px] md:text-sm tracking-widest uppercase">Reputação</span>
            <div className="h-[1px] w-8 md:w-12 bg-primary" />
          </div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase text-white mb-4">Nível <span className="text-primary">Elite</span> Aprovado</h2>
          <a 
            href="https://www.google.com/maps/place/A.C.E.AUTO/@-23.7457278,-46.7092369,17z/data=!4m8!3m7!1s0x94ce4f0692d7435d:0xcf536a54bb079b0d!8m2!3d-23.7457278!4d-46.706662!9m1!1b1!16s%2Fg%2F11nbl5bg4x!5m1!1e2!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDQyMS4wIKXMDSoASAFQAw%3D%3D" 
            target="_blank" 
            rel="noreferrer" 
            className="mt-4 inline-flex items-center gap-2 px-6 py-3 bg-[#4285F4] text-white font-black text-[10px] md:text-xs uppercase tracking-widest rounded-lg hover:bg-[#3367d6] transition-all shadow-[0_0_15px_rgba(66,133,244,0.4)]"
          >
            <Star size={14} className="fill-white text-white" /> Deixar avaliação no Google
          </a>
        </div>

        <div className="relative">
          <button 
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-4 z-20 w-10 h-10 rounded-full bg-[#111] border border-white/10 flex items-center justify-center text-white hover:border-primary/50 hover:text-primary transition-all shadow-xl"
            aria-label="Anterior"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-4 z-20 w-10 h-10 rounded-full bg-[#111] border border-white/10 flex items-center justify-center text-white hover:border-primary/50 hover:text-primary transition-all shadow-xl"
            aria-label="Próximo"
          >
            <ChevronRight size={20} />
          </button>

          <div 
            ref={scrollRef}
            className="flex overflow-x-auto gap-4 md:gap-6 pb-4 snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {reviews.map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="min-w-[300px] md:min-w-[380px] snap-start p-6 md:p-8 bg-gradient-to-br from-[#111] to-[#0A0A0A] border border-white/5 rounded-2xl hover:border-primary/50 transition-all duration-300 flex flex-col"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-[#B0B0B0] text-sm leading-relaxed mb-6 italic flex-1">"{review.text}"</p>
                <div className="flex items-center justify-between border-t border-white/5 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center text-primary font-black text-xs">
                      {review.name.charAt(0)}
                    </div>
                    <p className="font-bold text-white text-xs uppercase tracking-widest">{review.name}</p>
                  </div>
                  <span className="text-[10px] text-[#666] font-semibold">{review.time}</span>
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
    <section id="localização" className="py-20 md:py-24 relative bg-[#0A0A0A] border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col lg:flex-row items-center gap-8 md:gap-12 w-full">
        <div className="flex-1 w-full flex flex-col justify-center">
          <div className="mb-4 flex items-center gap-2">
            <div className="h-[1px] w-8 md:w-12 bg-primary" />
            <span className="text-primary font-bold text-[10px] md:text-sm tracking-widest uppercase">Facilidade</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter uppercase mb-8">
            Encontre a <span className="text-primary glow-text">A.C.E.</span>
          </h2>
          
          <div className="p-6 md:p-8 lg:p-10 bg-[#111] border-l-4 border-primary rounded-xl md:rounded-l-none md:rounded-r-xl w-full max-w-lg shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <h4 className="text-[10px] md:text-xs font-black text-[#B0B0B0] uppercase tracking-widest mb-4">Localização Premium</h4>
            <p className="text-base md:text-lg text-white font-medium mb-1">Rua Melanésia, 92 - Jardim Icaraí</p>
            <p className="text-xs md:text-sm text-[#B0B0B0] mb-8">São Paulo - SP, 04837-175</p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://www.google.com/maps/place/A.C.E.AUTO/@-23.7457278,-46.706662,17z/data=!4m6!3m5!1s0x94ce4f0692d7435d:0xcf536a54bb079b0d!8m2!3d-23.7457278!4d-46.706662!16s%2Fg%2F11nbl5bg4x!5m1!1e2!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDQyMS4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noreferrer" className="flex-1 py-4 bg-[#4285F4] border border-[#4285F4] rounded-lg text-center text-[10px] md:text-xs font-black uppercase tracking-widest text-white hover:bg-[#3367d6] hover:border-[#3367d6] transition-all shadow-[0_0_15px_rgba(66,133,244,0.4)]">
                Abrir Maps
              </a>
              <a href="https://wa.me/5511950546346" target="_blank" rel="noreferrer" className="flex-1 py-4 bg-[#25D366] border border-[#25D366] rounded-lg text-center text-[10px] md:text-xs font-black uppercase tracking-widest text-black hover:bg-[#1ebe57] hover:border-[#1ebe57] transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(37,211,102,0.4)]">
                 <MessageCircle size={16} className="fill-black text-black" /> WhatsApp
              </a>
            </div>
            
            <div className="mt-8 flex items-center gap-4 pt-6 border-t border-white/5">
              <Clock className="w-5 h-5 text-primary shrink-0" />
              <div className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-[#B0B0B0]">
                Aberto <span className="text-white mx-1">•</span> Fecha às 20:00
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 w-full h-[350px] md:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden relative group border border-white/5 shadow-2xl mt-4 lg:mt-0">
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
          
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 bg-[#111]/90 backdrop-blur-md border border-primary/30 px-5 py-2.5 rounded-lg text-white font-black tracking-widest uppercase text-[10px] md:text-xs whitespace-nowrap pointer-events-none shadow-xl">
             MAPA INTERATIVO
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="relative z-10 px-6 md:px-12 py-8 bg-[#0A0A0A] border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-[#666] font-bold uppercase tracking-widest">
      <div>© {new Date().getFullYear()} A.C.E.AUTO - EXCELÊNCIA AUTOMOTIVA</div>
      <div className="flex gap-6">
        <span className="hover:text-primary cursor-pointer transition-colors">Instagram</span>
        <span className="hover:text-primary cursor-pointer transition-colors">Facebook</span>
        <span className="hover:text-primary cursor-pointer transition-colors">Google Reviews</span>
      </div>
      <div className="text-primary">Made for High Performance</div>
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

