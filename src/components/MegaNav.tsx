import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, User, ChevronDown } from 'lucide-react';

interface MegaNavProps {
  onSignIn: () => void;
  onSignUp: () => void;
}

const megaNavItems = [
  {
    label: 'Automation Services',
    href: '/automation',
    megaMenu: {
      sections: [
        {
          title: '72h Pilot Build',
          links: [
            { label: 'Book Pilot', href: '/automation/pilot' },
            { label: 'Engagement Model & SLAs', href: '/automation' },
          ]
        },
        {
          title: 'Use Cases',
          links: [
            { label: 'Lead Routing', href: '/automation/use-cases/lead-routing' },
            { label: 'Finance Ops', href: '/automation/use-cases/finance-ops' },
            { label: 'Ticket Triage', href: '/automation/use-cases/ticket-triage' },
            { label: 'KPI Reporting', href: '/automation/use-cases/kpi-reporting' },
          ]
        }
      ]
    }
  },
  {
    label: 'Workflow Store',
    href: '/workflows',
    megaMenu: {
      sections: [
        {
          title: 'Browse',
          links: [
            { label: 'All Workflows', href: '/workflows' },
            { label: 'How 1-Click Deploy Works', href: '/workflows/how-it-works' },
          ]
        },
        {
          title: 'By Department',
          links: [
            { label: 'Sales', href: '/workflows?dept=sales' },
            { label: 'Support', href: '/workflows?dept=support' },
            { label: 'Operations', href: '/workflows?dept=ops' },
            { label: 'Finance', href: '/workflows?dept=finance' },
            { label: 'Marketing', href: '/workflows?dept=marketing' },
          ]
        }
      ]
    }
  },
  {
    label: 'Digital Assets',
    href: '/assets',
    megaMenu: {
      sections: [
        {
          title: 'Asset Types',
          links: [
            { label: 'Prompt Packs', href: '/assets?type=prompts' },
            { label: 'Datasets', href: '/assets?type=datasets' },
            { label: 'Playbooks & Design Kits', href: '/assets?type=playbooks' },
          ]
        }
      ]
    }
  },
  {
    label: 'AI Agents',
    href: '/agents',
    megaMenu: {
      sections: [
        {
          title: 'Agent Types',
          links: [
            { label: 'SDR Agent', href: '/agents?type=sdr' },
            { label: 'Support Agent', href: '/agents?type=support' },
            { label: 'Operations Agent', href: '/agents?type=ops' },
          ]
        },
        {
          title: 'Deployment',
          links: [
            { label: 'Managed vs Self-host', href: '/agents/managed' },
            { label: 'Runbooks & Guardrails', href: '/agents/self-host' },
          ]
        }
      ]
    }
  },
  {
    label: 'Affiliate Hub',
    href: '/affiliate',
    megaMenu: {
      sections: [
        {
          title: 'Features',
          links: [
            { label: 'Smart Links & Creatives', href: '/affiliate' },
            { label: 'Real-time EPC/CVR', href: '/affiliate' },
          ]
        },
        {
          title: 'Compliance',
          links: [
            { label: 'Compliance & Disclosures', href: '/affiliate/learn/compliance' },
          ]
        }
      ]
    }
  },
  {
    label: 'Decision Platform',
    href: '/decision',
    megaMenu: {
      sections: [
        {
          title: 'Tools',
          links: [
            { label: 'Best-X-for-Y Guides', href: '/decision/guides' },
            { label: 'Comparisons', href: '/decision/comparisons' },
            { label: 'Adaptive Quiz', href: '/decision/quiz' },
          ]
        }
      ]
    }
  },
  {
    label: 'Services & Tools',
    href: '/tools',
    megaMenu: {
      sections: [
        {
          title: 'Professional Tools',
          links: [
            { label: 'Resume Maker', href: '/tools/resume' },
            { label: 'Cover Letter', href: '/tools/cover-letter' },
            { label: 'Portfolio', href: '/tools/portfolio' },
            { label: 'Email Optimizer', href: '/tools/email-optimizer' },
          ]
        }
      ]
    }
  },
  {
    label: 'Enterprise',
    href: '/industries',
    megaMenu: {
      sections: [
        {
          title: 'Industries',
          links: [
            { label: 'SaaS', href: '/industries/saas' },
            { label: 'eCommerce', href: '/industries/ecommerce' },
            { label: 'Fintech', href: '/industries/fintech' },
            { label: 'Healthcare', href: '/industries/healthcare' },
            { label: 'Education', href: '/industries/education' },
            { label: 'Services', href: '/industries/services' },
          ]
        },
        {
          title: 'Solutions',
          links: [
            { label: 'Revenue Ops', href: '/solutions?type=revenue' },
            { label: 'Support Ops', href: '/solutions?type=support' },
            { label: 'Finance Ops', href: '/solutions?type=finance' },
            { label: 'Marketing Ops', href: '/solutions?type=marketing' },
          ]
        },
        {
          title: 'Platform',
          links: [
            { label: 'Platform', href: '/platform' },
            { label: 'Integrations', href: '/integrations' },
            { label: 'Security Center', href: '/security-center' },
            { label: 'Security', href: '/security' },
            { label: 'Compliance', href: '/compliance' },
            { label: 'Pricing', href: '/pricing' },
          ]
        }
      ]
    }
  },
  {
    label: 'Resources',
    href: '/blog',
    megaMenu: {
      sections: [
        {
          title: 'Content',
          links: [
            { label: 'Blog', href: '/blog' },
            { label: 'Case Studies', href: '/case-studies' },
            { label: 'Guides', href: '/guides' },
          ]
        },
        {
          title: 'Documentation',
          links: [
            { label: 'Docs', href: '/docs' },
            { label: 'API Reference', href: '/api' },
            { label: 'Templates', href: '/templates' },
            { label: 'Changelog', href: '/changelog' },
            { label: 'Status', href: '/status' },
          ]
        },
        {
          title: 'Community',
          links: [
            { label: 'Community Hub', href: '/community' },
            { label: 'University', href: '/university' },
            { label: 'Partnerships', href: '/partnerships' },
          ]
        }
      ]
    }
  }
];

export default function MegaNav({ onSignIn, onSignUp }: MegaNavProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setActiveMegaMenu(null);
  }, [location]);

  const handleMegaMenuEnter = (label: string) => {
    setActiveMegaMenu(label);
  };

  const handleMegaMenuLeave = () => {
    setActiveMegaMenu(null);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-elevated' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl sm:text-3xl font-bold text-monks-black hover:text-monks-accent transition-colors duration-300">
              <span className="font-light">Find</span><span className="italic">awise</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {megaNavItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.megaMenu && handleMegaMenuEnter(item.label)}
                onMouseLeave={handleMegaMenuLeave}
              >
                <Link
                  to={item.href}
                  className="flex items-center space-x-1 text-monks-black hover:text-monks-accent px-2 lg:px-3 py-2 text-sm font-medium transition-colors duration-300"
                >
                  <span>{item.label}</span>
                  {item.megaMenu && <ChevronDown size={12} className="lg:w-3.5 lg:h-3.5" />}
                </Link>
                
                {/* Mega Menu */}
                {item.megaMenu && activeMegaMenu === item.label && (
                  <div className="absolute top-full left-0 mt-1 w-80 lg:w-96 bg-white shadow-elevated rounded-xl lg:rounded-2xl border border-monks-gray/10 py-4 lg:py-6 z-50">
                    <div className="grid gap-4 lg:gap-6 px-4 lg:px-6">
                      {item.megaMenu.sections.map((section, i) => (
                        <div key={i}>
                          <h4 className="font-semibold text-monks-black mb-2 lg:mb-3 text-xs lg:text-sm uppercase tracking-wider">
                            {section.title}
                          </h4>
                          <ul className="space-y-2">
                            {section.links.map((link, j) => (
                              <li key={j}>
                                <Link
                                  to={link.href}
                                  className="block text-monks-gray hover:text-monks-accent transition-colors duration-300 text-xs lg:text-sm py-1"
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-3 xl:space-x-4">
            <button className="p-2 text-monks-gray hover:text-monks-black transition-colors duration-300">
              <Search size={18} className="xl:w-5 xl:h-5" />
            </button>
            <button
              onClick={onSignIn}
              className="flex items-center space-x-1 text-monks-gray hover:text-monks-black transition-colors duration-300"
            >
              <User size={14} className="xl:w-4 xl:h-4" />
              <span className="text-xs xl:text-sm">Sign In</span>
            </button>
            <button
              onClick={onSignUp}
              className="bg-monks-black hover:bg-monks-accent text-white px-4 xl:px-6 py-2 rounded-full text-xs xl:text-sm font-medium transition-all duration-300"
            >
              Get Started Free
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-monks-gray hover:text-monks-black hover:bg-monks-light-gray focus:outline-none transition-colors duration-300"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-monks-gray/10 bg-white">
          <div className="px-4 sm:px-6 py-4 space-y-3 max-h-80 sm:max-h-96 overflow-y-auto">
            {megaNavItems.map((item) => (
              <div key={item.label}>
                <Link
                  to={item.href}
                  className="block text-monks-black hover:text-monks-accent py-2 text-sm sm:text-base font-medium transition-colors duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </div>
            ))}
            
            <div className="pt-3 sm:pt-4 border-t border-monks-gray/10 space-y-3">
              <button
                onClick={() => {
                  onSignIn();
                  setIsMenuOpen(false);
                }}
                className="w-full text-left text-monks-black hover:text-monks-accent py-2 text-sm sm:text-base font-medium transition-colors duration-300"
              >
                Sign In
              </button>
              <button
                onClick={() => {
                  onSignUp();
                  setIsMenuOpen(false);
                }}
                className="w-full bg-monks-black hover:bg-monks-accent text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm sm:text-base font-medium transition-all duration-300"
              >
                Get Started Free
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}