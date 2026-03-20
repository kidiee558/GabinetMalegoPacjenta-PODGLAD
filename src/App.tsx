import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Stethoscope, 
  Baby, 
  Phone, 
  MapPin, 
  Clock, 
  Info,
  AlertCircle,
  Lightbulb,
  Heart,
  ShieldCheck,
  Activity,
  Menu,
  X,
  CheckCircle,
  Ruler,
  FlaskConical,
  TestTube,
  HeartPulse
} from 'lucide-react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 10);
  };

  return (
    <div className="min-h-screen font-sans text-slate-700 selection:bg-[#8ce1cd]/50 selection:text-slate-900 overflow-x-hidden relative">
      {/* Base Background Color */}
      <div className="fixed inset-0 -z-20 bg-[#e8f5f3]"></div>
      
      {/* Subtle background pattern */}
      <div className="fixed inset-0 -z-10 opacity-[0.4]" style={{
        backgroundImage: `radial-gradient(#8ce1cd 2px, transparent 2px), radial-gradient(#b580c7 2px, transparent 2px)`,
        backgroundSize: '80px 80px',
        backgroundPosition: '0 0, 40px 40px'
      }}></div>
      
      {/* Large faint decorative blobs with animation */}
      <motion.div 
        animate={{ x: [0, 30, 0], y: [0, -30, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="fixed top-20 -left-20 w-96 h-96 bg-[#8ce1cd]/10 rounded-full blur-3xl -z-10"
      ></motion.div>
      <motion.div 
        animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        className="fixed bottom-20 -right-20 w-96 h-96 bg-[#b580c7]/10 rounded-full blur-3xl -z-10"
      ></motion.div>
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#fcfcf9]/80 backdrop-blur-lg border-b border-[#8ce1cd]/20 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('home')}>
              <div className="bg-[#8ce1cd] p-2 md:p-2.5 rounded-2xl text-white shadow-sm transform rotate-3">
                <Baby className="w-6 h-6 md:w-[30px] md:h-[30px]" />
              </div>
              <div>
                <h1 className="text-lg md:text-xl font-heading font-extrabold text-slate-800 leading-tight">Gabinet Małego Pacjenta</h1>
                <p className="text-[10px] md:text-xs text-[#b580c7] font-bold tracking-wide uppercase">Praktyka Lekarska</p>
              </div>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('specjalisci')} className="text-slate-600 hover:text-[#b580c7] font-bold transition-colors">Specjaliści</button>
              <button onClick={() => scrollToSection('cennik')} className="text-slate-600 hover:text-[#b580c7] font-bold transition-colors">Cennik</button>
              <button onClick={() => scrollToSection('porady')} className="text-slate-600 hover:text-[#b580c7] font-bold transition-colors">Porady</button>
              <button onClick={() => scrollToSection('dojazd')} className="text-slate-600 hover:text-[#b580c7] font-bold transition-colors">Kontakt</button>
            </div>
            <div className="hidden md:flex">
              <a href="tel:507405139" className="bg-white border-2 border-[#8ce1cd] hover:bg-[#8ce1cd] hover:text-white text-slate-700 px-6 py-2 rounded-full font-bold shadow-sm transition-all flex items-center gap-2">
                <Phone size={18} className="text-[#6abdae]" />
                <span>507 405 139</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-slate-600 hover:text-[#8ce1cd] focus:outline-none p-2"
              >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden absolute w-full bg-white border-b border-slate-100 shadow-lg overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
                <button onClick={() => scrollToSection('specjalisci')} className="text-left px-4 py-3 text-slate-700 font-bold hover:bg-[#f0f9f7] hover:text-[#8ce1cd] rounded-xl transition-colors">Specjaliści</button>
                <button onClick={() => scrollToSection('cennik')} className="text-left px-4 py-3 text-slate-700 font-bold hover:bg-[#f0f9f7] hover:text-[#8ce1cd] rounded-xl transition-colors">Cennik</button>
                <button onClick={() => scrollToSection('porady')} className="text-left px-4 py-3 text-slate-700 font-bold hover:bg-[#f0f9f7] hover:text-[#8ce1cd] rounded-xl transition-colors">Porady</button>
                <button onClick={() => scrollToSection('dojazd')} className="text-left px-4 py-3 text-slate-700 font-bold hover:bg-[#f0f9f7] hover:text-[#8ce1cd] rounded-xl transition-colors">Kontakt</button>
                
                <div className="mt-4 px-4 pt-4 border-t border-slate-100">
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">Rejestracja</p>
                  <a href="tel:507405139" className="flex items-center gap-3 bg-[#8ce1cd] text-slate-900 px-4 py-3 rounded-xl font-bold shadow-sm">
                    <Phone size={18} />
                    507 405 139
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-12 pb-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-900 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border border-teal-200">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-600 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-600"></span>
              </span>
              Pracujemy 7 dni w tygodniu, również w święta i weekendy!
            </div>
            <h1 className="font-heading text-4xl sm:text-6xl font-extrabold text-slate-800 tracking-tight leading-tight">
              Przyjazna opieka medyczna dla <span className="text-teal-600">Twojego dziecka</span>
            </h1>
            <p className="text-base sm:text-3xl text-slate-600 leading-relaxed max-w-xl sm:max-w-4xl mx-auto">
              Szybka, bezstresowa i fachowa pomoc pediatryczna oraz endokrynologiczna w Lublinie (Kalinówka). Jesteśmy dostępni zawsze wtedy, gdy nas potrzebujesz.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <a href="#kontakt" className="bg-teal-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-teal-700 transition-all shadow-md flex items-center gap-2">
                <Phone size={18} />
                Umów wizytę
              </a>
              <a href="#dojazd" className="bg-white text-slate-800 px-6 py-3 rounded-full font-semibold border border-slate-200 hover:border-slate-300 transition-all shadow-sm flex items-center gap-2">
                <MapPin size={18} className="text-teal-600" />
                Sprawdź dojazd
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Specialists Section */}
      <section id="specjalisci" className="py-20 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-800 mb-4">Nasi Specjaliści</h3>
            <div className="w-20 h-2 bg-[#8ce1cd] mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Konsultacja pediatryczna */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-[#8ce1cd]/20 relative overflow-hidden flex flex-col">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#8ce1cd]/10 rounded-bl-full"></div>
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-16 h-16 rounded-2xl bg-[#8ce1cd]/20 flex items-center justify-center mb-6 transform -rotate-3">
                  <Baby size={32} className="text-[#6abdae]" />
                </div>
                <h4 className="text-2xl font-heading font-extrabold text-slate-800 mb-1">Konsultacja pediatryczna</h4>
                <p className="text-slate-500 font-medium mb-6">Dla dzieci</p>
                
                <div className="mt-auto space-y-6 pt-4">
                  <div>
                    <p className="text-slate-800 font-bold mb-2">lek. Jadwiga Kucyk</p>
                    <a href="tel:507405139" className="inline-flex items-center justify-center gap-2 bg-[#f0f9f7] hover:bg-[#8ce1cd] hover:text-slate-900 text-slate-700 px-4 py-2 rounded-xl font-bold transition-colors text-sm w-full">
                      <Phone size={16} />
                      507 405 139
                    </a>
                  </div>
                  <div>
                    <p className="text-slate-800 font-bold mb-2">lek. Paulina Frańczak-Chmura</p>
                    <a href="tel:537003962" className="inline-flex items-center justify-center gap-2 bg-[#f0f9f7] hover:bg-[#8ce1cd] hover:text-slate-900 text-slate-700 px-4 py-2 rounded-xl font-bold transition-colors text-sm w-full">
                      <Phone size={16} />
                      537 003 962
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Konsultacja endokrynologiczna */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-[#b580c7]/20 relative overflow-hidden flex flex-col">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#b580c7]/10 rounded-bl-full"></div>
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-16 h-16 rounded-2xl bg-[#b580c7]/20 flex items-center justify-center mb-6 transform rotate-3">
                  <Heart size={32} className="text-[#b580c7]" />
                </div>
                <h4 className="text-2xl font-heading font-extrabold text-slate-800 mb-1">Konsultacja endokrynologiczna</h4>
                <p className="text-slate-500 font-medium mb-6">Dla dzieci</p>
                
                <div className="mt-auto space-y-6 pt-4">
                  <div>
                    <p className="text-slate-800 font-bold mb-2">lek. Estera Zagojska</p>
                    <a href="tel:507650408" className="inline-flex items-center justify-center gap-2 bg-[#fcf5f9] hover:bg-[#b580c7] hover:text-white text-slate-700 px-4 py-2 rounded-xl font-bold transition-colors text-sm w-full">
                      <Phone size={16} />
                      507 650 408
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Konsultacja diabetologiczna */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-[#8ce1cd]/20 relative overflow-hidden flex flex-col">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#8ce1cd]/10 rounded-bl-full"></div>
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-16 h-16 rounded-2xl bg-[#8ce1cd]/20 flex items-center justify-center mb-6 transform -rotate-3">
                  <Activity size={32} className="text-[#6abdae]" />
                </div>
                <h4 className="text-2xl font-heading font-extrabold text-slate-800 mb-1">Konsultacja diabetologiczna</h4>
                <p className="text-slate-500 font-medium mb-6">Dla dorosłych</p>
                
                <div className="mt-auto space-y-6 pt-4">
                  <div>
                    <p className="text-slate-800 font-bold mb-2">lek. Radosław Strokoń</p>
                    <a href="tel:507650408" className="inline-flex items-center justify-center gap-2 bg-[#f0f9f7] hover:bg-[#8ce1cd] hover:text-slate-900 text-slate-700 px-4 py-2 rounded-xl font-bold transition-colors text-sm w-full">
                      <Phone size={16} />
                      507 650 408
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="cennik" className="py-20 relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-[#8ce1cd]/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#b580c7]/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-800 mb-4">Cennik usług</h3>
            <p className="text-slate-600">Przejrzyste zasady i profesjonalna opieka</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: "Konsultacja pediatryczna", price: "200-250 zł", icon: Stethoscope },
              { name: "Kontrola", price: "100 zł", icon: CheckCircle },
              { name: "Bilans", price: "300 zł", icon: Ruler },
              { name: "Patronaż noworodka", price: "300 zł", icon: Baby },
              { name: "Test combo", price: "20 zł", icon: FlaskConical },
              { name: "Strep test", price: "30 zł", icon: TestTube },
              { name: "Konsultacja endokrynologiczna", price: "250-300 zł", icon: HeartPulse },
              { name: "Konsultacja diabetologiczna", price: "250-300 zł", icon: Activity },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4 hover:shadow-md transition-shadow group">
                  <div className="w-12 h-12 rounded-2xl bg-[#8ce1cd]/10 flex items-center justify-center text-[#113f36] group-hover:bg-[#8ce1cd]/20 transition-colors shrink-0">
                    <Icon size={24} />
                  </div>
                  <div className="flex-grow">
                    <p className="text-slate-800 font-bold text-sm leading-tight">{item.name}</p>
                    <p className="text-[#113f36] font-extrabold text-lg">{item.price}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section id="porady" className="py-20 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-800 mb-4">Wskazówki dla Rodziców</h3>
            <div className="w-20 h-2 bg-[#8ce1cd] mx-auto rounded-full"></div>
            <p className="mt-6 text-slate-600 max-w-2xl mx-auto text-lg">
              Przygotowaliśmy kilka krótkich porad, które pomogą Wam w opiece nad maluchem i ułatwią wizytę w naszym gabinecie.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-[#f0f9f7] rounded-[2rem] p-8 shadow-sm border border-[#8ce1cd]/20">
              <div className="w-14 h-14 rounded-full bg-white shadow-sm flex items-center justify-center mb-6 text-[#6abdae]">
                <ShieldCheck size={28} />
              </div>
              <h4 className="text-xl font-heading font-extrabold text-slate-800 mb-3">Pierwsza wizyta</h4>
              <p className="text-slate-600 leading-relaxed">
                Zabierz ze sobą książeczkę zdrowia dziecka, wypisy ze szpitala oraz listę pytań. Postaraj się, aby dziecko było wypoczęte i nakarmione, co znacznie zmniejszy jego stres.
              </p>
            </div>

            <div className="bg-[#fcf5f9] rounded-[2rem] p-8 shadow-sm border border-[#b580c7]/20">
              <div className="w-14 h-14 rounded-full bg-white shadow-sm flex items-center justify-center mb-6 text-[#b580c7]">
                <Lightbulb size={28} />
              </div>
              <h4 className="text-xl font-heading font-extrabold text-slate-800 mb-3">Gorączka u dziecka</h4>
              <p className="text-slate-600 leading-relaxed">
                Gorączka to naturalna reakcja obronna. Zbijaj ją lekami przeciwgorączkowymi, gdy przekracza 38.5°C lub gdy dziecko źle się czuje. Pamiętaj o regularnym pojeniu malucha!
              </p>
            </div>

            <div className="bg-[#f0f9f7] rounded-[2rem] p-8 shadow-sm border border-[#8ce1cd]/20">
              <div className="w-14 h-14 rounded-full bg-white shadow-sm flex items-center justify-center mb-6 text-[#6abdae]">
                <Stethoscope size={28} />
              </div>
              <h4 className="text-xl font-heading font-extrabold text-slate-800 mb-3">Kiedy do endokrynologa?</h4>
              <p className="text-slate-600 leading-relaxed">
                Warto skonsultować się ze specjalistą, jeśli zauważysz, że Twoje dziecko rośnie znacznie wolniej/szybciej niż rówieśnicy, przedwcześnie dojrzewa lub ma nagłe wahania wagi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Location Section */}
      <section id="dojazd" className="bg-[#113f36] text-white py-20 relative overflow-hidden">
        {/* Subtle background pattern for the dark section */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#8ce1cd 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-heading font-extrabold mb-4">Dojazd i Kontakt</h3>
            <div className="w-20 h-2 bg-[#8ce1cd] mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 bg-white/5 backdrop-blur-md p-8 md:p-12 rounded-[3rem] border border-white/10 shadow-2xl">
              <div className="flex flex-col items-start gap-4">
                <div className="bg-[#8ce1cd] p-3.5 rounded-2xl text-[#113f36] shadow-lg inline-block">
                  <Phone size={26} />
                </div>
                <div className="w-full">
                  <p className="text-sm text-[#8ce1cd] font-bold uppercase tracking-wider mb-3">Rejestracja</p>
                  <div className="flex flex-col gap-4 w-full">
                    <div>
                      <p className="text-sm text-slate-300 mb-1 font-medium">Pediatra (lek. J. Kucyk)</p>
                      <a href="tel:507405139" className="text-xl font-bold text-white hover:text-[#8ce1cd] transition-colors">507 405 139</a>
                    </div>
                    <div>
                      <p className="text-sm text-slate-300 mb-1 font-medium">Pediatra (lek. P. Frańczak-Chmura)</p>
                      <a href="tel:537003962" className="text-xl font-bold text-white hover:text-[#8ce1cd] transition-colors">537 003 962</a>
                    </div>
                    <div>
                      <p className="text-sm text-slate-300 mb-1 font-medium">Endokrynolog (lek. E. Zagojska)</p>
                      <a href="tel:507650408" className="text-xl font-bold text-white hover:text-[#8ce1cd] transition-colors">507 650 408</a>
                    </div>
                    <div>
                      <p className="text-sm text-slate-300 mb-1 font-medium">Diabetolog (lek. R. Strokoń)</p>
                      <a href="tel:507650408" className="text-xl font-bold text-white hover:text-[#8ce1cd] transition-colors">507 650 408</a>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col items-start gap-4">
                <div className="bg-white/10 p-3.5 rounded-2xl text-[#8ce1cd] inline-block">
                  <Clock size={26} />
                </div>
                <div className="w-full">
                  <p className="text-sm text-[#8ce1cd] font-bold uppercase tracking-wider mb-1">Godziny przyjęć</p>
                  <p className="text-xl font-bold text-white">7 dni w tygodniu</p>
                  <p className="text-slate-300 mt-1 text-base">Również w święta i weekendy!</p>
                  <p className="text-sm text-slate-400 mt-2 bg-white/5 inline-block px-3 py-1 rounded-lg">Wizyty umawiane są telefonicznie.</p>
                </div>
              </div>

              <div className="flex flex-col items-start gap-4">
                <div className="bg-white/10 p-3.5 rounded-2xl text-[#8ce1cd] inline-block">
                  <MapPin size={26} />
                </div>
                <div className="w-full">
                  <p className="text-sm text-[#8ce1cd] font-bold uppercase tracking-wider mb-1">Adres gabinetu</p>
                  <p className="text-xl font-bold text-white">Gabinet Małego Pacjenta</p>
                  <p className="text-slate-300 mt-1 text-base">Kalinówka, ul. Fiołkowa 2</p>
                  <p className="text-slate-300 text-base">21-040 Świdnik / k. Lublina</p>
                </div>
              </div>
            </div>

            <div className="h-[600px] rounded-[3rem] overflow-hidden bg-[#0d2e27] border-4 border-white/10 shadow-2xl relative group">
              <div className="absolute inset-0 bg-[#8ce1cd]/20 mix-blend-overlay pointer-events-none group-hover:opacity-0 transition-opacity duration-500"></div>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2498.412497839849!2d22.6527098769165!3d51.19665493764835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x472255617e01e5fb%3A0x83b8a96bcdabd53e!2sGabinet%20Ma%C5%82ego%20Pacjenta%20Jadwiga%20Kucyk%20Praktyka%20Lekarska!5e0!3m2!1spl!2spl!4v1710688000000!5m2!1spl!2spl" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa dojazdu"
                className="filter contrast-125"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0a2620] py-8 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 text-slate-400">
            <div className="bg-[#8ce1cd]/20 p-1.5 rounded-lg">
              <Baby size={20} className="text-[#8ce1cd]" />
            </div>
            <span className="font-bold text-white tracking-wide">Gabinet Małego Pacjenta</span>
            <span className="text-sm">&copy; {new Date().getFullYear()}</span>
          </div>
          <p className="text-[#8ce1cd]/60 text-sm font-medium">
            Prosta, szybka i profesjonalna pomoc medyczna.
          </p>
        </div>
      </footer>
    </div>
  );
}

