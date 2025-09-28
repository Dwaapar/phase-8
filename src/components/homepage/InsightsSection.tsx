import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Calendar } from "lucide-react";

const insights = [
  {
    title: "The Future of Business Automation",
    excerpt: "How emerging technologies are reshaping business strategies and automation in 2025.",
    category: "Automation",
    date: "Dec 15, 2024",
    readTime: "5 min read",
    image: "insight1"
  },
  {
    title: "AI Agents vs Traditional Chatbots",
    excerpt: "Exploring the key differences between AI agents and traditional automation solutions.",
    category: "AI Technology",
    date: "Dec 12, 2024",
    readTime: "7 min read",
    image: "insight2"
  },
  {
    title: "ROI of Intelligent Automation",
    excerpt: "Measuring the real impact of automation on business performance and growth.",
    category: "Business Strategy",
    date: "Dec 10, 2024",
    readTime: "6 min read",
    image: "insight3"
  },
];

export default function InsightsSection() {
  return (
    <section className="section-spacing bg-monks-black text-white">
      <div className="max-width-container">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-display font-bold mb-4">
              Insights & Thinking
            </h2>
            <p className="text-xl text-monks-gray max-w-2xl">
              Stay ahead with our latest perspectives on automation, 
              AI technology, and business transformation.
            </p>
          </div>
          <Link
            to="/blog"
            className="hidden lg:flex items-center gap-2 text-white hover:text-monks-gray transition-colors duration-300 font-medium"
          >
            View All Insights
            <ArrowUpRight size={20} />
          </Link>
        </div>
        
        <div className="grid-auto-fit-cards">
          {insights.map((insight, i) => (
            <article key={i} className="group cursor-pointer animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
              {/* 
                IMAGE PLACEMENT INSTRUCTIONS:
                1. Download blog/insight images from monks.com insights section
                2. Place them in public/images/insights/
                3. Name them: insight1.jpg, insight2.jpg, insight3.jpg
                4. Should be: 
                   - 600x450px aspect ratio
                   - High-quality article hero images
                   - Professional, relevant to content
                   - Dark/moody aesthetic matching monks.com
              */}
              <div className="aspect-[4/3] bg-monks-medium-gray rounded-2xl mb-6 overflow-hidden relative">
                <img
                  src={`/images/insights/${insight.image}.jpg`}
                  alt={insight.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    // Fallback placeholder
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling.style.display = 'flex';
                  }}
                />
                <div className="w-full h-full flex items-center justify-center text-monks-gray" style={{ display: 'none' }}>
                  <div className="text-center">
                    <div className="text-4xl mb-4">📰</div>
                    <p className="text-lg">Insight Article</p>
                    <p className="text-sm mt-2">
                      REPLACE WITH MONKS.COM IMAGE:<br/>
                      Download from monks.com insights section<br/>
                      Place in /public/images/insights/{insight.image}.jpg<br/>
                      600x450px, professional article image
                    </p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-monks-black/0 group-hover:bg-monks-black/20 transition-all duration-300"></div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-4 text-sm text-monks-gray">
                  <span className="px-3 py-1 bg-monks-medium-gray rounded-full">
                    {insight.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    {insight.date}
                  </div>
                  <span>{insight.readTime}</span>
                </div>
                
                <h3 className="text-xl font-bold group-hover:text-monks-gray transition-colors duration-300">
                  {insight.title}
                </h3>
                
                <p className="text-monks-gray leading-relaxed">
                  {insight.excerpt}
                </p>
                
                <div className="flex items-center gap-2 text-white group-hover:text-monks-gray transition-colors duration-300 font-medium pt-2">
                  Read More
                  <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                </div>
              </div>
            </article>
          ))}
        </div>
        
        <div className="text-center mt-12 lg:hidden">
          <Link
            to="/blog"
            className="flex items-center gap-2 text-white hover:text-monks-gray transition-colors duration-300 font-medium mx-auto"
          >
            View All Insights
            <ArrowUpRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}