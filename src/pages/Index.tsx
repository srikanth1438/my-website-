import { Navigation } from "@/components/Navigation";
import Map from "@/components/map";
import Ourservices from "@/components/ourservices";
import Resoursecenter from "@/components/resoursecenter";
import Industries from "@/components/industries";
import Success from "@/components/success";
import Partners from "@/components/ourpartners";
import Ceo from "@/components/CEO";
import Culture from "@/components/culture";
import OurTeam from "@/components/ourteam";
import Hire from "@/components/hire";
import Footer from "@/components/footer";
const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <main className="min-h-[calc(100vh-4rem)] bg-background flex items-center justify-center">
        <img
          src="https://img.freepik.com/free-photo/web-design-technology-browsing-programming-concept_53876-163260.jpg"
          alt="Hero Image"
          className="w-full max-w-6xl rounded-2xl shadow-lg"
        />
      </main>

      {/* ✅ Other Sections (scrollable homepage) */}
      <Map />
      <Ourservices />
      <Resoursecenter></Resoursecenter>
      <Industries />
      <Success />
      <Partners></Partners>
      <Ceo />
      <Culture />
      <OurTeam></OurTeam>
      <Hire />
      <Footer />
    </div>
  );
};

export default Index;
