/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Shield, 
  Timer, 
  Cpu, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  X,
  Plus,
  Lock,
  Zap,
  Smartphone,
  ShieldCheck,
  Headset,
  ShoppingCart,
  Wrench,
  Share2,
  Globe,
  Star,
  Bell,
  Eye,
  AlertCircle,
  Signal,
  Video,
  Mic,
  History,
  Layout,
  Home,
  ShieldAlert,
  Settings,
  Activity,
  Maximize,
  Users,
  ChevronDown,
  Thermometer,
  Bike
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

type Page = 'home' | 'services' | 'alarms' | 'contact' | 'quote' | 'app';

// --- Components ---

const Navbar = ({ currentPage, setCurrentPage }: { 
  currentPage: Page, 
  setCurrentPage: (p: Page) => void
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesHovered, setIsServicesHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Pages that have a dark hero background at the top
  const hasDarkHero = ['home', 'services', 'alarms', 'app'].includes(currentPage);

  const navItemClasses = (value: Page) => `text-sm font-bold transition-all duration-300 relative group ${
    isScrolled 
      ? (currentPage === value ? 'text-[#10559B]' : 'text-slate-600 hover:text-[#10559B]') 
      : (hasDarkHero 
          ? (currentPage === value ? 'text-white' : 'text-white/80 hover:text-white')
          : (currentPage === value ? 'text-[#10559B]' : 'text-slate-600 hover:text-[#10559B]')
        )
  }`;

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-white/90 backdrop-blur-md shadow-lg shadow-slate-200/50 py-3' 
        : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div 
          className={`text-xl md:text-2xl font-black tracking-tighter cursor-pointer uppercase font-sans transition-colors duration-300 ${
            isScrolled 
              ? 'text-[#10559B]' 
              : (hasDarkHero ? 'text-white' : 'text-[#10559B]')
          }`}
          onClick={() => setCurrentPage('home')}
        >
          Avanza Seguridad
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {/* Servicios with Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => setIsServicesHovered(true)}
            onMouseLeave={() => setIsServicesHovered(false)}
          >
            <button
              onClick={() => setCurrentPage('services')}
              className={`${navItemClasses('services')} flex items-center gap-1`}
            >
              Servicios
              <ChevronDown size={14} className={`transition-transform duration-300 ${isServicesHovered ? 'rotate-180' : ''}`} />
              <span className={`absolute -bottom-1 left-0 w-full h-0.5 bg-current transform transition-transform duration-300 ${
                currentPage === 'services' || currentPage === 'alarms' || currentPage === 'app' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
              }`}></span>
            </button>

            {/* Horizontal Submenu */}
            <AnimatePresence>
              {isServicesHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-4"
                >
                  <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 p-2 flex gap-2 min-w-[280px]">
                    <button
                      onClick={() => setCurrentPage('alarms')}
                      className={`flex-1 px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                        currentPage === 'alarms' ? 'bg-blue-50 text-[#10559B]' : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <Shield size={14} /> Alarmas
                    </button>
                    <button
                      onClick={() => setCurrentPage('app')}
                      className={`flex-1 px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                        currentPage === 'app' ? 'bg-blue-50 text-[#10559B]' : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <Smartphone size={14} /> App
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={() => setCurrentPage('contact')}
            className={navItemClasses('contact')}
          >
            Contacto
            <span className={`absolute -bottom-1 left-0 w-full h-0.5 bg-current transform transition-transform duration-300 ${
              currentPage === 'contact' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
            }`}></span>
          </button>

          <button 
            onClick={() => setCurrentPage('quote')}
            className={`px-8 py-3 rounded-full font-bold transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-xl ${
              isScrolled 
                ? 'bg-[#E57A28] text-white shadow-orange-500/20' 
                : (hasDarkHero 
                    ? 'bg-white text-[#10559B] shadow-white/10'
                    : 'bg-[#E57A28] text-white shadow-orange-500/20'
                  )
            }`}
          >
            Pide Presupuesto
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={`md:hidden p-2 rounded-xl transition-colors ${
            isScrolled 
              ? 'text-[#10559B] bg-slate-50' 
              : (hasDarkHero ? 'text-white bg-white/10' : 'text-[#10559B] bg-blue-50')
          }`} 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-white shadow-2xl overflow-hidden md:hidden border-t border-slate-100"
          >
            <div className="p-8 flex flex-col gap-2">
              <button
                onClick={() => { setCurrentPage('services'); setIsMobileMenuOpen(false); }}
                className={`text-left py-4 px-6 rounded-2xl font-bold text-lg transition-all ${
                  currentPage === 'services' ? 'bg-blue-50 text-[#10559B]' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                Servicios
              </button>
              <div className="grid grid-cols-2 gap-2 px-6 mb-2">
                <button
                  onClick={() => { setCurrentPage('alarms'); setIsMobileMenuOpen(false); }}
                  className={`py-3 px-4 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 border ${
                    currentPage === 'alarms' ? 'bg-blue-50 text-[#10559B] border-blue-200' : 'text-slate-600 border-slate-100 hover:bg-slate-50'
                  }`}
                >
                  <Shield size={16} /> Alarmas
                </button>
                <button
                  onClick={() => { setCurrentPage('app'); setIsMobileMenuOpen(false); }}
                  className={`py-3 px-4 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 border ${
                    currentPage === 'app' ? 'bg-blue-50 text-[#10559B] border-blue-200' : 'text-slate-600 border-slate-100 hover:bg-slate-50'
                  }`}
                >
                  <Smartphone size={16} /> App
                </button>
              </div>
              <button
                onClick={() => { setCurrentPage('contact'); setIsMobileMenuOpen(false); }}
                className={`text-left py-4 px-6 rounded-2xl font-bold text-lg transition-all ${
                  currentPage === 'contact' ? 'bg-blue-50 text-[#10559B]' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                Contacto
              </button>
              <div className="pt-4 mt-4 border-t border-slate-100">
                <button 
                  onClick={() => {
                    setCurrentPage('quote');
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full bg-[#E57A28] text-white py-5 rounded-2xl font-bold text-center shadow-xl shadow-orange-500/30 flex items-center justify-center gap-2"
                >
                  Pide Presupuesto <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = ({ setCurrentPage }: { setCurrentPage: (p: Page) => void }) => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-8 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <div className="text-lg font-black text-[#10559B] mb-6 uppercase">Avanza Seguridad</div>
          <p className="text-sm text-slate-500 leading-relaxed">
            Protección de grado clínico para hogares y negocios exigentes. Tecnología de vanguardia y respuesta inmediata.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-bold text-[#10559B] uppercase tracking-widest mb-6">Servicios</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><button onClick={() => setCurrentPage('services')} className="hover:text-[#10559B] transition-colors">Alarma Hogar</button></li>
            <li><button onClick={() => setCurrentPage('services')} className="hover:text-[#10559B] transition-colors">Alarma Negocio</button></li>
            <li><button onClick={() => setCurrentPage('services')} className="hover:text-[#10559B] transition-colors">Cámaras Inteligentes</button></li>
            <li><button onClick={() => setCurrentPage('app')} className="hover:text-[#10559B] transition-colors">App Móvil</button></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold text-[#10559B] uppercase tracking-widest mb-6">Legal</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><a href="#" className="hover:text-[#10559B] transition-colors">Privacidad</a></li>
            <li><a href="#" className="hover:text-[#10559B] transition-colors">Cookies</a></li>
            <li><a href="#" className="hover:text-[#10559B] transition-colors">Aviso Legal</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold text-[#10559B] uppercase tracking-widest mb-6">Contacto</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li className="flex items-center gap-2"><Phone size={16} /> 900 123 456</li>
            <li className="flex items-center gap-2"><Mail size={16} /> info@avanzaseguridad.es</li>
            <li className="flex items-center gap-2"><MapPin size={16} /> Madrid, España</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-8 py-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-slate-500">© 2024 Avanza Seguridad. Todos los derechos reservados.</p>
        <div className="flex gap-4 text-slate-500">
          <Share2 size={18} className="cursor-pointer hover:text-[#10559B]" />
          <Globe size={18} className="cursor-pointer hover:text-[#10559B]" />
        </div>
      </div>
    </footer>
  );
};

// --- Security Simulator Component ---

const SecuritySimulator = () => {
  const [activeType, setActiveType] = useState<'chalet' | 'piso' | 'negocio'>('chalet');
  const [hoveredElement, setHoveredElement] = useState<string | null>(null);

  const propertyData = {
    chalet: {
      title: 'Alarma para Chalet',
      description: 'Protección perimetral completa y control de accesos exteriores.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
      elements: [
        { id: 'cam1', name: 'Cámara Exterior 4K', x: '15%', y: '20%', icon: <Zap size={14} /> },
        { id: 'perim1', name: 'Sensor Perimetral', x: '80%', y: '85%', icon: <Shield size={14} /> },
        { id: 'door1', name: 'Contacto Magnético', x: '48%', y: '75%', icon: <Lock size={14} /> },
        { id: 'panel', name: 'Panel de Control', x: '55%', y: '60%', icon: <Smartphone size={14} /> },
        { id: 'motion', name: 'Detector de Movimiento', x: '30%', y: '40%', icon: <Zap size={14} /> },
      ]
    },
    piso: {
      title: 'Alarma para Piso',
      description: 'Seguridad focalizada en puntos críticos de entrada y estancias principales.',
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1200',
      elements: [
        { id: 'door1', name: 'Puerta Principal Blindada', x: '10%', y: '70%', icon: <Lock size={14} /> },
        { id: 'panel', name: 'Panel Inteligente', x: '25%', y: '65%', icon: <Smartphone size={14} /> },
        { id: 'motion1', name: 'Sensor de Salón', x: '60%', y: '40%', icon: <Zap size={14} /> },
        { id: 'cam1', name: 'Cámara Interior', x: '85%', y: '20%', icon: <Shield size={14} /> },
      ]
    },
    negocio: {
      title: 'Alarma para Negocio',
      description: 'Protección de activos, control de empleados y botón de pánico.',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200',
      elements: [
        { id: 'panic', name: 'Botón de Pánico', x: '70%', y: '80%', icon: <Zap size={14} /> },
        { id: 'cam1', name: 'Cámara de Caja', x: '65%', y: '30%', icon: <Shield size={14} /> },
        { id: 'glass', name: 'Sensor Rotura Cristal', x: '20%', y: '50%', icon: <ShieldCheck size={14} /> },
        { id: 'panel', name: 'Control de Accesos', x: '45%', y: '75%', icon: <Lock size={14} /> },
      ]
    }
  };

  return (
    <section className="py-12 bg-gradient-to-b from-blue-50/50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[#E57A28] font-bold tracking-widest uppercase text-xs mb-4 block">Interactúa con nosotros</span>
          <h2 className="text-4xl font-bold text-slate-900 mb-6 tracking-tight">Simulador de Seguridad</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Visualiza cómo protegemos cada tipo de propiedad. Haz clic en los puntos para conocer los componentes.
          </p>
        </div>

        {/* Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {(['chalet', 'piso', 'negocio'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className={`px-6 md:px-8 py-2 md:py-3 rounded-full font-bold text-sm md:text-base transition-all ${
                activeType === type 
                  ? 'bg-[#10559B] text-white shadow-lg shadow-blue-500/20' 
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
              }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>

        {/* Simulator Display */}
        <div className="flex flex-col gap-6">
          <div className="relative aspect-[4/3] md:aspect-video rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200 bg-slate-100">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeType}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <img 
                  src={propertyData[activeType].image} 
                  alt={activeType}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/10"></div>

                {/* Hotspots */}
                {propertyData[activeType].elements.map((el) => (
                  <div
                    key={el.id}
                    className="absolute z-20 group"
                    style={{ left: el.x, top: el.y }}
                    onClick={() => setHoveredElement(hoveredElement === el.name ? null : el.name)}
                    onMouseEnter={() => setHoveredElement(el.name)}
                    onMouseLeave={() => setHoveredElement(null)}
                  >
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="w-6 h-6 md:w-8 md:h-8 bg-red-500 rounded-full flex items-center justify-center text-white shadow-lg cursor-pointer hover:bg-red-600 transition-colors"
                    >
                      {el.icon}
                    </motion.div>
                    
                    {/* Tooltip - Desktop only */}
                    <div className="hidden md:block absolute bottom-full left-1/2 -translate-x-1/2 mb-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                      <div className="bg-slate-900 text-white text-xs font-bold py-2 px-4 rounded-lg shadow-xl">
                        {el.name}
                      </div>
                      <div className="w-2 h-2 bg-slate-900 rotate-45 mx-auto -mt-1"></div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Info Overlay - Desktop only (Absolute) */}
            <div className="hidden md:block absolute bottom-8 left-8 right-8 z-30">
              <div className="bg-white/90 backdrop-blur-md p-6 rounded-3xl border border-white/20 shadow-xl max-w-md">
                <h3 className="text-xl font-bold text-[#10559B] mb-2">{propertyData[activeType].title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {propertyData[activeType].description}
                </p>
                {hoveredElement && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 pt-4 border-t border-slate-200 flex items-center gap-2 text-[#E57A28] font-bold text-sm"
                  >
                    <Zap size={14} /> {hoveredElement}
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          {/* Info Overlay - Mobile only (Relative, below image) */}
          <div className="md:hidden">
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-lg">
              <h3 className="text-lg font-bold text-[#10559B] mb-2">{propertyData[activeType].title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {propertyData[activeType].description}
              </p>
              {hoveredElement && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 pt-4 border-t border-slate-200 flex items-center gap-2 text-[#E57A28] font-bold text-sm"
                >
                  <Zap size={14} /> {hoveredElement}
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Product Carousel Component ---

const ProductCarousel = ({ onQuote }: { onQuote: () => void }) => {
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const products = [
    {
      id: 1,
      title: 'Placas y adhesivos',
      description: 'Nuestras placas disuasorias advierten a los intrusos de que tu hogar está protegido por el sistema de seguridad más avanzado. Un elemento clave para evitar intentos de intrusión antes de que ocurran.',
      image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=400'
    },
    {
      id: 2,
      title: 'App Avanza Seguridad',
      description: 'Controla todo tu sistema desde la palma de tu mano. Arma y desarma la alarma, visualiza las cámaras en tiempo real y recibe notificaciones instantáneas de cualquier evento.',
      image: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80&w=400'
    },
    {
      id: 3,
      title: 'Panel de control',
      description: 'Con el panel de control puedes activar tu alarma, total o parcialmente, o activar una alerta SOS para obtener ayuda instantánea de nuestra Central Receptora de Alarmas. Desármala fácilmente con nuestras llaves inteligentes o con tu código personal.',
      image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=400'
    },
    {
      id: 4,
      title: 'Sensor de movimiento con cámara',
      description: 'Detecta cualquier movimiento no autorizado y captura imágenes en alta resolución para una verificación inmediata por parte de nuestros expertos. Funciona incluso en total oscuridad.',
      image: 'https://images.unsplash.com/photo-1590059132718-56c097888496?auto=format&fit=crop&q=80&w=400'
    },
    {
      id: 5,
      title: 'Detector de humo',
      description: 'Protección contra incendios 24/7. Detecta el humo en sus primeras etapas y activa una alerta inmediata, incluso si la alarma de intrusión está desactivada.',
      image: 'https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e?auto=format&fit=crop&q=80&w=400'
    },
    {
      id: 6,
      title: 'Detector de vibración y apertura',
      description: 'Protege puertas y ventanas. Detecta intentos de forzado mediante vibración o la apertura de cualquier acceso, activando la alarma antes de que el intruso entre.',
      image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=400'
    }
  ];

  // Set initial selected product
  useEffect(() => {
    if (!selectedProduct) {
      setSelectedProduct(products[0]);
    }
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-12 bg-gradient-to-b from-white to-blue-50/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[#10559B] font-bold tracking-widest uppercase text-xs mb-4 block">Equipamiento de Grado 2</span>
          <h2 className="text-4xl font-bold text-slate-900 mb-6 tracking-tight">Productos que incluye nuestro sistema de alarma</h2>
        </div>

        <div className="relative group px-4 md:px-0 mb-12">
          {/* Navigation Buttons */}
          <button 
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-4 z-10 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-400 hover:text-[#10559B] transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100"
          >
            <ArrowLeft size={18} />
          </button>
          <button 
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-4 z-10 w-10 h-10 md:w-12 md:h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-400 hover:text-[#10559B] transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100"
          >
            <ArrowRight size={18} />
          </button>

          {/* Carousel */}
          <div 
            ref={scrollRef}
            className="flex gap-4 md:gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory touch-pan-x"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {products.map((product) => (
              <motion.div
                key={product.id}
                whileHover={{ y: -5 }}
                onClick={() => setSelectedProduct(product)}
                className={`flex-shrink-0 w-[200px] md:w-48 bg-white rounded-2xl p-4 shadow-sm border transition-all cursor-pointer snap-start ${selectedProduct?.id === product.id ? 'border-[#10559B] ring-2 ring-blue-100 shadow-md' : 'border-slate-100 hover:shadow-lg'}`}
              >
                <div className="h-24 mb-4 flex items-center justify-center">
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="max-h-full max-w-full object-contain rounded-lg"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="font-bold text-slate-900 text-center leading-tight text-xs md:text-sm">{product.title}</h3>
              </motion.div>
            ))}
            <div className="flex-shrink-0 w-4 md:hidden"></div>
          </div>
        </div>

        {/* Persistent Detail View */}
        <AnimatePresence mode="wait">
          {selectedProduct && (
            <motion.div 
              key={selectedProduct.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-[2rem] shadow-xl border border-slate-100 overflow-hidden"
            >
              <div className="grid md:grid-cols-2">
                <div className="bg-slate-50 p-8 md:p-12 flex items-center justify-center order-1 md:order-2">
                  <img 
                    src={selectedProduct.image} 
                    alt={selectedProduct.title} 
                    className="max-w-full max-h-[200px] md:max-h-[300px] object-contain drop-shadow-2xl"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center order-2 md:order-1">
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 md:mb-6">{selectedProduct.title}</h2>
                  <p className="text-sm md:text-base text-slate-600 leading-relaxed mb-6 md:mb-8">
                    {selectedProduct.description}
                  </p>
                  <button 
                    onClick={onQuote}
                    className="bg-[#E57A28] text-white px-8 py-3 md:py-4 rounded-full font-bold shadow-lg shadow-orange-500/20 hover:scale-105 transition-all active:scale-95 text-sm md:text-base w-fit"
                  >
                    Pide presupuesto
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};


// --- Page Components ---

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "¿Cómo funciona el sistema de alarma?",
      answer: "Nuestro sistema utiliza sensores de última generación conectados 24/7 a nuestra Central Receptora de Alarmas. Ante cualquier salto, verificamos mediante imagen y audio para avisar a la policía en segundos."
    },
    {
      question: "¿Qué pasa si hay un corte de luz o internet?",
      answer: "Nuestras alarmas cuentan con baterías de respaldo y doble vía de comunicación (GSM y Ethernet/WiFi), lo que garantiza que el sistema siga funcionando y enviando señales incluso ante sabotajes o cortes de suministro."
    },
    {
      question: "¿Es compatible con mascotas?",
      answer: "Sí, disponemos de detectores volumétricos con tecnología 'Pet Immune' que ignoran el movimiento de animales de hasta 20-25kg, evitando falsas alarmas mientras protegen tu hogar."
    },
    {
      question: "¿Cuánto tiempo tarda la instalación?",
      answer: "La instalación estándar suele completarse en menos de 2-3 horas. Nuestros técnicos certificados realizan un estudio previo, instalan el equipo sin cables ni obras, y te enseñan a usar la App."
    },
    {
      question: "¿Puedo controlar la alarma desde mi móvil?",
      answer: "Totalmente. Con nuestra App Avanza Seguridad puedes armar/desarmar el sistema, ver cámaras en tiempo real, recibir notificaciones de eventos y gestionar usuarios desde cualquier lugar del mundo."
    }
  ];

  return (
    <section className="py-12 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">Preguntas Frecuentes</h2>
          <p className="text-slate-500">Todo lo que necesitas saber sobre tu seguridad</p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm transition-all">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-colors"
              >
                <span className="font-bold text-slate-900">{faq.question}</span>
                <div className={`transform transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`}>
                  <ChevronDown size={20} className="text-slate-400" />
                </div>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-50 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HomePage = ({ onQuote }: { onQuote: () => void }) => {
  const scrollToEquipment = () => {
    const element = document.getElementById('equipment');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero */}
      <section className="relative h-[85vh] md:h-[85vh] flex items-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/seed/security/1920/1080" 
            alt="Security Hub" 
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#10559B] via-[#10559B]/80 to-transparent"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-12 md:pt-0">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-blue-500/20 text-blue-400 text-xs font-bold tracking-widest uppercase mb-6 border border-blue-500/30">
              Seguridad Avanzada 24/7
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-8">
              Tu hogar bajo la <br/><span className="text-blue-400">guardia clínica.</span>
            </h1>
            <p className="text-slate-300 text-xl mb-10 leading-relaxed max-w-lg">
              Sistemas de seguridad inteligentes con respuesta inmediata ante intrusiones, ocupaciones y emergencias médicas.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={onQuote}
                className="bg-[#10559B] text-white px-8 py-4 rounded-full font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20"
              >
                Calcula tu precio
              </button>
              <button 
                onClick={scrollToEquipment}
                className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all flex items-center gap-2"
              >
                Ver Equipamiento <ArrowRight size={18} />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-blue-50/30">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="bg-white p-12 rounded-[2rem] border border-blue-100 shadow-xl shadow-blue-900/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full -mr-16 -mt-16"></div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-[#10559B]">
                <Timer size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Respuesta Rápida</h3>
                <p className="text-xs text-slate-500">Central Receptora Propia</p>
              </div>
            </div>
            <div className="text-6xl font-black text-[#10559B] mb-4">20 <span className="text-2xl font-bold text-slate-400">segundos</span></div>
            <p className="text-slate-600 leading-relaxed">
              Nuestro tiempo medio de respuesta es inferior a 20 segundos. Una vez detectada la intrusión, activamos el protocolo policial de inmediato.
            </p>
            <div className="mt-8 flex items-center gap-2 text-xs font-bold text-blue-600 uppercase tracking-widest">
              <CheckCircle2 size={14} /> Verificado por Policía
            </div>
          </div>
          <div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">Respondemos en menos de 20 segundos.</h2>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              La velocidad es el factor crítico en una intrusión. Por eso, Avanza Seguridad opera con la Central Receptora más avanzada del país.
            </p>
            <ul className="space-y-4">
              {['Aviso inmediato a la policía', 'Verificación por vídeo en tiempo real', 'Asistencia médica integrada'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center text-[#10559B]">
                    <CheckCircle2 size={12} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Security Simulator */}
      <SecuritySimulator />

      {/* Product Carousel */}
      <div id="equipment">
        <ProductCarousel onQuote={onQuote} />
      </div>

      {/* Smart Security Grid */}
      <section className="py-12 bg-gradient-to-b from-white to-blue-50/50">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Seguridad Inteligente en cada Rincón</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Nuestro sistema protege cada punto de entrada y cada estancia. Los sensores inteligentes detectan cualquier anomalía en tiempo real.
          </p>
        </div>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Alarma para Chalet', img: 'https://picsum.photos/seed/house/600/400', color: 'bg-blue-500' },
            { title: 'Alarmas para pisos', img: 'https://picsum.photos/seed/flat/600/400', color: 'bg-orange-500' },
            { title: 'Alarma para negocios', img: 'https://picsum.photos/seed/business/600/400', color: 'bg-indigo-500' }
          ].map((item, i) => (
            <div key={i} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-slate-100">
              <div className="h-48 overflow-hidden relative">
                <div className={`absolute inset-0 ${item.color} opacity-0 group-hover:opacity-20 transition-opacity z-10`}></div>
                <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-500 mb-4">Protección perimetral y detección de movimiento avanzada.</p>
                <button className="text-[#10559B] font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  Saber más <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-gradient-to-br from-[#10559B] via-[#10559B] to-[#0A3D70] rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-blue-900/40">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-500/10 rounded-full -ml-32 -mb-32 blur-3xl"></div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">La tranquilidad es un lujo que te puedes permitir.</h2>
            <p className="text-blue-100 text-lg mb-12 max-w-xl mx-auto">Únete a miles de familias que ya confían en el sistema de seguridad más avanzado. Sin cuotas ocultas.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button 
                onClick={onQuote}
                className="bg-[#E57A28] text-white px-10 py-5 rounded-full font-bold text-lg shadow-xl shadow-orange-500/30 hover:scale-105 transition-all"
              >
                Pide presupuesto personalizado
              </button>
              <div className="flex items-center justify-center gap-2 text-white font-bold">
                <Phone size={20} /> 900 123 456 <span className="text-xs font-normal opacity-60 ml-2">Atención 24h</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const AppShowcase = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  
  const features = [
    {
      title: "SOS para emergencias",
      description: "Pulsa el botón SOS y recibiremos la señal junto a tu ubicación exacta para enviarte la ayuda que necesites.",
      icon: <AlertCircle className="text-red-500" />,
      image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80&w=400"
    },
    {
      title: "Ve y escucha lo que ocurre en directo",
      description: "Podrás consultar imágenes, audio y vídeo en directo y saber qué pasa mientras estás fuera.",
      icon: <Eye className="text-blue-500" />,
      image: "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?auto=format&fit=crop&q=80&w=400"
    },
    {
      title: "Control total de tu alarma",
      description: "Arma y desarma tu sistema desde cualquier lugar, gestiona usuarios y recibe notificaciones en tiempo real.",
      icon: <Smartphone className="text-green-500" />,
      image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80&w=400"
    }
  ];

  return (
    <section className="py-12 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">La protección de tu hogar, en tu móvil</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            La app Avanza Seguridad te permite controlar fácilmente tu alarma con cerradura inteligente, recibir notificaciones en tiempo real y acceder a las cámaras desde cualquier lugar.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-10 lg:gap-20">
          {/* Phone Mockup */}
          <div className="relative w-full max-w-[200px] sm:max-w-[220px] md:max-w-[260px] lg:max-w-[300px] aspect-[9/19] bg-slate-900 rounded-[2.5rem] md:rounded-[3rem] border-[6px] md:border-[8px] border-slate-800 shadow-2xl overflow-hidden flex-shrink-0">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 md:w-24 lg:w-32 h-3 md:h-4 lg:h-6 bg-slate-800 rounded-b-2xl z-20"></div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFeature}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0"
              >
                <img 
                  src={features[activeFeature].image} 
                  alt={features[activeFeature].title}
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 md:bottom-8 lg:bottom-12 left-4 md:left-5 lg:left-6 right-4 md:right-5 lg:right-6 text-white">
                  <div className="w-8 h-8 md:w-10 lg:w-12 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center mb-2 md:mb-3 lg:mb-4">
                    {features[activeFeature].icon}
                  </div>
                  <h4 className="text-base md:text-lg lg:text-xl font-bold mb-1 lg:mb-2">{features[activeFeature].title}</h4>
                  <p className="text-xs md:text-sm lg:text-base text-slate-300">{features[activeFeature].description}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Features List */}
          <div className="flex flex-col gap-3 md:gap-4 w-full max-w-md">
            {features.map((feature, i) => (
              <motion.button
                key={i}
                onClick={() => setActiveFeature(i)}
                whileHover={{ x: 5 }}
                className={`p-4 md:p-5 rounded-2xl md:rounded-3xl border-2 transition-all text-left flex gap-3 md:gap-4 ${
                  activeFeature === i 
                    ? 'border-[#10559B] bg-blue-50/50 shadow-lg' 
                    : 'border-slate-100 bg-white hover:border-slate-200'
                }`}
              >
                <div className={`w-8 h-8 md:w-10 md:h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  activeFeature === i ? 'bg-[#10559B] text-white' : 'bg-slate-50 text-slate-400'
                }`}>
                  {React.cloneElement(feature.icon as React.ReactElement, { size: 18 })}
                </div>
                <div>
                  <h3 className={`font-bold mb-0.5 text-sm md:text-base ${activeFeature === i ? 'text-[#10559B]' : 'text-slate-900'}`}>
                    {feature.title}
                  </h3>
                  <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-12">
          {features.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveFeature(i)}
              className={`h-2 rounded-full transition-all ${
                activeFeature === i ? 'w-8 bg-[#10559B]' : 'w-2 bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const GoogleReviews = () => {
  const reviews = [
    {
      name: "María del Dolor",
      date: "11 septiembre",
      rating: 5,
      text: "Mi experiencia es buena porque enseguida atienden cualquier duda o problema que tengas. Muy profesionales.",
      avatar: "M"
    },
    {
      name: "Maria",
      date: "11 septiembre",
      rating: 5,
      text: "Me siento más segura tanto cuando estoy fuera como cuando estoy dentro de casa. El sistema es muy intuitivo.",
      avatar: "M"
    },
    {
      name: "Teresa Hontalba",
      date: "10 septiembre",
      rating: 5,
      text: "Detectaron inmediatamente una anomalía y me avisaron al momento. La atención telefónica fue excelente.",
      avatar: "T"
    },
    {
      name: "José Manuel Bell...",
      date: "10 septiembre",
      rating: 5,
      text: "La familia y la vivienda nos sentimos protegidos, además el trato personal es inmejorable.",
      avatar: "J"
    },
    {
      name: "Ricardo",
      date: "10 septiembre",
      rating: 5,
      text: "Afortunadamente no he tenido necesidad de los servicios de emergencia, pero la instalación fue impecable.",
      avatar: "R"
    }
  ];

  return (
    <section className="py-12 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12 md:mb-16">
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Opiniones de nuestros clientes</h2>
            <p className="text-slate-600 max-w-2xl">
              Más de 30 años de experiencia y una cartera de miles de clientes en España avalan el liderazgo de Avanza Seguridad.
            </p>
          </div>
          <div className="flex items-center gap-4 bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-sm border border-slate-100 w-full md:w-auto justify-center">
            <div className="flex items-center gap-1 text-yellow-400">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" />)}
            </div>
            <div className="text-right">
              <div className="text-xl md:text-2xl font-black text-slate-900">4.8/5</div>
              <div className="text-xs md:text-sm font-bold text-slate-500 uppercase tracking-widest">Google Reviews</div>
            </div>
            <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center border border-slate-100">
              <img src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png" alt="Google" className="w-6 md:w-8 h-auto" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-xl transition-all"
            >
              <div className="flex items-center gap-1 text-yellow-400 mb-4">
                {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-slate-700 leading-relaxed mb-6 italic">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-100 text-[#10559B] rounded-full flex items-center justify-center font-bold">
                  {review.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{review.name}</h4>
                  <p className="text-sm text-slate-500">{review.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-sm text-slate-400">
            Valoración de <span className="font-bold text-slate-900">4.8 sobre 5</span> en base a <span className="font-bold text-slate-900 underline">más de 10.000 opiniones</span>. Nuestras opiniones preferidas.
          </p>
        </div>
      </div>
    </section>
  );
};

const ServicesPage = ({ onQuote, setCurrentPage }: { onQuote: () => void, setCurrentPage: (p: Page) => void }) => {
  return (
    <div id="services" className="pt-12 animate-in fade-in duration-700">
      <div className="bg-gradient-to-b from-blue-50 to-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 bg-blue-100 text-[#10559B] rounded-full text-xs font-bold tracking-widest uppercase mb-6">Nuestros Servicios</span>
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">Protección de <br/><span className="text-[#10559B]">Grado Clínico</span></h1>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
              Diseñamos soluciones de seguridad personalizadas utilizando la tecnología más avanzada del mercado para garantizar su tranquilidad.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {[
              { icon: <ShieldCheck className="text-blue-600" />, title: 'Monitorización 24/7', desc: 'Vigilancia ininterrumpida por especialistas certificados en protocolos de alta criticidad.' },
              { icon: <Timer className="text-orange-600" />, title: 'Respuesta en <20s', desc: 'Velocidad de reacción líder en la industria. Cada segundo cuenta cuando se trata de su tranquilidad.' },
              { icon: <Cpu className="text-blue-600" />, title: 'Tecnología de Vanguardia', desc: 'Sistemas biométricos y detección de intrusión con inteligencia artificial predictiva.' }
            ].map((item, i) => (
              <div key={i} className="p-8 bg-white rounded-3xl shadow-xl shadow-blue-900/5 border border-slate-100 hover:shadow-2xl transition-all">
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 mb-12">
          {/* Comparison Table */}
          <div className="text-center mb-16">
            <span className="text-[#10559B] font-bold tracking-widest uppercase text-xs mb-4 block">Tarifas Transparentes</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Compara nuestros planes</h2>
            <p className="text-slate-600">Elige la protección que mejor se adapte a tus necesidades, con fibra incluida.</p>
          </div>

          <div className="space-y-8 md:hidden">
            {[
              { 
                name: 'Alarma Estándar', 
                price: '15,00 €', 
                button: 'Elegir Estándar',
                highlight: false,
                features: [
                  { name: 'Central de Alarma Inteligente', val: true },
                  { name: 'App Móvil Avanzada', val: true },
                  { name: 'Placa Disuasoria Exterior', val: true },
                  { name: 'Detector de Presencia', val: true },
                  { name: 'Sistema Anti-Inhibición', val: true },
                  { name: 'Teclado de Control', val: 'LED' },
                  { name: 'Llaveros TAG inteligentes', val: false },
                  { name: 'Monitorización Prioritaria', val: false },
                  { name: 'Cámaras con IA y Reconocimiento', val: false },
                  { name: 'Respuesta en <20 segundos', val: true },
                ]
              },
              { 
                name: 'Alarma Premium', 
                price: '20,00 €', 
                button: 'Elegir Premium',
                highlight: true,
                features: [
                  { name: 'Central de Alarma Inteligente', val: true },
                  { name: 'App Móvil Avanzada', val: true },
                  { name: 'Placa Disuasoria Exterior', val: true },
                  { name: 'Detector de Presencia', val: true },
                  { name: 'Sistema Anti-Inhibición', val: true },
                  { name: 'Teclado de Control', val: 'LCD Avanzado' },
                  { name: 'Llaveros TAG inteligentes', val: '3 unidades' },
                  { name: 'Monitorización Prioritaria', val: true },
                  { name: 'Cámaras con IA y Reconocimiento', val: true },
                  { name: 'Respuesta en <20 segundos', val: true },
                ]
              }
            ].map((plan, i) => (
              <div key={i} className={`bg-white rounded-[2rem] p-8 border-2 transition-all ${plan.highlight ? 'border-[#E57A28] shadow-xl shadow-orange-500/10 relative' : 'border-slate-100 shadow-lg'}`}>
                {plan.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#E57A28] text-white text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest">Mejor Opción</div>
                )}
                <div className="text-center mb-8">
                  <h3 className="text-[#10559B] font-bold text-xl mb-2">{plan.name}</h3>
                  <div className="text-slate-900 font-black text-4xl">{plan.price}<span className="text-sm font-normal text-slate-400">/mes</span></div>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feat, j) => (
                    <li key={j} className="flex items-center justify-between text-sm">
                      <span className="text-slate-500">{feat.name}</span>
                      <span className="font-bold">
                        {typeof feat.val === 'boolean' ? (
                          feat.val ? <CheckCircle2 className={plan.highlight ? 'text-[#E57A28]' : 'text-[#10559B]'} size={18} /> : <X className="text-slate-200" size={18} />
                        ) : (
                          <span className={plan.highlight ? 'text-[#E57A28]' : 'text-slate-900'}>{feat.val}</span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => setCurrentPage('alarms')}
                  className={`w-full py-4 rounded-2xl font-bold transition-all ${plan.highlight ? 'bg-[#E57A28] text-white shadow-lg shadow-orange-500/20' : 'border-2 border-[#10559B] text-[#10559B]'}`}
                >
                  {plan.button}
                </button>
              </div>
            ))}
          </div>

          <div className="hidden md:block bg-white rounded-[2.5rem] border border-slate-200 shadow-2xl shadow-blue-900/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/50">
                    <th className="py-10 px-8 text-left text-slate-500 font-bold uppercase text-xs tracking-widest w-1/3">Características</th>
                    <th className="py-10 px-8 text-center w-1/3">
                      <div className="text-[#10559B] font-bold text-lg mb-1">Alarma Estándar</div>
                      <div className="text-slate-900 font-black text-3xl">15,00 €<span className="text-sm font-normal text-slate-400">/mes</span></div>
                    </th>
                    <th className="py-10 px-8 text-center w-1/3 bg-blue-50/80 relative">
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-[#E57A28] text-white text-xs font-black px-4 py-1.5 rounded-b-xl uppercase tracking-widest shadow-lg">Mejor Opción</div>
                      <div className="text-[#10559B] font-bold text-lg mb-1">Alarma Premium</div>
                      <div className="text-slate-900 font-black text-3xl">20,00 €<span className="text-sm font-normal text-slate-400">/mes</span></div>
                    </th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {[
                    { name: 'Central de Alarma Inteligente', std: true, pre: true },
                    { name: 'App Móvil Avanzada', std: true, pre: true },
                    { name: 'Placa Disuasoria Exterior', std: true, pre: true },
                    { name: 'Detector de Presencia', std: true, pre: true },
                    { name: 'Sistema Anti-Inhibición', std: true, pre: true },
                    { name: 'Teclado de Control', std: 'LED', pre: 'LCD Avanzado' },
                    { name: 'Llaveros TAG inteligentes', std: false, pre: '3 unidades' },
                    { name: 'Monitorización Prioritaria', std: false, pre: true },
                    { name: 'Cámaras con IA y Reconocimiento', std: false, pre: true },
                    { name: 'Respuesta en <20 segundos', std: true, pre: true },
                  ].map((row, i) => (
                    <tr key={i} className={`border-b border-slate-50 hover:bg-slate-50/50 transition-colors ${i % 2 === 0 ? 'bg-white' : 'bg-slate-50/20'}`}>
                      <td className="py-5 px-8 font-medium text-slate-700">{row.name}</td>
                      <td className="py-5 px-8 text-center">
                        {typeof row.std === 'boolean' ? (
                          row.std ? <CheckCircle2 className="mx-auto text-[#10559B]" size={20} /> : <X className="mx-auto text-slate-200" size={20} />
                        ) : (
                          <span className="text-slate-600 font-bold">{row.std}</span>
                        )}
                      </td>
                      <td className="py-5 px-8 text-center bg-blue-50/30">
                        {typeof row.pre === 'boolean' ? (
                          row.pre ? <CheckCircle2 className="mx-auto text-[#E57A28]" size={20} /> : <X className="mx-auto text-slate-200" size={20} />
                        ) : (
                          <span className="text-[#E57A28] font-bold">{row.pre}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                  <tr>
                    <td className="py-10 px-8"></td>
                    <td className="py-10 px-8 text-center">
                      <button 
                        onClick={() => setCurrentPage('alarms')}
                        className="w-full py-4 rounded-xl border-2 border-[#10559B] text-[#10559B] font-bold text-sm hover:bg-[#10559B] hover:text-white transition-all"
                      >
                        Elegir Estándar
                      </button>
                    </td>
                    <td className="py-10 px-8 text-center bg-blue-50/30">
                      <button 
                        onClick={() => setCurrentPage('alarms')}
                        className="w-full py-4 rounded-xl bg-[#E57A28] text-white font-bold text-sm hover:bg-orange-600 transition-all shadow-xl shadow-orange-500/20"
                      >
                        Elegir Premium
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mb-12">
        {/* 3D Floor Plan Section (Moved from AlarmsPage) */}
        <div className="bg-white rounded-[2.5rem] p-8 md:p-16 shadow-sm border border-slate-100 mb-12 overflow-hidden">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Cada rincón de tu hogar protegido</h2>
            <p className="text-slate-500 font-medium">con nuestro sistema de alarma inteligente</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200" 
                alt="3D Floor Plan" 
                className="w-full h-auto rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              {/* Decorative Icons overlaying the image to simulate the 3D plan markers */}
              <div className="absolute top-1/4 left-1/4 w-8 h-8 bg-[#003D4C] text-white rounded-full flex items-center justify-center shadow-lg animate-pulse">
                <Shield size={16} />
              </div>
              <div className="absolute top-1/3 right-1/4 w-8 h-8 bg-[#E57A28] text-white rounded-full flex items-center justify-center shadow-lg animate-pulse delay-75">
                <Video size={16} />
              </div>
              <div className="absolute bottom-1/3 left-1/3 w-8 h-8 bg-[#98FFD9] text-[#003D4C] rounded-full flex items-center justify-center shadow-lg animate-pulse delay-150">
                <Zap size={16} />
              </div>
            </div>
            <div className="space-y-8">
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <h4 className="text-[#003D4C] font-bold mb-2 flex items-center gap-2">
                  <Layout size={20} /> Placa
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  El distintivo de exteriores de MyBox indica que su hogar está protegido con un sistema de alarma con aviso a Policía.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  { icon: <Smartphone size={20} />, title: 'App MyVerisure', desc: 'Para controlar tu alarma inteligente en cualquier momento.' },
                  { icon: <Signal size={20} />, title: 'Tarjeta SIM', desc: 'Para mantener la conexión permanente con la central.' },
                  { icon: <ShieldAlert size={20} />, title: 'Detección de inhibición', desc: 'Alerta inmediata ante intentos de sabotaje.' },
                  { icon: <Settings size={20} />, title: 'Mantenimiento remoto', desc: 'Supervisión constante y actualizaciones del sistema.' },
                  { icon: <Zap size={20} />, title: 'Servicio Multivía', desc: 'Máxima seguridad en los canales de comunicación.' },
                  { icon: <Activity size={20} />, title: 'Tecnología Crash Signal', desc: 'Supervisión de señales con retardo para aviso urgente.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="text-[#003D4C] flex-shrink-0">{item.icon}</div>
                    <div>
                      <h5 className="text-sm font-bold text-slate-900 mb-1">{item.title}</h5>
                      <p className="text-xs text-slate-500 leading-tight">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button 
                onClick={onQuote}
                className="w-full bg-black text-white py-4 rounded-full font-bold hover:bg-slate-900 transition-all"
              >
                Me interesa
              </button>
            </div>
          </div>
        </div>
      </div>

      <AppShowcase />
      
      <GoogleReviews />

      <FAQSection />
    </div>
  );
};


const AlarmsPage = ({ onQuote }: { onQuote: () => void }) => {
  const [activePlan, setActivePlan] = useState<'standard' | 'premium'>('premium');
  const [surveyStep, setSurveyStep] = useState(0); // 0: selection, 1: details, 2: success
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [surveyData, setSurveyData] = useState({ zipCode: '', phone: '' });
  const [surveyErrors, setSurveyErrors] = useState<Record<string, string>>({});
  const [isSurveySubmitting, setIsSurveySubmitting] = useState(false);
  const [expandedExtra, setExpandedExtra] = useState<number | null>(null);

  const handleSurveyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSurveyData(prev => ({ ...prev, [name]: value }));
    if (surveyErrors[name]) {
      setSurveyErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateSurvey = () => {
    const newErrors: Record<string, string> = {};
    if (!surveyData.zipCode.trim()) newErrors.zipCode = 'Obligatorio';
    else if (!/^\d{5}$/.test(surveyData.zipCode)) newErrors.zipCode = '5 dígitos';
    
    if (!surveyData.phone.trim()) newErrors.phone = 'Obligatorio';
    else if (!/^[6789]\d{8}$/.test(surveyData.phone)) newErrors.phone = '9 dígitos';
    
    return newErrors;
  };

  const handleSurveySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateSurvey();
    if (Object.keys(errors).length === 0) {
      setIsSurveySubmitting(true);
      setTimeout(() => {
        setIsSurveySubmitting(false);
        setSurveyStep(2);
      }, 1500);
    } else {
      setSurveyErrors(errors);
    }
  };

  const plans = {
    standard: {
      title: 'MyBox Alarma PreSense™ Hogar',
      desc: 'Nuestra alarma de última generación para hogares que buscan protección básica pero robusta con respuesta inmediata.',
      image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800',
      price: '15,00 €',
      features: [
        'Panel de control',
        '2 llaves inteligentes',
        '1 fotodetector',
        'Detector de apertura de puertas y ventanas con vibración',
        'Unidad central',
        'Placas disuasorias',
        'App MyVerisure',
        'Anti-inhibición, Control medioambiental y Botón SOS',
      ]
    },
    premium: {
      title: 'MyBox Alarma PreSense™ Hogar Premium',
      desc: 'MyBox Alarma PreSense™ Hogar Premium de Securitas Direct incorpora la última y más innovadora tecnología, un servicio de 24 horas. Protege tu hogar con el mismo precio mensual durante 4 años.',
      image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800',
      price: '20,00 €',
      features: [
        'Panel de control',
        '4 llaves inteligentes',
        '2 fotodetectores',
        'Detector de apertura de puertas y ventanas con vibración',
        'Unidad central',
        'Placas disuasorias',
        'App MyVerisure',
        'Cerradura Inteligente',
        'Anti-inhibición, Control medioambiental y Botón SOS',
        'Mando a distancia',
      ]
    }
  };

  const extras = [
    { title: 'Detector de apertura y vibración para puertas y ventanas + Fotovideodetector', desc: 'Detecta intrusos antes de que entren gracias a su sensor de vibración. Incluye cámara para verificar visualmente cualquier incidencia.', img: 'https://images.unsplash.com/photo-1590059132718-56c097888496?auto=format&fit=crop&q=80&w=400' },
    { title: 'Cámara Arlo Interior', desc: 'Vigila el interior de tu hogar en tiempo real con resolución HD, visión nocturna y audio bidireccional desde tu smartphone.', img: 'https://images.unsplash.com/photo-1551816230-ef5deaed4a26?auto=format&fit=crop&q=80&w=400' },
    { title: 'ZeroVision', desc: 'Genera una situación de visibilidad cero en la estancia protegida mediante una densa niebla, impidiendo la visión al intruso en segundos.', img: 'https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e?auto=format&fit=crop&q=80&w=400' },
    { title: 'Detector perimetral', desc: 'Protege el exterior de tu vivienda. Detecta el movimiento antes de que el intruso llegue a la fachada, activando la alarma de forma anticipada.', img: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=400' },
  ];

  return (
    <div className="bg-[#F8F9FA] min-h-screen animate-in fade-in duration-700">
      {/* New Hero Section */}
      <div className="relative bg-gradient-to-br from-[#10559B] via-[#0D447A] to-[#082E54] pt-16 pb-12 md:pt-20 md:pb-16 overflow-hidden">
        {/* Geometric Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[80%] h-[80%] border-[40px] border-white rounded-full"></div>
          <div className="absolute bottom-[-20%] right-[10%] w-[60%] h-[60%] border-[20px] border-white rotate-45"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <span className="inline-block px-4 py-1.5 bg-[#E57A28] text-white rounded-lg text-xs font-black uppercase tracking-widest mb-8 shadow-lg shadow-orange-500/20">
                Avanza Seguridad
              </span>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-[1.1] mb-8 tracking-tight">
                Tu tranquilidad <br/>es nuestra <br/>prioridad.
              </h1>
              <p className="text-lg md:text-xl text-blue-100/80 mb-4 max-w-lg font-medium leading-relaxed">
                Protección inteligente para tu hogar o negocio con tecnología de vanguardia.
              </p>
              <p className="text-2xl md:text-3xl font-bold mb-10 text-white">
                Alarmas desde 15€/mes
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={onQuote}
                  className="bg-[#E57A28] text-white px-8 py-4 rounded-xl font-bold shadow-xl shadow-orange-500/30 hover:scale-105 transition-all active:scale-95"
                >
                  Solicitar estudio
                </button>
                <button 
                  className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all flex items-center gap-2"
                >
                  <Phone size={18} /> Llamar
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10 transform lg:rotate-[-5deg] hover:rotate-0 transition-transform duration-700">
                <img 
                  src="https://images.unsplash.com/photo-1556656793-062ff9878258?auto=format&fit=crop&q=80&w=800" 
                  alt="App Control" 
                  className="w-full max-w-[500px] mx-auto rounded-[3rem] shadow-2xl border-8 border-slate-900/50"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* Floating Active Protection Card */}
              <motion.div 
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="absolute bottom-10 left-[-10%] md:left-[-5%] z-20 bg-white p-5 rounded-2xl shadow-2xl border border-slate-100 flex items-center gap-4 max-w-[240px]"
              >
                <div className="w-10 h-10 bg-green-50 text-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <p className="text-xs font-black text-slate-900 leading-tight">Protección Activa</p>
                  <p className="text-xs text-slate-500">Conexión 24/7 con CRA</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Technology that protects you section */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">Tecnología que te protege</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Equipamiento de alta seguridad diseñado para detectar cualquier intrusión antes de que ocurra.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Layout className="text-blue-600" />, title: 'Panel Central', desc: 'El cerebro de la seguridad. Cifrado de grado militar con doble vía de comunicación.' },
              { icon: <Activity className="text-blue-600" />, title: 'Detector de movimiento', desc: 'Tecnología infrarroja avanzada. Ignora mascotas y detecta intrusos al instante.' },
              { icon: <Smartphone className="text-blue-600" />, title: 'Contacto magnético', desc: 'Protección invisible para puertas y ventanas. Activa la alarma al menor intento de apertura.' },
              { icon: <Bell className="text-blue-600" />, title: 'Sirena disuasoria', desc: 'Alta potencia sonora y lumínica. El primer anillo de defensa contra cualquier intruso.' },
            ].map((item, i) => (
              <div key={i} className="bg-[#F8F9FA] p-8 rounded-3xl border border-slate-100 hover:shadow-xl transition-all group">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-12">
        {/* Plan Selector & Hero Card (Modified to be a secondary section) */}
        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-slate-100 mb-12">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Nuestros Planes MyBox</h2>
            <p className="text-slate-500">Elige la configuración que mejor se adapte a ti</p>
          </div>
          <div className="flex justify-center mb-12">
            <div className="bg-[#EBEBEB] p-1.5 rounded-full flex gap-1">
              <button 
                onClick={() => setActivePlan('standard')}
                className={`px-6 md:px-8 py-3 rounded-full font-bold text-sm transition-all ${activePlan === 'standard' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                MyBox Alarma PreSense™ Hogar
              </button>
              <button 
                onClick={() => setActivePlan('premium')}
                className={`px-6 md:px-8 py-3 rounded-full font-bold text-sm transition-all ${activePlan === 'premium' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                MyBox Alarma PreSense™ Hogar Premium
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="bg-[#F8F8F8] rounded-3xl p-8 flex items-center justify-center">
              <img 
                src={plans[activePlan].image} 
                alt={plans[activePlan].title} 
                className="w-full h-auto object-contain drop-shadow-xl"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 leading-tight">{plans[activePlan].title}</h2>
              <p className="text-slate-600 leading-relaxed mb-8 text-lg">
                {plans[activePlan].desc}
              </p>
              <button 
                onClick={onQuote}
                className="bg-[#003D4C] text-white px-10 py-4 rounded-full font-bold shadow-lg hover:bg-[#002D38] transition-all active:scale-95"
              >
                Ir al producto
              </button>
            </div>
          </div>

          {/* Features List */}
          <div className="border-t border-slate-100 pt-12">
            <h3 className="text-lg font-bold text-slate-900 mb-8">¿Qué incluye {plans[activePlan].title}?</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-6 gap-x-8">
              {plans[activePlan].features.map((feat, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${i < 5 ? 'bg-[#003D4C] text-white' : 'bg-[#98FFD9] text-[#003D4C]'}`}>
                    <CheckCircle2 size={14} />
                  </div>
                  <span className="text-xs font-bold text-slate-700 leading-tight">{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Product Carousel Section (Moved from ServicesPage) */}
        <ProductCarousel onQuote={onQuote} />

        {/* Video Tech Section */}
        <div className="bg-white rounded-[2.5rem] p-8 md:p-16 shadow-sm border border-slate-100 mb-12">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Descubre como la tecnología de vídeo inteligente</h2>
            <p className="text-slate-500 font-medium">te protege estés dónde estés</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid sm:grid-cols-2 gap-8">
                {[
                  { icon: <Video size={20} />, title: 'Visualización multicámara', desc: 'Acceso total desde la app.' },
                  { icon: <Maximize size={20} />, title: 'Guardia perimetral', desc: 'Protección exterior avanzada.' },
                  { icon: <Settings size={20} />, title: 'Reglas y alertas', desc: 'Vídeo personalizado según tus necesidades.' },
                  { icon: <Mic size={20} />, title: 'Conversaciones bidireccionales', desc: 'Habla y escucha a través de la cámara.' },
                  { icon: <ShieldCheck size={20} />, title: 'Verificación de salto', desc: 'Confirmación visual inmediata.' },
                  { icon: <Eye size={20} />, title: 'Zonas de privacidad HD', desc: 'Protección de áreas sensibles.' },
                  { icon: <Shield size={20} />, title: 'Protección perimetral', desc: 'Detección antes de la intrusión.' },
                  { icon: <History size={20} />, title: 'Grabación continua', desc: 'No te pierdas ni un segundo.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="text-[#003D4C] flex-shrink-0">{item.icon}</div>
                    <div>
                      <h5 className="text-sm font-bold text-slate-900 mb-1">{item.title}</h5>
                      <p className="text-xs text-slate-500 leading-tight">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 relative">
              <img 
                src="https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=1200" 
                alt="Video Tech" 
                className="w-full h-auto rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -left-8 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 max-w-[200px]">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
                  <span className="text-xs font-bold text-slate-900 uppercase">En directo</span>
                </div>
                <p className="text-xs text-slate-500">La cámara del salón detectó personas y grabó un clip</p>
              </div>
            </div>
          </div>
        </div>

        {/* Extras Section */}
        <div className="mb-12">
          <h3 className="text-xl font-bold text-slate-900 mb-8">¿Quieres un extra en protección? ¡Aquí lo tienes!</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {extras.map((extra, i) => (
              <div 
                key={i} 
                className={`bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer group ${expandedExtra === i ? 'ring-2 ring-[#003D4C]/20' : ''}`}
                onClick={() => setExpandedExtra(expandedExtra === i ? null : i)}
              >
                <div className="flex items-center gap-6">
                  <button className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${expandedExtra === i ? 'bg-[#003D4C] text-white' : 'bg-[#F5F5F5] text-slate-400 group-hover:bg-[#003D4C] group-hover:text-white'}`}>
                    <Plus size={24} className={`transition-transform duration-300 ${expandedExtra === i ? 'rotate-45' : ''}`} />
                  </button>
                  <div className="flex-grow">
                    <h4 className="text-sm font-bold text-slate-900">{extra.title}</h4>
                  </div>
                  <div className="w-24 h-16 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={extra.img} alt={extra.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                </div>
                <div className={`grid transition-all duration-300 ease-in-out ${expandedExtra === i ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0'}`}>
                  <div className="overflow-hidden">
                    <p className="text-sm text-slate-500 pl-16 pr-4">{extra.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison Table Section removed as requested */}

        {/* Protection Type Selector Section */}
        <div className="bg-white rounded-[2.5rem] p-8 md:p-16 shadow-sm border border-slate-100 mb-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              {surveyStep === 0 && (
                <>
                  <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12 leading-tight">¿Qué deseas proteger?</h2>
                  <div className="space-y-4 mb-12">
                    {[
                      { title: 'Piso / Apartamento', icon: <Home size={20} /> },
                      { title: 'Chalet / Urbanización', icon: <Home size={20} /> },
                      { title: 'Casa / Zona aislada', icon: <Home size={20} /> },
                      { title: 'Negocio', icon: <Users size={20} /> },
                    ].map((item, i) => (
                      <button 
                        key={i}
                        onClick={() => {
                          setSelectedType(item.title);
                          setSurveyStep(1);
                        }}
                        className="w-full flex items-center justify-between p-6 rounded-2xl border border-slate-200 hover:border-[#003D4C] hover:bg-slate-50 transition-all group"
                      >
                        <span className="font-bold text-slate-700 group-hover:text-[#003D4C]">{item.title}</span>
                        <div className="text-slate-400 group-hover:text-[#003D4C]">{item.icon}</div>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {surveyStep === 1 && (
                <div className="animate-in slide-in-from-right duration-500">
                  <button 
                    onClick={() => setSurveyStep(0)}
                    className="flex items-center gap-2 text-slate-400 font-bold hover:text-[#003D4C] transition-colors mb-6"
                  >
                    <ArrowLeft size={16} /> Volver
                  </button>
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">Estás protegiendo:</h2>
                  <p className="text-[#003D4C] font-bold text-xl mb-8 flex items-center gap-2">
                    <CheckCircle2 size={24} /> {selectedType}
                  </p>
                  <form onSubmit={handleSurveySubmit} className="space-y-6 mb-12">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="zipCode" className="text-xs font-bold text-slate-600 uppercase tracking-widest ml-1">C. Postal</label>
                        <input 
                          id="zipCode"
                          type="text" 
                          name="zipCode"
                          value={surveyData.zipCode}
                          onChange={handleSurveyChange}
                          className={`w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500/20 transition-all ${surveyErrors.zipCode ? 'ring-2 ring-red-500/50' : ''}`} 
                          placeholder="28001" 
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="phone" className="text-xs font-bold text-slate-600 uppercase tracking-widest ml-1">Teléfono</label>
                        <input 
                          id="phone"
                          type="tel" 
                          name="phone"
                          value={surveyData.phone}
                          onChange={handleSurveyChange}
                          className={`w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500/20 transition-all ${surveyErrors.phone ? 'ring-2 ring-red-500/50' : ''}`} 
                          placeholder="600000000" 
                        />
                      </div>
                    </div>
                    <button 
                      type="submit"
                      disabled={isSurveySubmitting}
                      className="w-full bg-[#E57A28] text-white py-4 rounded-xl font-bold shadow-lg shadow-orange-500/20 hover:scale-[1.02] transition-all active:scale-95 disabled:opacity-50"
                    >
                      {isSurveySubmitting ? 'Enviando...' : 'Solicitar estudio gratuito'}
                    </button>
                  </form>
                </div>
              )}

              {surveyStep === 2 && (
                <div className="text-center py-12 animate-in zoom-in duration-500">
                  <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={40} />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">¡Solicitud recibida!</h2>
                  <p className="text-slate-600 mb-8">
                    Un experto te contactará en breve para realizar tu estudio de seguridad personalizado para tu <strong>{selectedType}</strong>.
                  </p>
                  <button 
                    onClick={() => setSurveyStep(0)}
                    className="text-[#003D4C] font-bold hover:underline"
                  >
                    Solicitar otro estudio
                  </button>
                </div>
              )}

              <p className="text-sm text-slate-500 leading-relaxed italic mb-8">
                Sabías qué en Sector Alarm llevamos 30 años protegiendo a cerca de 700.000 clientes en toda Europa.
              </p>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-sm font-bold text-slate-900">Excelente</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <div key={s} className="w-5 h-5 bg-[#00B67A] text-white flex items-center justify-center rounded-sm">
                      <Star size={12} fill="currentColor" />
                    </div>
                  ))}
                </div>
                <span className="text-xs text-slate-500 underline cursor-pointer">9982 opiniones en Trustpilot</span>
              </div>
              <p className="text-xs text-slate-400">
                Aquí puedes ver cómo <span className="text-red-500 underline cursor-pointer">tratamos tus datos personales</span>.
              </p>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1200" 
                alt="Family Protection" 
                className="w-full h-auto rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>

      <FAQSection />
    </div>
  );
};

const MobileAppPage = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative bg-[#10559B] pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-400/10 skew-x-12 translate-x-1/4"></div>
          <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-white/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-8">
                Tu seguridad, <br/>en la palma <br/><span className="text-blue-300 text-4xl md:text-6xl">de tu mano</span>
              </h1>
              <p className="text-xl text-blue-100 leading-relaxed mb-10 max-w-lg">
                Descubre cómo la App de Avanza Seguridad transforma tu smartphone en el centro de control total de tu hogar o negocio.
              </p>
              <div className="flex flex-wrap gap-6">
                <div className="flex flex-col gap-2">
                  <button className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:scale-105 transition-all shadow-xl">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Apple_logo_black.svg" className="w-5 h-5" alt="Apple" />
                    App Store
                  </button>
                </div>
                <div className="flex flex-col gap-2">
                  <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:scale-105 transition-all shadow-xl">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/d/d7/Google_Play_Store_badge_EN.svg" className="w-24" alt="Google Play" />
                  </button>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative hidden lg:block"
            >
              <div className="relative z-10 w-72 mx-auto aspect-[9/19] bg-slate-900 rounded-[3rem] border-[8px] border-slate-800 shadow-2xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80&w=400" 
                  alt="App Interface" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-500/20 rounded-full blur-2xl animate-pulse"></div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-400/20 rounded-full blur-2xl animate-pulse"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Grid Section (Image 1) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">¿Para qué sirve la aplicación <br/>Avanza Seguridad?</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">
              Conoce todos los beneficios que ofrece nuestra app y utilízalo en el dispositivo que prefieras (en tu ordenador, móvil o tablet).
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Lock className="text-red-500" />, title: 'Conecta y desconecta tu alarma, estés donde estés' },
              { icon: <Eye className="text-slate-400" />, title: 'Ve y escucha lo que ocurre en tu hogar o negocio' },
              { icon: <Bell className="text-red-500" />, title: 'Recibe notificaciones y avisos en tiempo real' },
              { icon: <Users className="text-slate-400" />, title: 'Controla quién entra y sale' },
              { icon: <Thermometer className="text-red-500" />, title: 'Controla el confort de tu hogar o negocio' },
              { icon: <ShieldAlert className="text-red-500" />, title: 'Solicita ayuda de emergencia, dentro o fuera de casa' }
            ].map((benefit, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="relative bg-white p-10 pt-16 rounded-3xl border border-slate-100 shadow-sm text-center group"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white rounded-full border border-slate-100 shadow-md flex items-center justify-center group-hover:scale-110 transition-transform">
                  <div className="w-12 h-12 rounded-full border-2 border-slate-50 flex items-center justify-center">
                    {benefit.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-800 leading-tight">
                  {benefit.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Carousel Section: SOS & Control */}
      <section className={`py-20 overflow-hidden transition-colors duration-500 ${activeSlide === 0 ? 'bg-slate-50' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <AnimatePresence mode="wait">
            {activeSlide === 0 ? (
              <motion.div 
                key="sos"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="grid lg:grid-cols-2 gap-16 items-center"
              >
                <div className="relative order-2 lg:order-1">
                  <div className="relative z-10 w-64 md:w-80 mx-auto aspect-[9/19] bg-white rounded-[3rem] border-[8px] border-slate-100 shadow-2xl overflow-hidden">
                    <div className="p-6 h-full flex flex-col">
                      <div className="flex justify-between items-center mb-8">
                        <span className="text-xs font-bold">9:41</span>
                        <div className="flex gap-1">
                          <div className="w-3 h-1 bg-slate-300 rounded-full"></div>
                          <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
                        </div>
                      </div>
                      <div className="text-center mb-8">
                        <h4 className="font-bold text-sm mb-1">Solicita asistencia</h4>
                      </div>
                      <div className="flex-1 flex flex-col items-center justify-center text-center">
                        <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-4 border border-slate-100">
                          <ShieldAlert className="text-red-500" size={32} />
                        </div>
                        <p className="text-xs text-slate-500 px-4 mb-8">
                          Recibiremos tu ubicación exacta y junto con tu identificación, para ayudarte de inmediato.
                        </p>
                        <div className="w-full aspect-square bg-slate-100 rounded-2xl mb-8 flex items-center justify-center overflow-hidden relative">
                          <img src="https://picsum.photos/seed/map/400/400" className="w-full h-full object-cover opacity-50" alt="Map" />
                          <div className="absolute w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-lg animate-ping"></div>
                          <div className="absolute w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-lg"></div>
                        </div>
                        <button className="w-20 h-20 rounded-full border-2 border-red-500 flex items-center justify-center text-red-500 font-bold text-xs hover:bg-red-50 transition-colors">
                          SOS
                        </button>
                        <p className="text-xs text-slate-500 mt-4">Pulsa durante dos segundos para solicitar asistencia</p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-500/5 rounded-full blur-3xl -z-10"></div>
                </div>
                <div className="order-1 lg:order-2 text-center lg:text-left">
                  <div className="w-20 h-20 bg-white rounded-3xl shadow-lg flex items-center justify-center mb-8 mx-auto lg:mx-0">
                    <ShieldAlert className="text-red-500" size={40} />
                  </div>
                  <h2 className="text-4xl font-black text-slate-900 mb-6">Solicita ayuda ante <br/>cualquier emergencia</h2>
                  <h3 className="text-2xl font-bold text-[#10559B] mb-6">SOS para emergencias</h3>
                  <p className="text-lg text-slate-600 leading-relaxed mb-8">
                    Pulsa el botón SOS de Guardián Avanza en tu app y recibiremos la señal junto a tu ubicación exacta para enviarte la ayuda que necesites.
                  </p>
                  <div className="flex items-center gap-4 text-red-500 font-bold">
                    <div className="w-12 h-0.5 bg-red-500"></div>
                    <span>Protección activa 24/7</span>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="control"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="grid lg:grid-cols-2 gap-16 items-center"
              >
                <div className="text-center lg:text-left">
                  <div className="w-20 h-20 bg-slate-50 rounded-3xl shadow-sm flex items-center justify-center mb-8 mx-auto lg:mx-0 border border-slate-100">
                    <Smartphone className="text-slate-400" size={40} />
                  </div>
                  <h2 className="text-4xl font-black text-slate-900 mb-6">El control de tu alarma, <br/>en la palma de tu mano</h2>
                  <h3 className="text-2xl font-bold text-[#10559B] mb-6">Consulta el estado de tu alarma</h3>
                  <p className="text-lg text-slate-600 leading-relaxed mb-8">
                    Accede a Avanza Seguridad para saber si tu alarma está conectada (en modo total o parcial) o desconectada. El estado de tu alarma está siempre visible en la pantalla de inicio, para que puedas consultarlo de un vistazo.
                  </p>
                </div>
                <div className="relative">
                  <div className="relative z-10 w-64 md:w-80 mx-auto aspect-[9/19] bg-white rounded-[3rem] border-[8px] border-slate-100 shadow-2xl overflow-hidden">
                    <div className="p-6 h-full flex flex-col">
                      <div className="text-center mb-6">
                        <h4 className="font-bold text-red-500 text-sm">Avanza Seguridad</h4>
                        <p className="text-xs text-slate-500">Madrid, España</p>
                      </div>
                      <div className="flex flex-col items-center mb-8">
                        <div className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center text-white shadow-lg mb-4">
                          <Shield size={32} />
                        </div>
                        <span className="text-xs font-bold">Estado de alarma</span>
                        <span className="text-xs text-green-500">Conectada</span>
                      </div>
                      <div className="space-y-3">
                        <button className="w-full py-2 border border-slate-200 rounded-lg text-xs font-bold text-slate-500 hover:bg-slate-50 transition-colors">Desconectar</button>
                        <button className="w-full py-2 border border-slate-200 rounded-lg text-xs font-bold text-slate-500 hover:bg-slate-50 transition-colors">Otros modos</button>
                      </div>
                      <div className="mt-8">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs font-bold uppercase tracking-widest">Fotografías</span>
                          <ArrowRight size={12} />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="aspect-video bg-slate-100 rounded-lg overflow-hidden relative">
                            <img src="https://picsum.photos/seed/room1/200/150" className="w-full h-full object-cover" alt="Room" />
                            <div className="absolute bottom-1 left-1 bg-black/50 text-[6px] text-white px-1 rounded">Entrada</div>
                          </div>
                          <div className="aspect-video bg-slate-100 rounded-lg overflow-hidden relative">
                            <img src="https://picsum.photos/seed/room2/200/150" className="w-full h-full object-cover" alt="Room" />
                            <div className="absolute bottom-1 left-1 bg-black/50 text-[6px] text-white px-1 rounded">Exterior</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-orange-500/5 rounded-full blur-3xl -z-10"></div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Carousel Navigation Dots */}
          <div className="flex justify-center gap-3 mt-12">
            <button 
              onClick={() => setActiveSlide(0)}
              className={`h-2 rounded-full transition-all duration-300 ${activeSlide === 0 ? 'w-12 bg-red-500' : 'w-2 bg-slate-300'}`}
              aria-label="Slide 1"
            />
            <button 
              onClick={() => setActiveSlide(1)}
              className={`h-2 rounded-full transition-all duration-300 ${activeSlide === 1 ? 'w-12 bg-[#10559B]' : 'w-2 bg-slate-300'}`}
              aria-label="Slide 2"
            />
          </div>
        </div>
      </section>

      {/* Illustration Section: Todo el control en tu mano */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-black text-[#10559B] mb-20">Todo el control en tu mano</h2>
          
          <div className="relative max-w-5xl mx-auto mb-20 h-[550px]">
            {/* Background City Illustration */}
            <div className="absolute bottom-0 left-0 w-full h-80 opacity-[0.07] pointer-events-none">
              <svg viewBox="0 0 1000 300" className="w-full h-full" preserveAspectRatio="none">
                <path d="M0,300 L0,260 L40,260 L40,220 L80,220 L80,240 L120,240 L120,180 L160,180 L160,260 L200,260 L200,140 L240,140 L240,230 L280,230 L280,100 L360,100 L360,260 L400,260 L400,60 L480,60 L480,260 L520,260 L520,120 L600,120 L600,260 L640,260 L640,180 L720,180 L720,260 L760,260 L760,220 L840,220 L840,260 L880,260 L880,160 L960,160 L960,260 L1000,260 L1000,300 Z" fill="#1e293b" />
              </svg>
            </div>

            {/* Ground / Path */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[140%] h-40 bg-slate-50/30 rounded-[100%] -z-10"></div>

            {/* Notification Cards & Connectors */}
            <div className="relative z-10 h-full">
              {/* Card 1: Petición de fotografía */}
              <div className="absolute top-0 left-[2%] w-64">
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  animate={{ y: [0, -5, 0] }}
                  transition={{ 
                    y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                    opacity: { duration: 0.5 }
                  }}
                  className="bg-white p-4 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100 text-left"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center text-orange-500"><Eye size={18} /></div>
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Petición de fotografía</p>
                      <p className="text-sm font-bold text-slate-800">9:25 por Jaime</p>
                    </div>
                  </div>
                  <div className="rounded-lg overflow-hidden h-20 bg-slate-100">
                    <img src="https://picsum.photos/seed/home-int/300/200" className="w-full h-full object-cover" alt="Interior" />
                  </div>
                </motion.div>
                {/* Connector Line */}
                <motion.div 
                  initial={{ height: 0 }}
                  whileInView={{ height: 280 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                  className="absolute top-full left-1/2 w-px bg-orange-300 origin-top flex flex-col items-center"
                >
                  <div className="mt-auto w-2.5 h-2.5 bg-white border-2 border-orange-300 rounded-full shadow-sm"></div>
                </motion.div>
              </div>

              {/* Card 2: Alarma desconectada */}
              <div className="absolute top-8 left-[28%] w-60">
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  animate={{ y: [0, 5, 0] }}
                  transition={{ 
                    y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                    opacity: { duration: 0.5, delay: 0.1 }
                  }}
                  className="bg-white p-4 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100 text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-[#10559B]"><Shield size={18} /></div>
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Alarma desconectada</p>
                      <p className="text-sm font-bold text-slate-800">por María</p>
                      <p className="text-xs text-slate-500 mt-0.5">11:48 Lector de llaves entrada</p>
                    </div>
                  </div>
                </motion.div>
                {/* Connector Line */}
                <motion.div 
                  initial={{ height: 0 }}
                  whileInView={{ height: 260 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="absolute top-full left-1/2 w-px bg-green-300 origin-top flex flex-col items-center"
                >
                  <div className="mt-auto w-2.5 h-2.5 bg-white border-2 border-green-300 rounded-full shadow-sm"></div>
                </motion.div>
              </div>

              {/* Card 3: Cambio de estado */}
              <div className="absolute top-0 left-[53%] w-64">
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  animate={{ y: [0, -4, 0] }}
                  transition={{ 
                    y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
                    opacity: { duration: 0.5, delay: 0.2 }
                  }}
                  className="bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden"
                >
                  <div className="p-4 flex items-center gap-3 border-b border-slate-50">
                    <div className="w-10 h-10 bg-[#FF0033] rounded-lg flex items-center justify-center text-white"><Shield size={18} /></div>
                    <div className="text-left">
                      <p className="text-xs text-slate-500">El estado de su Alarma va a cambiar a:</p>
                      <p className="text-xs font-bold text-slate-800">ALARMA CONECTADA</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2">
                    <button className="py-3 text-xs font-bold text-slate-500 hover:bg-slate-50 transition-colors border-r border-slate-50">Cancelar</button>
                    <button className="py-3 text-xs font-bold text-[#FF0033] hover:bg-red-50 transition-colors">Confirmar</button>
                  </div>
                </motion.div>
                {/* Connector Line */}
                <motion.div 
                  initial={{ height: 0 }}
                  whileInView={{ height: 320 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="absolute top-full left-1/2 w-px bg-red-300 origin-top flex flex-col items-center"
                >
                  <div className="mt-auto w-2.5 h-2.5 bg-white border-2 border-red-300 rounded-full shadow-sm"></div>
                </motion.div>
              </div>

              {/* Card 4: Guardián Avanza */}
              <div className="absolute top-8 right-[2%] w-56">
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  animate={{ y: [0, 6, 0] }}
                  transition={{ 
                    y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                    opacity: { duration: 0.5, delay: 0.3 }
                  }}
                  className="bg-white p-4 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100 text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center text-[#FF0033]"><ShieldAlert size={18} /></div>
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Guardián Avanza</p>
                      <p className="text-xs text-slate-500">Acompáñame durante:</p>
                      <p className="text-sm font-bold text-[#FF0033]">00:15:21</p>
                    </div>
                  </div>
                </motion.div>
                {/* Connector Line */}
                <motion.div 
                  initial={{ height: 0 }}
                  whileInView={{ height: 260 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="absolute top-full left-1/2 w-px bg-red-400 origin-top flex flex-col items-center"
                >
                  <div className="mt-auto w-2.5 h-2.5 bg-white border-2 border-red-400 rounded-full shadow-sm"></div>
                </motion.div>
              </div>

              {/* People Figures (Stylized SVGs) */}
              <div className="absolute bottom-0 w-full flex justify-around items-end px-10">
                {/* Person 1: Walking */}
                <motion.div 
                  animate={{ x: [0, 10, 0] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                  className="w-12 h-32 flex flex-col items-center"
                >
                  <svg viewBox="0 0 40 100" className="w-full h-full">
                    <circle cx="20" cy="15" r="8" fill="#334155" />
                    <path d="M15,25 L25,25 L28,60 L12,60 Z" fill="#FF0033" />
                    <path d="M14,60 L10,95" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
                    <path d="M26,60 L30,95" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
                    <path d="M28,35 L35,50" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </motion.div>

                {/* Person 2: Sitting */}
                <div className="w-12 h-24 flex flex-col items-center">
                  <svg viewBox="0 0 40 80" className="w-full h-full">
                    <circle cx="20" cy="15" r="8" fill="#334155" />
                    <path d="M12,25 L28,25 L32,50 L8,50 Z" fill="#fca5a5" />
                    <path d="M10,50 L5,75" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
                    <path d="M30,50 L35,75" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </div>

                {/* Person 3: Standing */}
                <div className="w-12 h-32 flex flex-col items-center">
                  <svg viewBox="0 0 40 100" className="w-full h-full">
                    <circle cx="20" cy="15" r="8" fill="#334155" />
                    <path d="M12,25 L28,25 L28,65 L12,65 Z" fill="#b91c1c" />
                    <path d="M15,65 L15,95" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
                    <path d="M25,65 L25,95" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </div>

                {/* Person 4: Cycling */}
                <motion.div 
                  animate={{ x: [0, -20, 0] }}
                  transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                  className="w-20 h-32 flex flex-col items-center"
                >
                  <svg viewBox="0 0 60 100" className="w-full h-full">
                    <circle cx="35" cy="15" r="8" fill="#334155" />
                    <path d="M30,25 L45,35 L40,60 L25,50 Z" fill="#FF0033" />
                    <circle cx="15" cy="85" r="12" fill="none" stroke="#94a3b8" strokeWidth="2" />
                    <circle cx="45" cy="85" r="12" fill="none" stroke="#94a3b8" strokeWidth="2" />
                    <path d="M15,85 L30,65 L45,85" fill="none" stroke="#94a3b8" strokeWidth="2" />
                  </svg>
                </motion.div>
              </div>
            </div>
          </div>

          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="bg-[#FF0033] text-white px-16 py-5 rounded-full font-black text-xl shadow-[0_20px_50px_rgba(255,0,51,0.4)] hover:scale-105 transition-all flex items-center gap-3 mx-auto uppercase tracking-tighter"
          >
            CALCULA AHORA * <ArrowRight size={24} />
          </button>
        </div>
      </section>

      {/* How it works Section (Image 5/6) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative z-10 w-64 md:w-80 mx-auto aspect-[9/19] bg-slate-900 rounded-[3rem] border-[8px] border-slate-800 shadow-2xl overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-red-500 rounded-full flex items-center justify-center text-white shadow-lg mb-4 mx-auto animate-pulse">
                      <span className="text-xs font-bold">PULSA PARA<br/>NAVEGAR</span>
                    </div>
                  </div>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80&w=400" 
                  alt="App Interface" 
                  className="w-full h-full object-cover opacity-30"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl"></div>
            </div>
            <div className="text-center lg:text-left">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8">¿Cómo funciona la <br/>aplicación?</h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-10">
                Descubre lo fácil que es gestionar la seguridad de tu hogar o negocio navegando en nuestra app Avanza Seguridad, para que estés donde estés puedas controlar tu sistema de alarma. Ahora puedes descargar Avanza Seguridad de la manera más sencilla.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-6">
                <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:scale-105 transition-all shadow-xl">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Apple_logo_black.svg" className="w-5 h-5 invert" alt="Apple" />
                  App Store
                </button>
                <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:scale-105 transition-all shadow-xl">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/d/d7/Google_Play_Store_badge_EN.svg" className="w-24" alt="Google Play" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />
    </div>
  );
};

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'El nombre es obligatorio';
    else if (formData.name.trim().length < 3) newErrors.name = 'El nombre debe tener al menos 3 caracteres';
    
    if (!formData.email.trim()) newErrors.email = 'El email es obligatorio';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Email no válido';
    
    if (!formData.message.trim()) newErrors.message = 'El mensaje es obligatorio';
    else if (formData.message.trim().length < 10) newErrors.message = 'El mensaje debe tener al menos 10 caracteres';
    
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length === 0) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setIsSuccess(false), 5000);
      }, 1500);
    } else {
      setErrors(newErrors);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  return (
    <div id="contact" className="pt-12 pb-12 animate-in fade-in duration-700">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-12">
          <div>
            <span className="inline-block px-4 py-1.5 bg-blue-50 text-[#10559B] rounded-full text-xs font-bold tracking-widest uppercase mb-6">Atención 24/7</span>
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-tight mb-8">Contacta con <br/><span className="text-[#10559B]">Avanza Seguridad</span></h1>
            <p className="text-lg text-slate-600 leading-relaxed max-w-lg mb-12">
              Nuestro equipo de expertos en seguridad de grado clínico está preparado para diseñar la protección perfecta para lo que más te importa.
            </p>
            <div className="space-y-8">
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-blue-50 text-[#10559B] rounded-xl"><Phone size={24} /></div>
                <div>
                  <p className="text-sm text-slate-400 font-medium">Llámanos</p>
                  <p className="text-xl font-bold text-slate-900">900 123 456</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-orange-50 text-[#E57A28] rounded-xl"><Mail size={24} /></div>
                <div>
                  <p className="text-sm text-slate-400 font-medium">Escríbenos</p>
                  <p className="text-xl font-bold text-slate-900">info@avanzaseguridad.es</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-blue-900 text-white rounded-xl"><MapPin size={24} /></div>
                <div>
                  <p className="text-sm text-slate-400 font-medium">Oficina Central</p>
                  <p className="text-xl font-bold text-slate-900">Madrid, España</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-slate-50 p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-bold mb-8">Envíanos un mensaje</h2>
            {isSuccess ? (
              <div className="bg-green-50 text-green-700 p-8 rounded-3xl text-center animate-in zoom-in duration-300">
                <CheckCircle2 size={48} className="mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">¡Mensaje enviado!</h3>
                <p>Nos pondremos en contacto contigo en menos de 24 horas.</p>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="contact-name" className="text-xs font-bold text-slate-600 uppercase tracking-widest ml-1">Nombre</label>
                    <input 
                      id="contact-name"
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-6 py-4 bg-white border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 transition-all ${errors.name ? 'ring-2 ring-red-500/50' : ''}`} 
                      placeholder="Tu nombre..." 
                    />
                    {errors.name && <p className="text-xs text-red-500 font-bold ml-1">{errors.name}</p>}
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="contact-email" className="text-xs font-bold text-slate-600 uppercase tracking-widest ml-1">Email</label>
                    <input 
                      id="contact-email"
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-6 py-4 bg-white border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 transition-all ${errors.email ? 'ring-2 ring-red-500/50' : ''}`} 
                      placeholder="email@ejemplo.com" 
                    />
                    {errors.email && <p className="text-xs text-red-500 font-bold ml-1">{errors.email}</p>}
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact-message" className="text-xs font-bold text-slate-600 uppercase tracking-widest ml-1">Mensaje</label>
                  <textarea 
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-6 py-4 bg-white border-none rounded-2xl focus:ring-2 focus:ring-blue-500/20 transition-all min-h-[150px] ${errors.message ? 'ring-2 ring-red-500/50' : ''}`} 
                    placeholder="¿Cómo podemos ayudarte?"
                  ></textarea>
                  {errors.message && <p className="text-xs text-red-500 font-bold ml-1">{errors.message}</p>}
                </div>
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-5 bg-[#E57A28] text-white font-bold rounded-2xl shadow-lg shadow-orange-500/20 hover:scale-[1.02] transition-all active:scale-95 disabled:opacity-50 disabled:hover:scale-100"
                >
                  {isSubmitting ? 'Enviando...' : 'Enviar Solicitud'}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Specialized Channels */}
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: <Wrench />, title: 'Soporte Técnico', desc: 'Asistencia inmediata para tus dispositivos y sistemas configurados.' },
            { icon: <Headset />, title: 'Atención al Cliente', desc: 'Resolución de dudas sobre facturación, contratos o cambios.' },
            { icon: <ShoppingCart />, title: 'Ventas', desc: 'Información sobre nuevos productos y ampliaciones de tu sistema.' }
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 text-center flex flex-col items-center group hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-slate-50 text-[#10559B] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold mb-3">{item.title}</h3>
              <p className="text-sm text-slate-500 mb-6">{item.desc}</p>
              <button className="text-[#10559B] font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all">
                Contactar <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>

        {/* Map Section */}
        <div className="mt-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Nuestra Ubicación</h2>
            <p className="text-slate-600">Visítanos en nuestra oficina central en el corazón de Madrid.</p>
          </div>
          <div className="relative w-full h-[450px] rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-100">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3037.2755492234!2d-3.6922!3d40.4381!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd42289656033247%3A0x579e7293cb85965d!2sPaseo%20de%20la%20Castellana%2C%20Madrid!5e0!3m2!1ses!2ses!4v1711530000000!5m2!1ses!2ses" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Avanza Seguridad"
            ></iframe>
            <div className="absolute bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-80">
              <div className="bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-xl border border-white/20">
                <h3 className="font-bold text-[#10559B] mb-2">Oficina Central</h3>
                <p className="text-sm text-slate-600 mb-4">Paseo de la Castellana, 28046 Madrid, España</p>
                <a 
                  href="https://www.google.com/maps/dir/?api=1&destination=Paseo+de+la+Castellana+Madrid" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#10559B] text-white px-6 py-3 rounded-xl font-bold text-sm hover:scale-105 transition-all shadow-lg shadow-blue-500/20"
                >
                  Cómo llegar <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Security Quiz Components ---

const PREGUNTAS_QUIZ = [
  {
    paso: "Instalación",
    pregunta: "¿La alarma es para una vivienda o un negocio?",
    opciones: ["Vivienda", "Negocio"],
  },
  {
    paso: "Seguridad",
    pregunta: "¿Cuántas personas acceden habitualmente?",
    opciones: ["1 a 3 personas", "Más de 3 personas"],
  },
  {
    paso: "Protección",
    pregunta: "¿Qué zonas deseas proteger?",
    opciones: ["Solo el interior", "Interior y exterior"],
  },
  {
    paso: "Conectividad",
    pregunta: "¿Necesitas control remoto desde el móvil?",
    opciones: ["Sí, con app", "No es necesario"],
  },
  {
    paso: "Estudio",
    pregunta: "¿Cuándo necesitas la instalación?",
    opciones: ["Lo antes posible", "Sin urgencia"],
  },
];

const QuoteAssistant = ({ onBack }: { onBack: () => void }) => {
  const [paso, setPaso] = useState(0);
  const [contestadas, setContestadas] = useState(0);
  const [seleccion, setSeleccion] = useState("");
  const [terminado, setTerminado] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  const [formData, setFormData] = useState({ zipCode: '', phone: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const TOTAL = PREGUNTAS_QUIZ.length;
  const pct = (contestadas / TOTAL) * 100;
  const colorRojo = "#FF0033";
  const colorAzul = "#10559B";

  const handleConfirm = () => {
    if (!seleccion) return;
    const nuevo = contestadas + 1;
    setContestadas(nuevo);
    setSeleccion("");
    if (nuevo >= TOTAL) {
      setTerminado(true);
    } else {
      setPaso(paso + 1);
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.zipCode.trim()) newErrors.zipCode = 'El código postal es obligatorio';
    else if (!/^\d{5}$/.test(formData.zipCode)) newErrors.zipCode = 'Código postal no válido (5 dígitos)';
    
    if (!formData.phone.trim()) newErrors.phone = 'El teléfono es obligatorio';
    else if (!/^[6789]\d{8}$/.test(formData.phone)) newErrors.phone = 'Teléfono no válido (9 dígitos)';
    
    return newErrors;
  };

  const handleFinish = () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length === 0) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
      }, 1500);
    } else {
      setErrors(newErrors);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center px-6 bg-slate-50">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl p-12 text-center"
        >
          <div className="w-24 h-24 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">¡Estudio solicitado!</h2>
          <p className="text-slate-600 mb-12 leading-relaxed">
            Hemos recibido sus datos correctamente. Un experto en seguridad de Avanza Seguridad le contactará en breve para finalizar su estudio personalizado.
          </p>
          <button 
            onClick={onBack}
            className="bg-[#10559B] text-white px-10 py-4 rounded-full font-bold hover:scale-105 transition-all"
          >
            Volver al inicio
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center px-6 bg-slate-50 font-urbanist">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-5xl bg-white rounded-[2.5rem] shadow-2xl shadow-blue-900/5 p-8 md:p-16 relative overflow-hidden my-8 min-h-[600px] flex flex-col"
      >
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
        
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 mb-2 tracking-tight">
            Calcula en menos de un minuto
            <sup className="text-xs font-normal text-slate-400 ml-1">1</sup>
          </h1>
          <p className="text-sm text-slate-500">
            Tenemos una alarma para ti. Descubre qué sistema se adapta mejor a tus necesidades.
          </p>
        </div>

        {/* Quiz Content */}
        <div className="flex-1 flex flex-col">
          {!terminado ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={paso}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="flex flex-col flex-1"
              >
                <h2 className="text-xl font-bold text-slate-900 mb-8 leading-tight">
                  {PREGUNTAS_QUIZ[paso].pregunta}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 justify-center mb-12">
                  {PREGUNTAS_QUIZ[paso].opciones.map((op, idx) => {
                    const activa = seleccion === op;
                    return (
                      <motion.button
                        key={idx}
                        onClick={() => setSeleccion(op)}
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className={`p-8 rounded-[2.5rem] border-2 transition-all flex flex-col items-center justify-center gap-4 ${
                          activa 
                            ? 'border-[#FF0033] bg-red-50/30 shadow-xl shadow-red-500/10' 
                            : 'border-slate-100 bg-slate-50 hover:bg-slate-100'
                        }`}
                      >
                        <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black transition-all ${
                          activa ? 'bg-[#FF0033] text-white' : 'bg-slate-200 text-slate-500'
                        }`}>
                          {idx === 0 ? "A" : "B"}
                        </span>
                        <span className={`text-lg font-bold transition-all ${
                          activa ? 'text-[#FF0033]' : 'text-slate-700'
                        }`}>
                          {op}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                <div className="flex justify-center mt-auto">
                  <motion.button
                    onClick={handleConfirm}
                    whileHover={seleccion ? { scale: 1.02 } : {}}
                    whileTap={seleccion ? { scale: 0.98 } : {}}
                    className={`px-10 py-4 rounded-full font-bold text-sm flex items-center gap-2 transition-all ${
                      seleccion ? 'bg-[#FF0033] text-white shadow-xl shadow-red-500/20' : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                    }`}
                  >
                    {paso + 1 === TOTAL ? "Ver mi resultado" : "Siguiente pregunta"}
                    <ArrowRight size={16} />
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>
          ) : !showContactForm ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 flex flex-col items-center justify-center text-center gap-4"
            >
              <motion.div
                initial={{ scale: 0, rotate: -15 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 280, damping: 18, delay: 0.15 }}
              >
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-xl">
                  <ShieldCheck size={32} />
                </div>
              </motion.div>
              <div>
                <div className="flex justify-center gap-1 mb-4">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      className="text-2xl"
                    >
                      ⭐
                    </motion.span>
                  ))}
                </div>
                <h2 className="text-2xl font-black text-[#10559B] mb-2 tracking-tight">¡Estudio completado!</h2>
                <p className="text-slate-500 text-sm max-w-sm mx-auto mb-8 leading-relaxed">
                  Hemos analizado tus respuestas. Te recomendamos el sistema de seguridad más adecuado para proteger tu espacio.
                </p>
                <div className="flex flex-col md:flex-row gap-4 justify-center">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setShowContactForm(true)}
                    className="bg-[#FF0033] text-white px-8 py-4 rounded-full font-bold text-sm shadow-xl shadow-red-500/20"
                  >
                    Ver mi plan recomendado →
                  </motion.button>
                  <motion.button
                    onClick={() => { setPaso(0); setContestadas(0); setSeleccion(""); setTerminado(false); }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="border-2 border-slate-100 text-slate-400 px-8 py-4 rounded-full font-bold text-sm hover:bg-slate-50 transition-all"
                  >
                    Reintentar
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 flex flex-col max-w-md mx-auto w-full"
            >
              <h2 className="text-xl font-bold text-slate-900 mb-8 text-center">Último paso: ¿Dónde te enviamos el plan?</h2>
              <div className="space-y-6 mb-12">
                <div className="space-y-2">
                  <label htmlFor="survey-zipCode" className="text-xs font-black text-slate-600 uppercase tracking-widest ml-1">Código Postal</label>
                  <input 
                    id="survey-zipCode"
                    type="text" 
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleChange}
                    className={`w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-red-500/20 transition-all ${errors.zipCode ? 'ring-2 ring-red-500/50' : ''}`} 
                    placeholder="Ej: 28001" 
                  />
                  {errors.zipCode && <p className="text-xs text-red-500 font-bold ml-1">{errors.zipCode}</p>}
                </div>
                <div className="space-y-2">
                  <label htmlFor="survey-phone" className="text-xs font-black text-slate-600 uppercase tracking-widest ml-1">Teléfono de contacto</label>
                  <input 
                    id="survey-phone"
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-red-500/20 transition-all ${errors.phone ? 'ring-2 ring-red-500/50' : ''}`} 
                    placeholder="600 000 000" 
                  />
                  {errors.phone && <p className="text-xs text-red-500 font-bold ml-1">{errors.phone}</p>}
                </div>
              </div>
              <button 
                disabled={isSubmitting}
                onClick={handleFinish}
                className="w-full bg-[#E57A28] text-white py-5 rounded-2xl font-bold shadow-xl shadow-orange-500/20 hover:scale-[1.02] transition-all active:scale-95 disabled:opacity-50"
              >
                {isSubmitting ? 'Enviando...' : 'Finalizar estudio'}
              </button>
              <button 
                onClick={() => setShowContactForm(false)}
                className="mt-6 text-slate-400 text-sm font-bold hover:text-slate-600 transition-colors"
              >
                ← Volver al resultado
              </button>
            </motion.div>
          )}
        </div>

        {/* Progress Bar Footer */}
        <div className="mt-12 pt-8 border-t border-slate-50 relative">
          <div className="flex justify-between mb-4">
            {PREGUNTAS_QUIZ.map((p, i) => (
              <span
                key={i}
                className={`text-xs font-black uppercase tracking-widest transition-colors duration-300 ${
                  i === paso && !terminado ? 'text-[#FF0033]' : i < contestadas ? 'text-slate-400' : 'text-slate-200'
                }`}
              >
                {p.paso}
              </span>
            ))}
          </div>

          <div className="h-1.5 bg-slate-100 rounded-full relative">
            <motion.div
              className="absolute top-0 left-0 h-full bg-[#FF0033] rounded-full"
              animate={{ width: pct + "%" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
            {PREGUNTAS_QUIZ.map((_, i) => (
              <div
                key={i}
                className={`absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border-2 border-white z-10 transition-colors duration-400`}
                style={{ 
                  left: ((i + 1) / TOTAL) * 100 + "%",
                  backgroundColor: i < contestadas ? colorRojo : "#e2e8f0"
                }}
              />
            ))}
          </div>
        </div>
      </motion.div>

      <div className="mt-12 flex flex-wrap justify-center gap-8 opacity-40 grayscale">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
          <ShieldCheck size={16} /> Grado 2 Homologado
        </div>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
          <Headset size={16} /> Central 24/7
        </div>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
          <Timer size={16} /> Instalación 24h
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  // Smooth scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-blue-100 selection:text-[#10559B]">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {currentPage === 'home' && <HomePage onQuote={() => setCurrentPage('quote')} />}
            {currentPage === 'services' && <ServicesPage onQuote={() => setCurrentPage('quote')} setCurrentPage={setCurrentPage} />}
            {currentPage === 'alarms' && <AlarmsPage onQuote={() => setCurrentPage('quote')} />}
            {currentPage === 'app' && <MobileAppPage />}
            {currentPage === 'contact' && <ContactPage />}
            {currentPage === 'quote' && <QuoteAssistant onBack={() => setCurrentPage('home')} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer setCurrentPage={setCurrentPage} />

      {/* Floating Contact Button */}
      <button 
        onClick={() => setCurrentPage('contact')}
        className="fixed bottom-8 right-8 w-14 h-14 bg-[#10559B] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all z-40"
      >
        <Phone size={24} />
      </button>
    </div>
  );
}
