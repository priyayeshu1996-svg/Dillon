
import React from 'react';
import Navbar from './components/Navbar';
import Assistant from './components/Assistant';
import { 
  ChevronRight, 
  MapPin, 
  Mail, 
  Linkedin, 
  Twitter, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  BarChart, 
  Briefcase 
} from 'lucide-react';
import { SERVICES, LIFECYCLE_SERVICES, REGIONS, TEAM } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1920&auto=format&fit=crop" 
            alt="Dubai Skyline" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20">
          <div className="max-w-2xl text-white">
            <h4 className="text-brand-gold font-bold uppercase tracking-[0.3em] mb-4 text-sm animate-in fade-in slide-in-from-left duration-700">
              Strategic Advisory
            </h4>
            <h1 className="text-5xl md:text-7xl font-serif leading-tight mb-6 animate-in fade-in slide-in-from-left duration-1000">
              Strategic Growth Across the GCC
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed animate-in fade-in slide-in-from-left duration-1200">
              We partner with founders, family enterprises, and growth-stage companies to build resilient businesses, unlock sustainable growth, and execute with discipline.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 animate-in fade-in slide-in-from-bottom duration-1000">
              <a href="#contact" className="bg-brand-gold text-white px-8 py-4 rounded-sm font-bold flex items-center justify-center hover:bg-brand-gold/90 transition-all group">
                Work With Us
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#approach" className="border border-white/30 text-white px-8 py-4 rounded-sm font-bold flex items-center justify-center hover:bg-white hover:text-brand-navy transition-all">
                Our Approach
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce opacity-60">
          <span className="text-white text-[10px] uppercase tracking-widest mb-2 font-medium">Scroll</span>
          <div className="w-px h-10 bg-white/30"></div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-brand-navy mb-6">
                Strategic Partners for Growth
              </h2>
              <p className="text-slate-600 mb-8 leading-relaxed text-lg">
                We are a long-term advisory partner to leadership teams across the GCC. Our approach combines strategic rigor with hands-on execution, ensuring that every engagement drives tangible outcomes—not just recommendations.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-brand-gold/10 p-2 rounded-full mt-1">
                    <BarChart className="text-brand-gold w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-navy">Outcome-Focused</h4>
                    <p className="text-slate-500 text-sm">We focus on results, not presentations. Every engagement drives measurable impact.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-brand-gold/10 p-2 rounded-full mt-1">
                    <Clock className="text-brand-gold w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-navy">Long-Term Partnership</h4>
                    <p className="text-slate-500 text-sm">We serve as a strategic extension of your leadership team, invested in your sustained success.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-brand-gold/10 p-2 rounded-full mt-1">
                    <Briefcase className="text-brand-gold w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-navy">Strategy Meets Execution</h4>
                    <p className="text-slate-500 text-sm">We combine advisory rigor with hands-on execution to ensure strategies translate into action.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop" 
                alt="Strategic Planning" 
                className="rounded-sm shadow-2xl relative z-10"
              />
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-gold/20 -z-0"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-navy/10 -z-0"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section - Updated with requested images from constants */}
      <section id="leadership" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h4 className="text-brand-gold font-bold uppercase tracking-widest mb-4 text-sm">Our Team</h4>
            <h2 className="text-4xl font-serif text-brand-navy">Leadership</h2>
            <p className="text-slate-500 mt-4 max-w-2xl mx-auto">Experienced executives with deep expertise in strategy, operations, and financial advisory across the GCC region.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {TEAM.map((member) => (
              <div key={member.name} className="bg-white p-8 rounded-sm shadow-sm flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8 hover:shadow-md transition-shadow">
                <div className="w-56 h-64 overflow-hidden rounded-sm shrink-0 shadow-lg border-2 border-slate-100 bg-slate-200">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-all duration-500 hover:scale-105" 
                    onError={(e) => {
                       (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x500?text=' + member.name;
                    }}
                  />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-2xl font-bold text-brand-navy mb-1">{member.name}</h3>
                  <p className="text-brand-gold text-xs font-bold uppercase tracking-widest mb-4 leading-tight">{member.role}</p>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">{member.description}</p>
                  <div className="flex justify-center md:justify-start space-x-4">
                    <a href="#" className="text-slate-400 hover:text-brand-navy transition-colors"><Linkedin className="w-5 h-5" /></a>
                    <a href="#" className="text-slate-400 hover:text-brand-navy transition-colors"><Twitter className="w-5 h-5" /></a>
                    <a href="#" className="text-slate-400 hover:text-brand-navy transition-colors"><Mail className="w-5 h-5" /></a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section id="approach" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <h4 className="text-brand-gold font-bold uppercase tracking-widest mb-4 text-sm">Our Approach</h4>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-navy mb-6">Rigor Meets Execution</h2>
          <div className="w-20 h-1 bg-brand-gold mx-auto"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {['Advisory Rigor', 'Execution Discipline', 'Accountability'].map((title, idx) => (
              <div key={idx} className="bg-white p-8 rounded-sm shadow-sm border-t-2 border-brand-gold transition-all hover:shadow-xl hover:-translate-y-1">
                <h3 className="text-xl font-bold text-brand-navy mb-4">{title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {idx === 0 && "Deep analytical frameworks combined with sector expertise to address your most complex challenges."}
                  {idx === 1 && "We don't just advise—we work alongside your teams to ensure strategies translate into measurable action."}
                  {idx === 2 && "We take ownership of outcomes, aligning our success with yours through transparent engagement."}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-brand-navy text-white rounded-sm overflow-hidden shadow-2xl">
            <div className="grid lg:grid-cols-2">
              <div className="p-12 lg:p-20">
                <h3 className="text-3xl font-serif mb-12">How We Engage</h3>
                <div className="space-y-12">
                  {[
                    { n: '01', t: 'Diagnose', d: 'Rapid assessment of strategy, operations, financials, and compliance.' },
                    { n: '02', t: 'Design', d: 'Clear, prioritized solutions aligned to business realities and stakeholder objectives.' },
                    { n: '03', t: 'Execute', d: 'Hands-on implementation working alongside your teams to unlock results.' },
                    { n: '04', t: 'Transfer', d: 'Capability building and knowledge transfer for long-term sustainability.' },
                  ].map((step) => (
                    <div key={step.n} className="flex space-x-6 group">
                      <span className="text-brand-gold text-2xl font-bold opacity-50 group-hover:opacity-100 transition-opacity">{step.n}</span>
                      <div>
                        <h4 className="text-xl font-bold mb-1">{step.t}</h4>
                        <p className="text-slate-400 text-sm">{step.d}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative h-[400px] lg:h-auto overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop" 
                  alt="Process" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-4 md:space-y-0">
            <div>
              <h4 className="text-brand-gold font-bold uppercase tracking-widest mb-4 text-sm">Our Services</h4>
              <h2 className="text-4xl font-serif text-brand-navy">Integrated Advisory</h2>
            </div>
            <p className="text-slate-500 max-w-md">Expert guidance without full-time overhead, tailored to the unique dynamics of the Gulf region.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {SERVICES.map((s) => (
              <div key={s.id} className="p-8 border border-slate-100 bg-white rounded-sm hover:border-brand-gold hover:shadow-lg transition-all group">
                <div className="text-brand-navy mb-6 group-hover:text-brand-gold transition-colors">{s.icon}</div>
                <h3 className="text-lg font-bold text-brand-navy mb-3">{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-200 pt-20">
            <h3 className="text-2xl font-serif text-brand-navy mb-12 text-center">Full Lifecycle Support</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {LIFECYCLE_SERVICES.map((s) => (
                <div key={s.id} className="flex items-start space-x-4 p-4">
                  <div className="text-brand-gold shrink-0">{s.icon}</div>
                  <div>
                    <h4 className="font-bold text-brand-navy text-sm mb-1">{s.title}</h4>
                    <p className="text-slate-500 text-xs leading-relaxed">{s.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Regional Section */}
      <section className="py-24 bg-brand-navy text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h4 className="text-brand-gold font-bold uppercase tracking-widest mb-4 text-sm">Regional Presence</h4>
              <h2 className="text-4xl font-serif mb-6">GCC-Wide Expertise</h2>
              <p className="text-slate-400 mb-10 text-lg">Headquartered in the UAE with active operations across the Gulf region, we combine deep local insight with a global perspective.</p>
              
              <div className="grid grid-cols-2 gap-y-8 gap-x-12">
                {REGIONS.map((region) => (
                  <div key={region.name} className="flex items-start space-x-3">
                    <MapPin className="text-brand-gold w-5 h-5 shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-sm">{region.name}</h4>
                      <p className="text-white/50 text-[10px] uppercase tracking-wider">{region.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1544984243-ec57ea16fe25?q=80&w=400&auto=format&fit=crop" alt="Muscat" className="rounded-sm grayscale hover:grayscale-0 transition-all" />
              <img src="https://images.unsplash.com/photo-1578891752244-9938016f9db5?q=80&w=400&auto=format&fit=crop" alt="Riyadh" className="rounded-sm grayscale hover:grayscale-0 transition-all mt-8" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-brand-navy text-white pt-24 pb-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <div className="flex flex-col mb-6">
              <span className="font-serif text-3xl font-bold tracking-tight">Dillon & Bird</span>
              <span className="text-xs uppercase tracking-[0.3em] font-medium text-brand-gold">Partners</span>
            </div>
            <p className="text-slate-400 max-w-sm mb-8">
              Strategic advisory and execution firm partnering with leaders across the GCC to build resilient businesses and drive sustainable growth.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-sm text-slate-300">
                <MapPin className="text-brand-gold w-4 h-4" />
                <span>Dubai, United Arab Emirates & Muscat, Oman</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-slate-300">
                <Mail className="text-brand-gold w-4 h-4" />
                <a href="mailto:info@dillonbird.com" className="hover:text-white transition-colors">info@dillonbird.com</a>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-brand-gold">Services</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Management Consulting</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Financial Strategy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Technology Advisory</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Fractional CXO</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-brand-gold">Quick Links</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#approach" className="hover:text-white transition-colors">Our Approach</a></li>
              <li><a href="#leadership" className="hover:text-white transition-colors">Leadership</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-slate-500 text-[10px] uppercase tracking-[0.2em] font-bold">
          <p>© 2025 Dillon and Bird Partners. All rights reserved.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

      <Assistant />
    </div>
  );
};

export default App;
