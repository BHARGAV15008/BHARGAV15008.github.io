import Hero from "@/components/sections/hero";
import TechStack from "@/components/sections/tech-stack";

const Home = () => {
  return (
    <div>
      <Hero />
      <div className="container mx-auto px-6 relative z-10">
        <TechStack />
      </div>
    </div>
  );
};

export default Home;
