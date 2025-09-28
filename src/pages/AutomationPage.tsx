import React from "react";
import { Bot, Zap, Clock, CheckCircle } from "lucide-react";

export default function AutomationPage() {
  const services = [
    {
      title: "Lead Routing",
      description: "Intelligent lead distribution and scoring",
      icon: Zap,
      features: ["Real-time scoring", "Multi-channel routing", "CRM integration"]
    },
    {
      title: "Finance Operations",
      description: "Automated financial workflows and reporting",
      icon: CheckCircle,
      features: ["Invoice processing", "Expense tracking", "Budget alerts"]
    },
    {
      title: "Ticket Triage",
      description: "Smart support ticket categorization",
      icon: Bot,
      features: ["Auto-categorization", "Priority scoring", "Agent assignment"]
    },
    {
      title: "KPI Reporting",
      description: "Automated performance dashboards",
      icon: Clock,
      features: ["Real-time metrics", "Custom dashboards", "Alert systems"]
    }
  ];

  return (
    <div className="pt-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Automation Services</h1>
          <p className="text-xl text-mist max-w-3xl mx-auto">
            We build, deploy, and maintain custom automation solutions for your business. 
            Book a 72-hour pilot and see immediate results.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-16">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div key={i} className="bg-slate/80 rounded-xl2 p-6 border border-white/5">
                <div className="w-12 h-12 bg-gradient-to-r from-indigo to-violet rounded-lg flex items-center justify-center mb-4">
                  <Icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-mist mb-4">{service.description}</p>
                <ul className="space-y-1">
                  {service.features.map((feature, j) => (
                    <li key={j} className="text-sm text-mist flex items-center gap-2">
                      <span className="text-emerald">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-indigo to-violet rounded-xl2 p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg mb-6">Book a 72-hour pilot and see your first automation go live</p>
          <button className="bg-ink px-8 py-3 rounded-xl font-semibold hover:bg-slate transition-colors">
            Book Your Pilot
          </button>
        </div>
      </div>
    </div>
  );
}