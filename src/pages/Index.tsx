import { Navigation } from "@/components/Navigation";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />
      
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-nav-foreground mb-6 leading-tight">
              Where Tradition
              <br />
              <span className="text-primary">Meets Tomorrow</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Steer through the ever-changing landscape with our industry expertise. 
              Our tailored solutions help you move forward, overcoming business challenges and achieving your goals.
            </p>
            <div className="flex gap-4 justify-center">
              <button className="bg-primary hover:bg-primary-dark text-primary-foreground px-8 py-3 rounded-md text-lg font-medium transition-colors duration-200">
                Get Started
              </button>
              <button className="border border-nav-border text-nav-foreground hover:bg-nav-hover px-8 py-3 rounded-md text-lg font-medium transition-colors duration-200">
                Learn More
              </button>
            </div>
          </div>
        </div>
        
        {/* Background decoration */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/5 rounded-full"></div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-primary rounded-lg mx-auto mb-4 flex items-center justify-center">
              <div className="w-6 h-6 bg-primary-foreground rounded-sm"></div>
            </div>
            <h3 className="text-xl font-semibold text-nav-foreground mb-2">Innovation</h3>
            <p className="text-muted-foreground">
              Cutting-edge solutions that drive business transformation and growth.
            </p>
          </div>
          
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-primary rounded-lg mx-auto mb-4 flex items-center justify-center">
              <div className="w-6 h-6 bg-primary-foreground rounded-sm"></div>
            </div>
            <h3 className="text-xl font-semibold text-nav-foreground mb-2">Expertise</h3>
            <p className="text-muted-foreground">
              30 years of industry experience delivering exceptional results.
            </p>
          </div>
          
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-primary rounded-lg mx-auto mb-4 flex items-center justify-center">
              <div className="w-6 h-6 bg-primary-foreground rounded-sm"></div>
            </div>
            <h3 className="text-xl font-semibold text-nav-foreground mb-2">Partnership</h3>
            <p className="text-muted-foreground">
              Building lasting relationships through trust and consistent delivery.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
