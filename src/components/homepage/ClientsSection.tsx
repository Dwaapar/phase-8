import React from "react";

const clients = [
  "Adobe", "Microsoft", "Google", "Amazon", "Netflix", "Spotify", 
  "Nike", "Adidas", "Coca-Cola", "McDonald's", "Samsung", "Apple"
];

export default function ClientsSection() {
  return (
    <section className="py-24 bg-white border-y border-monks-gray/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <p className="text-2xl text-monks-gray font-light tracking-wide">
            Trusted by industry leaders
          </p>
        </div>
        
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll">
            {[...clients, ...clients].map((client, i) => (
              <div key={i} className="flex-shrink-0 mx-12 lg:mx-16">
                <div className="w-40 h-20 bg-monks-light-gray/50 rounded-2xl flex items-center justify-center group hover:bg-monks-light-gray transition-colors duration-300">
                  <img
                    src={`/images/clients/${client.toLowerCase()}.png`}
                    alt={client}
                    className="max-w-full max-h-full object-contain opacity-40 group-hover:opacity-70 transition-opacity duration-300 filter grayscale"
                    onError={(e) => {
                      // Fallback text with monks.com styling
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextElementSibling.style.display = 'flex';
                    }}
                  />
                  <div className="text-center items-center justify-center flex-col" style={{ display: 'none' }}>
                    <p className="text-lg text-monks-gray font-semibold tracking-wide">
                      {client}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}