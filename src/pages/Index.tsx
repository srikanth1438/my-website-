import { Navigation } from "@/components/Navigation";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content Area */}
      <div className="min-h-[calc(100vh-4rem)] bg-background">
        {/* Content will be dynamically loaded here */}
      </div>
    </div>
  );
};

export default Index;
