import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "SaaS Lead Automation",
    client: "TechFlow",
    category: "Revenue Operations",
    result: "23% MQL uplift in 72 hours",
    image: "project1",
  },
  {
    title: "E-commerce Support Bot",
    client: "ShopSmart",
    category: "Customer Success",
    result: "60% reduction in tickets",
    image: "project2",
  },
  {
    title: "Fintech Compliance Suite",
    client: "PayForward",
    category: "Risk & Compliance",
    result: "100% regulatory compliance",
    image: "project3",
  },
  {
    title: "Healthcare Workflow",
    client: "MedCenter",
    category: "Operations",
    result: "40% faster patient processing",
    image: "project4",
  },
];

export default function WorkShowcase() {
  return (
    <section className="section-spacing bg-monks-light-gray">
      <div className="max-width-container">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-display font-bold text-monks-black mb-4">
              Our Work
            </h2>
            <p className="text-xl text-monks-text-gray max-w-2xl">
              Discover how we've helped businesses transform their operations 
              and achieve measurable results.
            </p>
          </div>
          <Link
            to="/case-studies"
            className="hidden lg:flex items-center gap-2 text-monks-black hover:text-monks-text-gray transition-colors duration-300 font-medium"
          >
            View All Case Studies
            <ArrowUpRight size={20} />
          </Link>
        </div>
        
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, i) => (
            <div key={i} className="group cursor-pointer animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
              {/* 
                IMAGE PLACEMENT INSTRUCTIONS:
                1. Download case study/project images from monks.com work section
                2. Place them in public/images/projects/
                3. Name them: project1.jpg, project2.jpg, project3.jpg, project4.jpg
                4. Should be: 
                   - 800x600px aspect ratio
                   - High-quality screenshots or mockups
                   - Professional, clean composition
                   - Shows the actual work/results
              */}
              <div className="aspect-[4/3] bg-monks-medium-gray rounded-2xl mb-6 overflow-hidden relative">
                <img
                  src={`/images/projects/${project.image}.jpg`}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    // Fallback placeholder
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling.style.display = 'flex';
                  }}
                />
                <div className="w-full h-full flex items-center justify-center text-white" style={{ display: 'none' }}>
                  <div className="text-center">
                    <div className="text-4xl mb-4">📊</div>
                    <p className="text-lg">{project.title}</p>
                    <p className="text-sm mt-2 text-monks-gray">
                      REPLACE WITH MONKS.COM IMAGE:<br/>
                      Download from monks.com work section<br/>
                      Place in /public/images/projects/{project.image}.jpg<br/>
                      800x600px, professional case study visual
                    </p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-monks-black/0 group-hover:bg-monks-black/20 transition-all duration-300"></div>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-monks-text-gray uppercase tracking-wider">
                  {project.category}
                </p>
                <h3 className="text-2xl font-bold text-monks-black group-hover:text-monks-text-gray transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-monks-text-gray">
                  {project.client}
                </p>
                <p className="text-monks-black font-medium">
                  {project.result}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12 lg:hidden">
          <Link
            to="/case-studies"
            className="flex items-center gap-2 text-monks-black hover:text-monks-text-gray transition-colors duration-300 font-medium mx-auto"
          >
            View All Case Studies
            <ArrowUpRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}