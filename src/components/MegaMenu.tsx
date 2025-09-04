import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from "react-router-dom"; // ✅ Add Link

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
    title:string;
    description:string;
    sections?: Array<{ title: string, description: string}>;
  };
  sectionContent: {
    [key: string]: {
      title:string;
      description:string;
      sections?: Array<{ title: string, description: string}>;
    };
  };
}

const megaMenuData: { [key: string]: MenuContent } = {
  services: {
    tagline: "Engineered for Your Success",
    subtitle: "At Alphaleo, we combine advanced technology with a deep understanding of your business to deliver solutions that drive measurable impact. Powered by our proprietary Vision Bench AI platform and cutting-edge R&D in AI-driven application development, our services are meticulously crafted to optimize your operations, enhance customer engagement, and accelerate growth. Discover how our technical expertise transforms your vision into reality.",
    sections: [
      { id: 'CRM', title: 'CRM Applications'},
      { id: 'Data', title: 'Data and AI'},
      { id: 'Integration', title: 'Enterprise Integration'},
      { id: 'Digital', title: 'Digital'},
      {id: 'Martech', title: 'Martech Applications'},
    ],
    defaultContent: {
      title:"CRM Application",
      description:"A Customer Relationship Management (CRM) application is a centralized platform that helps businesses manage interactions with customers, streamline operations, and improve service delivery. It enables tracking of leads, sales, support tickets, and client communications while offering data-driven insights for better decision-making. Modern CRM applications integrate automation, analytics, and collaboration tools to enhance efficiency and customer satisfaction.",
      sections:[
        { title: "Salesforce", description:"Unlock the full potential of your CRM with tailored implementations, automation, and advanced analytics.We specialize in Salesforce customization, integrating powerful automation and analytics to optimize sales cycles, enhance customer service, and boost revenue through data-driven insights tailored to your business." },
        { title: "Docusign", description:"Streamline contract management with secure, efficient e-signature solutions that ensure compliance and speed.DocuSign simplifies your agreement processes with secure, user-friendly e-signatures. Our team integrates DocuSign seamlessly into your workflows, reducing turnaround times and ensuring regulatory compliance." },
        { title:"Hubspot and Zoho", description:"Drive growth with intuitive, scalable platforms for marketing, sales, and customer service automation.HubSpot and Zoho empower businesses with flexible, cost-effective tools. We customize these platforms to align with your goals, enabling seamless lead nurturing, sales automation, and exceptional customer experiences." },
      ]
    },
    sectionContent: {
      Data: {
        title:"Data and AI",
        description:"Harness big data and streamline development with Databricks and JFrog. We implement unified data lakes and CI/CD pipelines, enabling secure, automated software delivery with 99.9% uptime. Our advanced analytics and MLOps frameworks deliver actionable insights, empowering you to make data-driven decisions and reduce time-to-market by 25%.",
        sections:[ { title:"Databricks", description:"Unify data analytics and AI to drive actionable insights and innovation.Databricks provides a powerful platform for big data and AI. Our experts implement and optimize Databricks to process complex datasets, build machine learning models, and deliver transformative insights for your business." }, 
          { title:"Jfrog", description:"Optimize software delivery with secure, scalable DevOps tools.JFrog enhances your DevOps pipeline with secure artifact management and automated workflows. We integrate JFrog to ensure compliance, accelerate deployments, and deliver high-quality software efficiently." } ]
      },
      Integration: {
        title:" Enterprise Integration",
        description:"Build a resilient, interconnected IT ecosystem with MuleSoft, Celigo, and SnapLogic. Our AI-powered iPaaS solutions enable real-time API connectivity and data synchronization across cloud and on-premises systems, reducing integration costs by 20% and enhancing operational agility for seamless scalability.",
        sections:[ { title:"Mulessoft", description:"Enable real-time connectivity across applications, data, and APIs.MuleSoft’s Anypoint Platform powers our integration solutions, connecting cloud and on-premises systems for seamless data exchange. We design tailored integrations to enhance operational efficiency and agility." }, 
          { title:"Celigo", description:"Automate business processes with intelligent, cloud-native integration.Celigo’s iPaaS simplifies complex integrations with intuitive automation. We customize Celigo to streamline your workflows, ensuring efficient data synchronization and process optimization." }, 
          { title:"Snaplogic", description:"Accelerate integration with fast, scalable, AI-powered solutions.SnapLogic’s AI-driven platform enables rapid, reliable integration. Our team leverages SnapLogic to connect your systems, ensuring scalable data flows and supporting your transformation goals." } ]
      },
      Digital: {
        title:"Digital",
        description:"Deliver immersive, customer-centric experiences with Salesforce Commerce Cloud and HCL VoltMX. We develop responsive, low-code applications with omnichannel personalization and predictive analytics, driving up to 40% higher conversion rates and fostering brand loyalty through tailored digital journeys.",
        sections:[ { title:"HCL Software", description:"Create consistent, multi-channel applications with low-code development.HCL VoltMX enables rapid development of cross-platform applications. Our team delivers intuitive, high-quality experiences across web, mobile, and wearables, ensuring consistency and engagement." }, 
          { title:"Commercetools", description:"Flexible, cloud-native e-commerce solutions.Commercetools’ cloud-native platform powers our scalable e-commerce solutions, delivering personalized, seamless online shopping experiences." }, 
          { title:"BigCommerce", description:"Scalable e-commerce platforms for growing businesses.BigCommerce supports our e-commerce solutions, offering scalable platforms that drive sales and customer loyalty for growing businesses." }]
      },
      Martech: {
        title:"Martech Applications",
        description:"Maximize marketing ROI with Salesforce Marketing Cloud and HCL Unica. Our solutions leverage AI-driven segmentation, omnichannel automation, and real-time campaign tracking to deliver hyper-personalized content, increasing engagement rates by 35% and optimizing marketing spend for measurable results.",
        sections:[ { title:"Salesforce Marketing Cloud", description:"Execute personalized, omnichannel marketing campaigns.Salesforce Marketing Cloud enables dynamic, data-driven campaigns across email, social, and mobile. We optimize its features to deliver personalized content and automate customer journeys for superior results." }, 
          { title:"HCL Unica", description:"Optimize marketing performance with precision campaign tools.HCL Unica provides advanced marketing automation. Our experts customize Unica to deliver targeted campaigns, optimize spend, and drive measurable outcomes for your marketing initiatives." } ]
      },
    }
  },
  industries: {
    tagline: "Government and Public Sector",
    subtitle: "Steer through the ever-changing landscape with our industry expertise",
    sections: [
      { id: 'Government', title: 'Government and Public Sector'},
      { id: 'Communication', title: 'Communication'},
      { id: 'Retail', title: 'Retail'},
      { id: 'Manufacturing', title: 'Manufacturing'},
      { id: 'Travel', title: 'Travel and Hospitatality'},    
      { id: 'Heavy', title: 'Heavy Engineering and Construction'},
      { id: 'Financial', title: 'Financial Services and Insurance'},
    ],
    defaultContent:{
      title:"Government and Public Sector",
      description:"CRM solutions for the government and public sector help streamline citizen services, manage inquiries, and improve communication across departments. They enable efficient case management, data-driven decision-making, and transparency in service delivery. By leveraging CRM, public organizations can enhance responsiveness, build trust, and deliver better experiences to citizens.",
      sections:[ { title:"Transport", description:"Optimize transportation networks with smart, data-driven solutions.Our transportation solutions leverage IoT, analytics, and automation to enhance traffic management, optimize logistics, and improve passenger experiences, creating reliable, sustainable networks." }, 
        { title:"Aged Care", description:"Enhance care delivery with digital platforms for better outcomes.We provide digital solutions that streamline care coordination, patient monitoring, and compliance in aged care, empowering providers to deliver compassionate, high-quality care." }, 
        { title:"Citizen Servies", description:"Simplify access to public services with intuitive digital portals.Our citizen service platforms offer user-friendly, secure interfaces, ensuring seamless access to government services while maintaining data privacy and operational efficiency." } ]
    },
    sectionContent: {
      Communication: {
        title:"Communication",
        description:"CRM solutions for communication focus on improving interactions between businesses and their customers through multiple channels, including email, chat, social media, and calls. They help track conversations, ensure timely responses, and maintain a consistent brand voice. Effective communication CRM tools enhance customer satisfaction, loyalty, and engagement.",
        sections:[ { title:"Telecommunication", description:"Modernize infrastructure with 5G-ready, automated solutions.We help telecom providers adopt 5G-ready solutions and automate operations, delivering faster, more reliable services and personalized customer experiences in a competitive market." }, 
          { title:"B2B", description:"Strengthen partnerships with robust CRM and analytics solutions.Our B2B solutions enhance partner relationships with advanced CRM, real-time analytics, and streamlined supply chains, fostering collaboration and driving mutual growth." },
        {title:"B2C", description:"Deliver personalized customer experiences through omnichannel platforms.We create engaging B2C experiences with omnichannel platforms, leveraging analytics to deliver tailored content and build lasting customer loyalty."}]
      },
      Retail: {
        title:"Retail",
        description:"CRM solutions for retail help businesses manage customer relationships, track purchase behaviors, and deliver personalized shopping experiences. They enable targeted marketing, loyalty programs, and real-time insights into sales performance. By leveraging CRM, retailers can enhance customer engagement, increase retention, and drive revenue growth.",
        sections:[ { title:"Luxury Online and Retail", description:"Create premium, personalized shopping experiences.We deliver luxury retail solutions with personalized e-commerce platforms and in-store innovations, ensuring memorable, high-value experiences that elevate brand loyalty." } ]
      },
      Manufacturing: {
        title:"Manufacturing",
        description:"CRM solutions for manufacturing streamline operations by managing customer orders, tracking product lifecycle, and maintaining strong client relationships. They provide insights into sales trends, after-sales support, and supply chain interactions. By integrating CRM, manufacturers can enhance efficiency, improve customer satisfaction, and foster long-term partnerships.",
        sections:[ { title:"Factory and Custom Builds", description:"Build smart factories with IoT and automation.We enable smart factories with IoT, automation, and real-time analytics, optimizing production, minimizing downtime, and ensuring high-quality custom builds." }, 
          { title:"Distributors", description:"Streamline supply chains with integrated solutions.Our distributor solutions enhance supply chain visibility and efficiency, leveraging data-driven insights and automation to optimize logistics and inventory management." } ]
      },
      Travel: {
        title:"Travel and Hospitality",
        description:"CRM solutions for travel and hospitality help businesses deliver personalized guest experiences, manage bookings, and track customer preferences. They enable targeted marketing campaigns, loyalty programs, and efficient service management. By leveraging CRM, travel and hospitality providers can enhance guest satisfaction, increase repeat visits, and build long-lasting customer relationships.",
        sections:[ { title:"Tourist", description:"Enhance community travel with seamless booking and updates.Our travel solutions simplify booking, offer personalized itineraries, and provide real-time updates, ensuring seamless, enjoyable experiences for community travelers." }, 
          { title:"Hospitalit", description:"Transform gym and health services with integrated platforms.We deliver solutions for gyms and health services, streamlining booking, membership management, and wellness tracking to enhance guest experiences and operational efficiency." } ]
      },
      Heavy: {
        title:"Heavy Engineering and Construction",
        description:"CRM solutions for heavy engineering and construction help organizations manage client projects, track contracts, and maintain strong stakeholder relationships. They enable efficient project planning, resource allocation, and communication with clients and partners. By integrating CRM, construction and engineering firms can improve project delivery, enhance client satisfaction, and drive business growth.",
        sections:[ { title:"Supply Chain", description:"Optimize projects with AI and computer vision.We integrate AI, computer vision, and predictive analytics into L&T projects, enhancing planning, improving safety, and reducing costs with data-driven decision-making." } ]
      },
      Financial:{
        title:"Financial Services and Insurance",
        description:"CRM solutions for financial services and insurance help organizations manage client portfolios, track interactions, and offer personalized financial advice. They streamline processes such as policy management, claims handling, and lead tracking while ensuring compliance with regulatory standards. By leveraging CRM, firms can enhance customer trust, improve retention, and deliver more tailored financial solutions.",
        sections:[ { title:"Bussiness Blueprint", description:"Design scalable strategies for operational success.We create future-ready business blueprints that align technology with strategic goals, optimizing operations, ensuring compliance, and enhancing customer experiences."} ]
      },
    }
  },
  solutions: {
    tagline: "Solutions and Accelerators",
    subtitle: "Comprehensive solutions designed for enterprise growth",
    sections: [
      { id: 'Print', title: 'Print Media', description: 'Large-scale system integration' },
      { id: 'Education', title: ' Education', description: 'Cross-platform mobile development' },
      { id: 'Pharma', title: 'Pharma Sales Accelerator', description: 'Business intelligence solutions' },
    ],
    defaultContent: {
      title: "Print Media",
      description: "CRM solutions for print media help organizations manage subscriptions, advertiser relationships, and reader engagement. They enable targeted marketing campaigns, track content performance, and streamline customer support. By leveraging CRM, print media companies can enhance audience loyalty, optimize revenue streams, and deliver personalized experiences.",
    },
    sectionContent: {
      Education: {
        title: "Education",
        description: "CRM solutions for education help institutions manage student admissions, track academic progress, and maintain communication with students, parents, and alumni. They enable personalized learning experiences, streamline administrative processes, and enhance engagement across all stakeholders. By leveraging CRM, educational organizations can improve student satisfaction, retention, and institutional growth.",
      },
      Pharma: {
        title: "Pharma Sales Accelerator",
        description: "Pharma Sales Accelerator CRM solutions empower pharmaceutical sales teams to optimize their outreach, track physician interactions, and manage prescriptions effectively. They provide real-time analytics, route planning, and personalized communication tools to enhance productivity and close deals faster. By leveraging this solution, pharma companies can boost sales performance, improve customer engagement, and drive revenue growth.",
      }
    }
  },
  about: {
    tagline: "Company Overview",
    subtitle: "Welcome to Cybage, a global leader in Digital Product Engineering Services. Join us in redefining success and excellence in the ever-evolving world of technology.",
    sections: [
      { id: 'Leadership', title: 'Leadership', description: 'Our mission and values' },
      { id: 'Diversity', title: 'Diversity and Inclusion', description: 'Latest news and updates' },
      { id: 'Industry', title: 'Industry Advisors', description: 'Knowledge and insights' },
    ],
    defaultContent: {
      title: "Leadership",
      description: "CRM solutions for leadership focus on empowering executives and managers with data-driven insights to make strategic decisions. They provide visibility into team performance, customer interactions, and organizational trends, enabling informed planning and efficient resource allocation. By leveraging CRM, leaders can drive growth, foster collaboration, and enhance overall organizational effectiveness.",
    },
    sectionContent: {
      Diversity: {
        title: "Diversity and Inclusion",
        description: "CRM solutions for diversity and inclusion help organizations track initiatives, manage employee engagement, and ensure equitable practices across all teams. They provide insights into workforce demographics, monitor progress on inclusion programs, and support fair communication and opportunities. By leveraging CRM, businesses can foster a more inclusive culture, improve collaboration, and enhance employee satisfaction.",
      },
      Industry: {
        title: "Industry Advisory",
        description: "CRM solutions for industry advisory help organizations provide clients with expert guidance by tracking industry trends, client interactions, and strategic insights. They enable advisors to deliver personalized recommendations, manage relationships efficiently, and make data-driven decisions. By leveraging CRM, advisory firms can strengthen client trust, enhance service quality, and drive business growth.",
      },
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
      { id: 'life', title: 'Life at Alphaleo', description: 'Employee experiences' },
    ],
    defaultContent: {
      title: "Your Career Awaits",
      description: "CRM solutions for career development help organizations and educational institutions manage recruitment, employee growth, and skill tracking. They enable personalized career guidance, track progress, and streamline onboarding and mentorship programs. By leveraging CRM, businesses can attract talent, nurture potential, and ensure meaningful career growth for individuals.",
    },
    sectionContent: {
      opportunities: {
        title: "Current Opportunities",
        description: "CRM solutions for current opportunities help organizations track job openings, project bids, and business prospects in real time. They enable efficient management of applications, client engagements, and follow-ups, ensuring no opportunity is missed. By leveraging CRM, businesses can streamline processes, prioritize leads, and maximize growth potential.",
      },
      benefits: {
        title: "Benefits & Perks",
        description: "CRM solutions for benefits and perks help organizations manage employee rewards, incentives, and wellness programs efficiently. They enable tracking of entitlements, streamline communication, and ensure employees are aware of and can access their benefits. By leveraging CRM, businesses can enhance employee satisfaction, retention, and overall workplace engagement.",
      },
      development: {
        title: "Career Development",
        description: "CRM solutions for career development help organizations track employee growth, skills, and training opportunities. They enable personalized learning paths, mentorship programs, and performance tracking to support professional advancement. By leveraging CRM, businesses can nurture talent, enhance employee engagement, and build a strong, future-ready workforce.",
      },
      intern: {
        title: "Internship Program",
        description: "CRM solutions for internship programs help organizations manage candidate applications, onboarding, and mentorship processes. They enable tracking of intern progress, performance evaluations, and feedback, ensuring a structured and rewarding experience. By leveraging CRM, businesses can attract top talent, streamline program management, and nurture the next generation of professionals.",
      },
      life: {
        title: "Life at Alphaleo",
        description: "CRM insights for “Life at Alphaleo” showcase the company’s culture, values, and employee experiences. They help track engagement, celebrate achievements, and communicate initiatives that foster collaboration and innovation. By leveraging CRM, Alphaleo can strengthen internal connections, enhance employee satisfaction, and create a vibrant workplace environment.",
      }
    }
  }
};

export function MegaMenu({ activeTab }: MegaMenuProps) {
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [hoveredSubSection, setHoveredSubSection] = useState<string | null>(null);

  const menuData = megaMenuData[activeTab];
  if (!menuData) return null;

  const currentContent =
    hoveredSection && menuData.sectionContent[hoveredSection]
      ? menuData.sectionContent[hoveredSection]
      : menuData.defaultContent;

  const activeContent =
    hoveredSubSection && currentContent.sections?.find(s => s.title === hoveredSubSection)
      ? {
          title: hoveredSubSection,
          description:
            currentContent.sections.find(s => s.title === hoveredSubSection)?.description ||
            "",
        }
      : currentContent;

  return (
    <div className="bg-mega-menu border-t border-mega-menu-border shadow-lg animate-slide-down">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-12 min-h-[400px]">
          {/* Left Column - Tagline Panel */}
          <div className="col-span-3 bg-purple-800 text-white p-8 flex flex-col justify-center">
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
<div className="col-span-5 p-8 flex flex-col justify-start">
  {/* ✅ Fixed height with scroll to avoid shaking */}
  <div className="h-[500px] overflow-y-auto pr-2">
    <div className="animate-content-fade">
      {/* Always show the main section title/description */}
      <h4 className="text-xl font-semibold text-nav-foreground mb-4">
        {currentContent.title}
      </h4>
      <p className="text-muted-foreground mb-6 leading-relaxed">
        {currentContent.description}
      </p>

      {/* Subheadings (hover to show highlight only) */}
      {currentContent.sections && (
        <div className="grid grid-cols-2 gap-4 mb-6">
          {currentContent.sections.map((section, index) => (
            <div
              key={index}
              className={`w-full flex items-center justify-between cursor-pointer rounded-md px-3 py-2 transition-colors duration-200 ${
                hoveredSubSection === section.title
                  ? "bg-blue-500 text-white"
                  : "bg-transparent text-gray-800"
              }`}
              onMouseEnter={() => setHoveredSubSection(section.title)}
              onMouseLeave={() => setHoveredSubSection(null)}
            >
              <span className="text-sm font-medium flex-1">{section.title}</span>
              <ArrowRight
                className={`h-4 w-4 flex-shrink-0 ml-2 transition-transform duration-200 ${
                  hoveredSubSection === section.title
                    ? "text-white translate-x-0.5"
                    : "text-primary"
                }`}
              />
            </div>
          ))}
        </div>
      )}

      {/* ✅ Show hovered subsection details below without replacing the main description */}
      {hoveredSubSection && (
        <div className="mt-4 p-4 border rounded-md bg-gray-50">
          <h5 className="text-sm font-semibold mb-2">{hoveredSubSection}</h5>
          <p className="text-sm text-muted-foreground">
            {
              currentContent.sections?.find(
                (s) => s.title === hoveredSubSection
              )?.description
            }
          </p>
        </div>
      )}
    </div>
  </div>
</div>
</div>
      </div>
    </div>
  );
}

