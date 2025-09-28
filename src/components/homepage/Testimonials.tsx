import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Quote, Star, ArrowUpRight, Pause, Play } from "lucide-react";

const testimonials = [
  {
    id: "1",
    name: "Sarah Chen",
    role: "VP Operations",
    company: "TechFlow",
    quote: "Findawise transformed our operations completely. We now run 10x faster with half the manual work. The 72h pilot delivered results that exceeded our wildest expectations.",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    rating: 5,
    results: [
      { metric: "Efficiency", value: "10x" },
      { metric: "Manual Work", value: "-50%" },
      { metric: "ROI", value: "400%" }
    ]
  },
  {
    id: "2",
    name: "Marcus Rodriguez",
    role: "Founder & CEO",
    company: "GrowthLabs",
    quote: "The automation platform is incredible. Our MQL conversion jumped 23% in the first week, and the AI agents handle complex tasks that used to take our team hours.",
    avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    rating: 5,
    results: [
      { metric: "MQL Conversion", value: "+23%" },
      { metric: "Time Savings", value: "80%" },
      { metric: "Team Focus", value: "+150%" }
    ]
  },
  {
    id: "3",
    name: "Emily Watson",
    role: "Head of Revenue",
    company: "ScaleUp Inc",
    quote: "Finally, a platform that connects decision-making with execution. The workflow store saved us months of development time, and the results speak for themselves.",
    avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    rating: 5,
    results: [
      { metric: "Development Time", value: "-75%" },
      { metric: "Revenue Growth", value: "+45%" },
      { metric: "Decision Speed", value: "5x" }
    ]
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  React.useEffect(() => {
    if (!isAutoPlaying) return;

    const timer = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % testimonials.length);
    }, 8000);

    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const goToPrevious = () => {
    setCurrentIndex(prev => prev === 0 ? testimonials.length - 1 : prev - 1);
  };

  const goToNext = () => {
    setCurrentIndex(prev => (prev + 1) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-40 bg-white relative overflow-hidden">
      {/* Monks-style background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 right-20 w-[32rem] h-[32rem] bg-gradient-to-br from-monks-accent/5 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-purple-500/5 to-transparent rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="text-center mb-24">
          <div className="space-y-8">
            <div className="flex items-center justify-center gap-4">
              <div className="w-20 h-px bg-gradient-to-r from-transparent via-monks-accent to-transparent"></div>
              <span className="text-monks-accent font-light text-lg tracking-[0.2em] uppercase">
                Customer Stories
              </span>
              <div className="w-20 h-px bg-gradient-to-r from-monks-accent via-transparent to-transparent"></div>
            </div>
            
            <h2 className="text-8xl lg:text-9xl font-bold text-monks-black leading-[0.8] tracking-tight">
              Trusted by<br/>
              <span className="italic font-light">Innovators</span>
            </h2>
            
            <p className="text-3xl text-monks-gray max-w-4xl mx-auto leading-[1.4] font-light">
              Join thousands of teams already scaling with Findawise
            </p>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto">
          {/* Main Testimonial - Monks.com inspired */}
          <div className="bg-gradient-to-br from-monks-light-gray via-white to-monks-light-gray rounded-3xl p-16 lg:p-20 relative overflow-hidden shadow-2xl">
            {/* Sophisticated background pattern */}
            <div className="absolute top-0 right-0 w-[32rem] h-[32rem] bg-gradient-to-br from-monks-accent/3 to-transparent rounded-full -translate-y-64 translate-x-64"></div>
            
            <div className="relative">
              {/* Quote Icon - larger and more prominent */}
              <Quote size={120} className="text-monks-accent/10 mb-12" />
              
              {/* Rating */}
              <div className="flex items-center gap-3 mb-12">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={32}
                    className="text-yellow-500 fill-yellow-500"
                  />
                ))}
              </div>
              
              {/* Quote - monks.com typography */}
              <blockquote className="text-4xl lg:text-5xl font-medium text-monks-black mb-16 leading-[1.3] tracking-tight">
                "{currentTestimonial.quote}"
              </blockquote>
              
              {/* Results - more prominent */}
              <div className="grid grid-cols-3 gap-8 mb-16">
                {currentTestimonial.results.map((result, i) => (
                  <div key={i} className="text-center p-8 bg-white/80 rounded-3xl border border-monks-gray/10 shadow-subtle">
                    <div className="text-4xl font-bold text-monks-accent mb-3">{result.value}</div>
                    <div className="text-lg text-monks-gray font-medium">{result.metric}</div>
                  </div>
                ))}
              </div>
              
              {/* Author - monks.com style */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-8">
                  <img
                    src={currentTestimonial.avatar}
                    alt={currentTestimonial.name}
                    className="w-24 h-24 rounded-full object-cover shadow-xl"
                  />
                  <div>
                    <p className="text-3xl font-bold text-monks-black">{currentTestimonial.name}</p>
                    <p className="text-xl text-monks-gray font-light">{currentTestimonial.role}</p>
                    <p className="text-xl text-monks-accent font-semibold">{currentTestimonial.company}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-6">
                  <button
                    onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                    className="p-4 bg-monks-light-gray rounded-full hover:bg-monks-accent hover:text-white transition-all duration-300"
                  >
                    {isAutoPlaying ? <Pause size={24} /> : <Play size={24} />}
                  </button>
                </div>
              </div>
            </div>
            
            {/* Navigation - monks.com style */}
            <button
              onClick={goToPrevious}
              className="absolute left-8 top-1/2 transform -translate-y-1/2 p-5 bg-white/90 hover:bg-white rounded-full shadow-2xl transition-all duration-300 group"
            >
              <ChevronLeft size={28} className="text-monks-black group-hover:text-monks-accent" />
            </button>
            
            <button
              onClick={goToNext}
              className="absolute right-8 top-1/2 transform -translate-y-1/2 p-5 bg-white/90 hover:bg-white rounded-full shadow-2xl transition-all duration-300 group"
            >
              <ChevronRight size={28} className="text-monks-black group-hover:text-monks-accent" />
            </button>
          </div>
          
          {/* Dots - more sophisticated */}
          <div className="flex items-center justify-center gap-6 mt-16">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`transition-all duration-500 ${
                  i === currentIndex 
                    ? 'w-16 h-4 bg-monks-accent rounded-full' 
                    : 'w-4 h-4 bg-monks-gray/30 hover:bg-monks-gray/50 rounded-full'
                }`}
              />
            ))}
          </div>
          
          {/* View All Link */}
          <div className="text-center mt-16">
            <Link
              to="/testimonials"
              className="inline-flex items-center gap-3 text-monks-gray hover:text-monks-black transition-colors duration-300 font-medium text-xl group"
            >
              View All Stories
              <ArrowUpRight size={20} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}