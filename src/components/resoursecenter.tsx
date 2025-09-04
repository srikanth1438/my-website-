import { Card, CardContent } from "@/components/ui/card";

const resources = [
  {
    title: "Case Studies",
    description:
      "Discover how Alphaleo transforms businesses across industries. From boosting retail conversions by 40% with Salesforce Commerce Cloud to optimizing supply chains with Vision Bench AI, our case studies showcase real-world applications of our solutions, delivering tangible results for clients like you.",
  },
  {
    title: "Whitepapers",
    description:
      "Stay ahead with in-depth analyses of emerging trends, such as AI-driven application development, cloud-native integrations, and omnichannel marketing. Our whitepapers provide technical insights and strategic guidance to help you leverage technologies like Databricks and MuleSoft for competitive advantage.",
  },
  {
    title: "Blogs",
    description:
      "Gain practical tips and industry perspectives from our experts. Whether it’s streamlining DevOps with JFrog or enhancing customer engagement with Salesforce Marketing Cloud, our blogs offer actionable advice to drive efficiency and innovation in your operations.",
  },
  {
    title: "Webinars & Events",
    description:
      "Join our live webinars and events to learn from Alphaleo’s thought leaders and partners like HubSpot and SnapLogic. Explore topics like AI-powered analytics, digital experience optimization, and scalable CRM strategies, tailored to your business needs.",
  },
  {
    title: "Reports & Guides",
    description:
      "Access comprehensive reports and step-by-step guides on leveraging Alphaleo Labs innovations like TestBelt and Supply Chain Solution. Our resources empower you with the knowledge to implement cutting-edge solutions and achieve up to 25% operational efficiency gains.",
  },
];

const ResourceCenter = () => {
  return (
    <section className="py-16 bg-white" id="resources">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-8">Resource Center</h2>
        <p className="text-gray-600 mb-12">
          Dive into Alphaleo’s hub of thought leadership, industry trends, and success stories.  
          Gain actionable insights to navigate challenges and accelerate growth.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {resources.map((item) => (
            <Card
              key={item.title}
              className="rounded-2xl shadow-md transition-all duration-300 ease-in-out 
                        hover:bg-blue-600 hover:text-white hover:shadow-xl cursor-pointer"
            >
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p>{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResourceCenter;
