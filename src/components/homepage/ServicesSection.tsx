import React from "react";

const services = [
  {
    title: "Automation Services",
    description: "Custom automation solutions built and maintained by our expert team.",
    icon: "⚡"
  },
  {
    title: "Workflow Store",
    description: "350+ pre-built workflows with one-click deployment and ongoing support.",
    icon: "🔄"
  },
  {
    title: "AI Agents",
    description: "Intelligent agents that think, learn, and act autonomously for your business.",
    icon: "🤖"
  },
  {
    title: "Decision Platform",
    description: "Cut through complexity with intelligent decision-making tools and guidance.",
    icon: "🎯"
  },
];

export default function ServicesSection() {
  return (
    <section className="py-40 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-24">
          <div className="space-y-8">
            <div className="flex items-center justify-center gap-4">
              <div className="w-20 h-px bg-gradient-to-r from-transparent via-monks-black to-transparent"></div>
              <span className="text-monks-black font-light text-lg tracking-[0.2em] uppercase">
                What We Do
              </span>
              <div className="w-20 h-px bg-gradient-to-r from-monks-black via-transparent to-transparent"></div>
            </div>
            
            <h2 className="text-8xl lg:text-9xl font-bold text-monks-black leading-[0.8] tracking-tight">
              What We<br/>
              <span className="italic font-light">Do</span>
            </h2>
            
            <p className="text-3xl text-monks-gray max-w-5xl mx-auto leading-[1.4] font-light">
              We help businesses navigate the complex automation landscape with integrated solutions 
              that span decision-making, workflow automation, AI agents, and intelligent execution.
            </p>
          </div>
        </div>
        
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <div key={i} className="group text-center animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="mb-10">
                <div className="w-24 h-24 bg-monks-light-gray rounded-3xl flex items-center justify-center mx-auto group-hover:bg-monks-black transition-all duration-500 shadow-lg">
                  <div className="text-4xl group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-monks-black mb-6 group-hover:text-monks-accent transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-xl text-monks-gray leading-relaxed font-light">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}