import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface MegaMenuProps {
  activeTab: string;
}

interface MenuSection {
  id: string;
  title: string;
  description?: string;
}

interface MenuContent {
  tagline: string;
  subtitle: string;
  sections: MenuSection[];
  defaultContent: {
    title: string;
    description: string;
    quote?: string;
    author?: string;
    sections?: Array<{ title: string; description: string }>;
  };
  sectionContent: {
    [key: string]: {
      title: string;
      description: string;
      quote?: string;
      author?: string;
      sections?: Array<{ title: string; description: string }>;
    };
  };
}

const megaMenuData: { [key: string]: MenuContent } = {
  services: {
    tagline: "Excellence in Every Service",
    subtitle: "Comprehensive technology solutions tailored to your business needs",
    sections: [
      { id: 'consulting', title: 'Technology Consulting', description: 'Strategic guidance for digital transformation' },
      { id: 'development', title: 'Custom Development', description: 'Tailored software solutions' },
      { id: 'cloud', title: 'Cloud Services', description: 'Scalable cloud infrastructure' },
      { id: 'qa', title: 'Quality Assurance', description: 'Comprehensive testing services' },
      { id: 'maintenance', title: 'Support & Maintenance', description: '24/7 technical support' },
    ],
    defaultContent: {
      title: "Technology Excellence",
      description: "We deliver cutting-edge technology solutions that drive business growth and innovation across all industries.",
      quote: "Transforming businesses through innovative technology solutions.",
      author: "Service Excellence Team"
    },
    sectionContent: {
      consulting: {
        title: "Strategic Technology Consulting",
        description: "Navigate digital transformation with expert guidance and strategic planning tailored to your business objectives.",
        quote: "Strategic thinking meets technological innovation.",
        author: "Consulting Team"
      },
      development: {
        title: "Custom Software Development",
        description: "Build scalable, secure, and innovative software solutions using cutting-edge technologies and best practices.",
        quote: "Crafting code that powers business success.",
        author: "Development Team"
      },
      cloud: {
        title: "Cloud Infrastructure Services",
        description: "Migrate, optimize, and manage your cloud infrastructure with industry-leading practices and security measures.",
        quote: "Your journey to the cloud, simplified.",
        author: "Cloud Specialists"
      },
      qa: {
        title: "Quality Assurance Excellence",
        description: "Ensure software quality with comprehensive testing strategies, automation, and continuous quality improvement.",
        quote: "Quality is not an act, it's a habit.",
        author: "QA Excellence Team"
      },
      maintenance: {
        title: "Support & Maintenance",
        description: "Keep your systems running smoothly with proactive monitoring, updates, and 24/7 technical support.",
        quote: "Always there when you need us most.",
        author: "Support Team"
      }
    }
  },
  industries: {
    tagline: "Where Tradition Meets Tomorrow",
    subtitle: "Steer through the ever-changing landscape with our industry expertise",
    sections: [
      { id: 'media', title: 'Media & Advertising', description: 'Digital marketing solutions' },
      { id: 'software', title: 'Software & Hi-Tech', description: 'Technology innovation' },
      { id: 'travel', title: 'Travel & Hospitality', description: 'Customer experience solutions' },
      { id: 'retail', title: 'Retail', description: 'E-commerce and retail tech' },
      { id: 'logistics', title: 'Supply Chain & Logistics', description: 'Operational efficiency' },
      { id: 'healthcare', title: 'Healthcare & Life Sciences', description: 'Digital health solutions' },
      { id: 'fintech', title: 'FinTech', description: 'Financial technology innovation' },
    ],
    defaultContent: {
      title: "Industry Leadership",
      description: "We are unwavering in our pursuit of delivering consistently exceptional results for our customers, building trust, and nurturing enduring relationships.",
      quote: "Consistent Delivery Experience",
      author: "Industry Experts"
    },
    sectionContent: {
      media: {
        title: "Media & Advertising Excellence",
        description: "Transform your digital presence with innovative media solutions and data-driven advertising strategies.",
        quote: "Creating engaging experiences in the digital age.",
        author: "Media Solutions Team"
      },
      software: {
        title: "Software & Hi-Tech Innovation",
        description: "Drive technological advancement with cutting-edge software development and high-tech solutions.",
        quote: "Innovation is our DNA.",
        author: "Technology Leaders"
      },
      travel: {
        title: "Travel & Hospitality Solutions",
        description: "Enhance customer experiences with personalized travel solutions and hospitality management systems.",
        quote: "Making every journey memorable.",
        author: "Travel Tech Experts"
      },
      retail: {
        title: "Retail Transformation",
        description: "Revolutionize retail experiences with omnichannel solutions and advanced e-commerce platforms.",
        quote: "Retail reimagined for the digital age.",
        author: "Retail Innovation Team"
      },
      logistics: {
        title: "Supply Chain Excellence",
        description: "Optimize operations with intelligent logistics solutions and supply chain management systems.",
        quote: "Efficiency in every mile.",
        author: "Logistics Specialists"
      },
      healthcare: {
        title: "Healthcare Innovation",
        description: "Advance healthcare delivery with secure, compliant, and innovative digital health solutions.",
        quote: "Technology healing the world.",
        author: "Healthcare IT Team"
      },
      fintech: {
        title: "Financial Technology",
        description: "Secure, scalable, and innovative financial solutions that meet regulatory requirements and drive growth.",
        quote: "Building the future of finance.",
        author: "FinTech Specialists"
      }
    }
  },
  solutions: {
    tagline: "Solutions That Scale",
    subtitle: "Comprehensive solutions designed for enterprise growth",
    sections: [
      { id: 'enterprise', title: 'Enterprise Solutions', description: 'Large-scale system integration' },
      { id: 'mobile', title: 'Mobile Applications', description: 'Cross-platform mobile development' },
      { id: 'analytics', title: 'Data Analytics', description: 'Business intelligence solutions' },
      { id: 'security', title: 'Cybersecurity', description: 'Comprehensive security solutions' },
      { id: 'automation', title: 'Process Automation', description: 'Workflow optimization' },
    ],
    defaultContent: {
      title: "Scalable Solutions",
      description: "Comprehensive solutions that grow with your business, ensuring long-term success and adaptability.",
      quote: "Solutions designed for tomorrow's challenges.",
      author: "Solutions Architecture Team"
    },
    sectionContent: {
      enterprise: {
        title: "Enterprise-Grade Solutions",
        description: "Robust, scalable solutions designed for large organizations with complex requirements and high-volume operations.",
        quote: "Enterprise strength, startup agility.",
        author: "Enterprise Solutions Team"
      },
      mobile: {
        title: "Mobile-First Applications",
        description: "Native and cross-platform mobile applications that deliver exceptional user experiences across all devices.",
        quote: "Mobile experiences that matter.",
        author: "Mobile Development Team"
      },
      analytics: {
        title: "Data-Driven Insights",
        description: "Transform your data into actionable insights with advanced analytics, machine learning, and business intelligence.",
        quote: "Data is the new oil, insights are the refined fuel.",
        author: "Analytics Team"
      },
      security: {
        title: "Cybersecurity Excellence",
        description: "Protect your digital assets with comprehensive security solutions, threat detection, and compliance management.",
        quote: "Security is not a product, but a process.",
        author: "Security Specialists"
      },
      automation: {
        title: "Intelligent Automation",
        description: "Streamline operations with intelligent process automation, reducing costs and improving efficiency.",
        quote: "Automation amplifies human potential.",
        author: "Automation Experts"
      }
    }
  },
  about: {
    tagline: "People. Passion. Perfection.",
    subtitle: "Welcome to Cybage, a global leader in Digital Product Engineering Services. Join us in redefining success and excellence in the ever-evolving world of technology.",
    sections: [
      { id: 'company', title: 'Company Overview', description: 'Our mission and values' },
      { id: 'newsroom', title: 'Newsroom', description: 'Latest news and updates' },
      { id: 'resource', title: 'Resource Center', description: 'Knowledge and insights' },
    ],
    defaultContent: {
      title: "Resource Center",
      description: "Moving our best ideas forward.",
      quote: "Unlock a wealth of knowledge at Cybage's Resource Center! Dive into our collection of insightful Case Studies, White Papers, and Success Stories.",
      author: "Knowledge Team"
    },
    sectionContent: {
      company: {
        title: "Company Overview",
        description: "Founded on principles of innovation and excellence, we've grown from a small startup to a global technology leader.",
        quote: "Innovation through collaboration.",
        author: "Founding Vision"
      },
      newsroom: {
        title: "Newsroom",
        description: "Stay updated with the latest news, announcements, and insights from Cybage's journey of innovation.",
        quote: "Sharing our story, one milestone at a time.",
        author: "Communications Team"
      },
      resource: {
        title: "Resource Center",
        description: "Access our comprehensive collection of resources including insightful case studies, white papers, success stories, and industry publications.",
        quote: "Knowledge is power when shared.",
        author: "Content Strategy Team",
        sections: [
          { title: "Blogs", description: "Latest insights and thought leadership" },
          { title: "White Papers", description: "In-depth industry analysis" },
          { title: "Success Stories", description: "Client success case studies" },
          { title: "Cybage Times", description: "Company newsletter and updates" }
        ]
      }
    }
  },
  careers: {
    tagline: "Join Our Journey",
    subtitle: "Build your career with a team that values innovation and growth",
    sections: [
      { id: 'opportunities', title: 'Current Opportunities', description: 'Open positions worldwide' },
      { id: 'benefits', title: 'Benefits & Perks', description: 'Comprehensive benefits package' },
      { id: 'development', title: 'Career Development', description: 'Growth and learning opportunities' },
      { id: 'intern', title: 'Internship Program', description: 'Start your tech career' },
      { id: 'life', title: 'Life at Cybage', description: 'Employee experiences' },
    ],
    defaultContent: {
      title: "Your Career Awaits",
      description: "Join a team of passionate professionals dedicated to innovation, growth, and making a meaningful impact.",
      quote: "Where talent meets opportunity.",
      author: "Talent Acquisition Team"
    },
    sectionContent: {
      opportunities: {
        title: "Current Opportunities",
        description: "Explore exciting career opportunities across technology, consulting, and innovation roles worldwide.",
        quote: "Your next adventure starts here.",
        author: "Recruitment Team"
      },
      benefits: {
        title: "Benefits & Perks",
        description: "Comprehensive benefits package including health insurance, flexible work arrangements, and professional development.",
        quote: "Investing in our people's success.",
        author: "People Operations"
      },
      development: {
        title: "Career Development",
        description: "Continuous learning opportunities, mentorship programs, and clear career progression paths for all employees.",
        quote: "Growing together, succeeding together.",
        author: "Learning & Development"
      },
      intern: {
        title: "Internship Program",
        description: "Hands-on experience with real projects, mentorship from industry experts, and potential for full-time opportunities.",
        quote: "Nurturing tomorrow's tech leaders.",
        author: "Campus Relations"
      },
      life: {
        title: "Life at Cybage",
        description: "A vibrant workplace culture that celebrates diversity, innovation, and work-life balance.",
        quote: "More than work, it's a way of life.",
        author: "Employee Experience Team"
      }
    }
  }
};

export function MegaMenu({ activeTab }: MegaMenuProps) {
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const menuData = megaMenuData[activeTab];

  if (!menuData) return null;

  const currentContent = hoveredSection && menuData.sectionContent[hoveredSection]
    ? menuData.sectionContent[hoveredSection] 
    : menuData.defaultContent;

  return (
    <div className="bg-mega-menu border-t border-mega-menu-border shadow-lg animate-slide-down">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-12 min-h-[400px]">
          {/* Left Column - Tagline Panel */}
          <div className="col-span-3 bg-mega-menu-panel text-mega-menu-panel-foreground p-8 flex flex-col justify-center">
            <h3 className="text-2xl font-bold mb-4 leading-tight">
              {menuData.tagline}
            </h3>
            <p className="text-mega-menu-panel-foreground/80 text-sm leading-relaxed">
              {menuData.subtitle}
            </p>
          </div>

          {/* Middle Column - Navigation List */}
          <div className="col-span-4 p-8 border-r border-mega-menu-border">
            <div className="space-y-1">
              {menuData.sections.map((section) => (
                <div
                  key={section.id}
                  className={`group cursor-pointer rounded-md p-3 transition-all duration-200 ${
                    hoveredSection === section.id 
                      ? 'bg-mega-menu-hover' 
                      : 'hover:bg-mega-menu-hover'
                  }`}
                  onMouseEnter={() => setHoveredSection(section.id)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-nav-foreground group-hover:text-primary transition-colors">
                        {section.title}
                      </h4>
                      {section.description && (
                        <p className="text-sm text-muted-foreground mt-1">
                          {section.description}
                        </p>
                      )}
                    </div>
                    <ArrowRight 
                      className={`h-4 w-4 text-muted-foreground transition-all duration-200 ${
                        hoveredSection === section.id 
                          ? 'translate-x-1 text-primary' 
                          : 'group-hover:translate-x-1 group-hover:text-primary'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Dynamic Content */}
          <div className="col-span-5 p-8 flex flex-col justify-center">
            <div className="animate-content-fade">
              <h4 className="text-xl font-semibold text-nav-foreground mb-4">
                {currentContent.title}
              </h4>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {currentContent.description}
              </p>
              
              {/* Resource Center Sections */}
              {currentContent.sections && (
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {currentContent.sections.map((section, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <ArrowRight className="h-4 w-4 text-primary flex-shrink-0" />
                      <div>
                        <h5 className="font-medium text-nav-foreground">{section.title}</h5>
                        <p className="text-sm text-muted-foreground">{section.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              
              {currentContent.quote && (
                <blockquote className="border-l-4 border-primary pl-4 italic">
                  <p className="text-nav-foreground font-medium mb-2">
                    "{currentContent.quote}"
                  </p>
                  {currentContent.author && (
                    <cite className="text-sm text-muted-foreground">
                      — {currentContent.author}
                    </cite>
                  )}
                </blockquote>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}