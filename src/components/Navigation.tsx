import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { MegaMenu } from './MegaMenu';
import { useNavigate } from 'react-router-dom';

interface NavigationProps {
  className?: string;
}

const navigationTabs = [
  { id: 'services', label: 'Services', hasDropdown: true },
  { id: 'industries', label: 'Industries', hasDropdown: true },
  { id: 'solutions', label: 'Solutions', hasDropdown: true },
  { id: 'about', label: 'About Us', hasDropdown: true },
  { id: 'careers', label: 'Careers', hasDropdown: true },
];

export function Navigation({ className }: NavigationProps) {
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [isHovering, setIsHovering] = useState(false);
  const navigate = useNavigate();

  const handleTabHover = (tabId: string) => {
    setActiveTab(tabId);
    setIsHovering(true);
  };

  const handleTabLeave = () => {
    setIsHovering(false);
    setTimeout(() => {
      if (!isHovering) setActiveTab(null);
    }, 300);
  };

  const handleMenuEnter = () => setIsHovering(true);
  const handleMenuLeave = () => {
    setIsHovering(false);
    setTimeout(() => {
      if (!isHovering) setActiveTab(null);
    }, 300);
  };

  // ✅ Go to /talk instead of /contact
  const handleLetsTalkClick = () => {
    navigate('/talk');
  };

  return (
    <>
      <nav className={`relative bg-nav border-b border-nav-border ${className}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <div
                className="flex items-center cursor-pointer"
                onMouseEnter={() => {
                  setActiveTab(null);   // ✅ Close MegaMenu
                  navigate("/");        // ✅ Always go home
                }}
              >
                <img
                  src="/lovable-uploads/6ff523b0-c598-4e31-a954-79314250349a.png"
                  alt="Alphaleo"
                  className="h-8 w-auto"
                />
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {navigationTabs.map((tab) => (
                  <div
                    key={tab.id}
                    className="relative"
                    onMouseEnter={() => handleTabHover(tab.id)}
                    onMouseLeave={handleTabLeave}
                  >
                    <button className="nav-link group flex items-center px-3 py-2 text-sm font-medium text-nav-foreground hover:bg-nav-hover hover:text-primary transition-all duration-200 rounded-md">
                      {tab.label}
                      {tab.hasDropdown && (
                        <ChevronDown className="ml-1 h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mega Menu */}
        {activeTab && (
          <div
            className="absolute top-full left-0 w-full z-50 animate-fade-in"
            onMouseEnter={handleMenuEnter}
            onMouseLeave={handleMenuLeave}
          >
            <MegaMenu activeTab={activeTab} />
          </div>
        )}
      </nav>

      {/* ✅ Fixed Bottom-Right Button */}
      <button
        className="fixed bottom-6 right-6 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-full shadow-lg transition-transform duration-200 hover:scale-105 z-50"
        onClick={handleLetsTalkClick}
      >
        Let's Talk
      </button>
    </>
  );
}
