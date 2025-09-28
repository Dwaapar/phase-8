import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Play, Sparkles } from "lucide-react";

export default function CinematicHero() {
  return (
    <section className="relative min-h-screen bg-monks-black text-white overflow-hidden">
      {/* Background Video Container */}
      <div className="absolute inset-0 z-0">
        <video
          className="w-full h-full object-cover opacity-30"
          autoPlay
          muted
          loop
          playsInline
          poster="/api/placeholder/1920/1080"
        >
          <source src="/videos/hero-background.mp4" type="video/mp4" />
          
          {/* Animated gradient fallback */}
          <div className="w-full h-full bg-gradient-to-br from-monks-black via-monks-dark-gray to-monks-medium-gray relative">
            <div className="absolute inset-0 bg-gradient-to-r from-monks-accent/5 via-transparent to-purple-500/5 animate-pulse"></div>
            {/* Floating geometric shapes */}
            <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-white/10 rotate-45 animate-float"></div>
            <div className="absolute top-1/3 right-1/3 w-24 h-24 border border-monks-accent/20 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
            <div className="absolute bottom-1/3 left-1/5 w-20 h-20 border border-white/5 rotate-12 animate-float" style={{ animationDelay: '4s' }}></div>
          </div>
        </video>
      </div>
      
      {/* Sophisticated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-monks-black/95 via-monks-black/80 to-monks-black/60 z-10"></div>
      
      {/* Content */}
      <div className="relative z-20 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
          <div className="max-w-6xl">
            {/* Monks-style intro line */}
            <div className="flex items-center gap-4 mb-12 animate-fade-in">
              <div className="w-20 h-px bg-gradient-to-r from-white/60 to-transparent"></div>
              <span className="text-white/80 font-light text-lg tracking-[0.2em] uppercase">
                The Wisdom Layer for Execution
              </span>
            </div>
            
            {/* Main headline - monks.com inspired */}
            <h1 className="text-8xl md:text-9xl lg:text-[12rem] font-bold mb-16 leading-[0.8] animate-fade-in tracking-tight">
              We are<br/>
              <span className="italic font-light text-transparent bg-clip-text bg-gradient-to-r from-white via-monks-accent to-white">
                Findawise
              </span>
            </h1>
            
            {/* Monks-style subheadline */}
            <p className="text-3xl md:text-4xl lg:text-5xl text-white/90 mb-20 max-w-5xl leading-[1.2] font-light animate-slide-up" style={{ animationDelay: '0.2s' }}>
              A comprehensive platform that connects the dots between 
              <span className="font-medium text-white"> data, automation, AI agents, and intelligent execution.</span>
            </p>
            
            {/* CTA Buttons - monks.com style */}
            <div className="flex flex-col sm:flex-row gap-8 mb-24 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <Link
                to="/signup"
                className="group bg-white text-monks-black px-12 py-6 rounded-full font-semibold text-2xl hover:bg-monks-accent hover:text-white transition-all duration-500 flex items-center justify-center gap-4 shadow-2xl hover:shadow-glow-xl"
              >
                Explore Our Work
                <ArrowUpRight size={28} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
              </Link>
              
              <Link
                to="/automation/pilot"
                className="group border-2 border-white/40 text-white px-12 py-6 rounded-full font-semibold text-2xl hover:border-white hover:bg-white hover:text-monks-black transition-all duration-500 flex items-center justify-center gap-4 backdrop-blur-sm"
              >
                Book 72h Pilot
              </Link>
              
              <button className="group border-2 border-monks-accent/60 text-monks-accent px-12 py-6 rounded-full font-semibold text-2xl hover:bg-monks-accent hover:text-white transition-all duration-500 flex items-center justify-center gap-4 backdrop-blur-sm">
                <Play size={28} className="group-hover:scale-110 transition-transform duration-300" />
                Watch Our Story
              </button>
            </div>
            
            {/* Key metrics - monks.com style */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-16 animate-slide-up" style={{ animationDelay: '0.6s' }}>
              <div className="text-center group">
                <div className="text-6xl lg:text-7xl font-bold text-white mb-4 group-hover:text-monks-accent transition-colors duration-500">350+</div>
                <div className="text-white/60 text-sm uppercase tracking-[0.3em] font-medium">Workflows</div>
              </div>
              <div className="text-center group">
                <div className="text-6xl lg:text-7xl font-bold text-white mb-4 group-hover:text-monks-accent transition-colors duration-500">10,000+</div>
                <div className="text-white/60 text-sm uppercase tracking-[0.3em] font-medium">Teams</div>
              </div>
              <div className="text-center group">
                <div className="text-6xl lg:text-7xl font-bold text-white mb-4 group-hover:text-monks-accent transition-colors duration-500">50+</div>
                <div className="text-white/60 text-sm uppercase tracking-[0.3em] font-medium">Countries</div>
              </div>
              <div className="text-center group">
                <div className="text-6xl lg:text-7xl font-bold text-white mb-4 group-hover:text-monks-accent transition-colors duration-500">15+</div>
                <div className="text-white/60 text-sm uppercase tracking-[0.3em] font-medium">Years</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Monks-style scroll indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <div className="w-8 h-14 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-2 h-6 bg-white/50 rounded-full mt-4 animate-pulse"></div>
        </div>
      </div>
      
      {/* Sophisticated floating elements */}
      <div className="absolute inset-0 z-5 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-monks-accent rounded-full animate-float opacity-60"></div>
        <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-white rounded-full animate-float opacity-40" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-1/3 left-1/5 w-2.5 h-2.5 bg-monks-accent rounded-full animate-float opacity-50" style={{ animationDelay: '4s' }}></div>
        <div className="absolute top-2/3 right-1/4 w-1.5 h-1.5 bg-white/60 rounded-full animate-float opacity-30" style={{ animationDelay: '6s' }}></div>
      </div>
    </section>
  );
}