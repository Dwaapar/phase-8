import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Sparkles } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="py-40 bg-monks-black relative overflow-hidden">
      {/* Monks-style background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-[32rem] h-[32rem] bg-gradient-to-br from-monks-accent/10 to-transparent rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-purple-500/10 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      
      {/* Sophisticated animated grid */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_2px_2px,#0F62FE_2px,transparent_0)] bg-[length:120px_120px] animate-pulse"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center relative">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="space-y-12">
            <div className="flex items-center justify-center gap-4 mb-12">
              <Sparkles size={32} className="text-monks-accent" />
              <span className="text-monks-accent font-light text-2xl tracking-[0.2em] uppercase">
                Ready to Transform?
              </span>
              <Sparkles size={32} className="text-monks-accent" />
            </div>
            
            <h2 className="text-8xl lg:text-[10rem] font-bold text-white leading-[0.8] text-shadow-2xl tracking-tight">
              Build smarter.<br/>
              Scale faster.<br/>
              <span className="italic font-light text-transparent bg-clip-text bg-gradient-to-r from-white via-monks-accent to-white">
                Decide wiser.
              </span>
            </h2>
            
            <p className="text-3xl lg:text-4xl text-white/80 leading-[1.4] max-w-5xl mx-auto font-light">
              Your business deserves momentum. Start transforming your operations in minutes, not months.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-8 justify-center pt-12">
            <Link
              to="/signup"
              className="group bg-white text-monks-black px-16 py-8 rounded-full font-bold text-2xl hover:bg-monks-accent hover:text-white transition-all duration-500 flex items-center justify-center gap-6 shadow-2xl hover:shadow-glow-xl"
            >
              Get Started Free
              <ArrowUpRight size={28} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
            </Link>
            <Link
              to="/automation/pilot"
              className="group border-2 border-white/40 text-white px-16 py-8 rounded-full font-bold text-2xl hover:border-white hover:bg-white hover:text-monks-black transition-all duration-500 flex items-center justify-center gap-6 backdrop-blur-sm"
            >
              Book 72h Pilot
            </Link>
          </div>
          
          <div className="pt-12 space-y-6">
            <p className="text-white/60 text-xl">
              No credit card required • 14-day free trial • Cancel anytime
            </p>
            <div className="flex items-center justify-center gap-12 text-white/40 text-lg">
              <span>✓ SOC 2 Certified</span>
              <span>✓ GDPR Compliant</span>
              <span>✓ 99.9% Uptime</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}